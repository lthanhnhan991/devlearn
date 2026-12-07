import asyncio
import hashlib
import logging
import math
import random
import re
from typing import Any

from google import genai
from app.config import Settings

logger = logging.getLogger(__name__)

# Đệm cộng thêm vào `retryDelay` do Gemini gợi ý để tránh thử lại đúng lúc quota chưa hồi
RATE_LIMIT_BUFFER_S = 1.0
# Khoảng nghỉ giữa các lô tự tăng (tối đa) sau khi một lô bị rate-limit
MAX_ADAPTIVE_PACING_S = 10.0
# Truy vấn của người dùng không được chờ lâu: thử lại tối đa 1 lần, chờ tối đa 8 giây
QUERY_MAX_RETRIES = 1
QUERY_MAX_WAIT_S = 8.0

_RETRY_DELAY_KEY_PATTERN = re.compile(r"retryDelay\W+([\d.]+)\s*(ms|s)?", re.IGNORECASE)
_RETRY_IN_TEXT_PATTERN = re.compile(r"retry in\s+([\d.]+)\s*(ms|s)\b", re.IGNORECASE)
_DURATION_PATTERN = re.compile(r"^\s*([\d.]+)\s*(ms|s)?\s*$", re.IGNORECASE)


class EmbeddingError(Exception):
    pass


def _fake_vector(text: str, dim: int = 64) -> list[float]:
    digest = hashlib.sha256(text.encode("utf-8")).digest()
    raw = [((digest[i % len(digest)] / 255.0) * 2.0 - 1.0) for i in range(dim)]
    norm = math.sqrt(sum(v * v for v in raw)) or 1.0
    return [v / norm for v in raw]


def _to_seconds(value: str, unit: str | None) -> float | None:
    try:
        number = float(value)
    except ValueError:
        return None
    return number / 1000.0 if (unit or "s").lower() == "ms" else number


def _find_retry_delay(node: Any) -> float | None:
    """Tìm `retryDelay` (vd "34s", "0.5s") trong phần chi tiết lỗi dạng dict/list của Gemini."""
    if isinstance(node, dict):
        raw = node.get("retryDelay")
        if isinstance(raw, str):
            match = _DURATION_PATTERN.match(raw)
            if match:
                return _to_seconds(match.group(1), match.group(2))
        for value in node.values():
            found = _find_retry_delay(value)
            if found is not None:
                return found
    elif isinstance(node, list):
        for item in node:
            found = _find_retry_delay(item)
            if found is not None:
                return found
    return None


def _extract_retry_delay(exc: Exception) -> float | None:
    """Ưu tiên `details` có cấu trúc; dự phòng parse từ thông điệp lỗi ("Please retry in 34.5s")."""
    delay = _find_retry_delay(getattr(exc, "details", None))
    if delay is not None:
        return delay
    text = str(exc)
    for pattern in (_RETRY_DELAY_KEY_PATTERN, _RETRY_IN_TEXT_PATTERN):
        match = pattern.search(text)
        if match:
            parsed = _to_seconds(match.group(1), match.group(2))
            if parsed is not None:
                return parsed
    return None


def _is_rate_limited(exc: Exception) -> bool:
    text = str(exc)
    return (
        getattr(exc, "code", None) == 429
        or getattr(exc, "status", None) == "RESOURCE_EXHAUSTED"
        or "RESOURCE_EXHAUSTED" in text
        or " 429 " in text
    )


def _is_retryable(exc: Exception) -> bool:
    """Rate-limit, lỗi 5xx/408 và lỗi mạng đáng thử lại; lỗi 4xx khác (khóa sai, model sai, nội dung lỗi) thì không."""
    if _is_rate_limited(exc):
        return True
    code = getattr(exc, "code", None)
    if isinstance(code, int):
        return code == 408 or 500 <= code < 600
    return True


def _short(exc: BaseException | None) -> str:
    return str(exc)[:300] if exc is not None else ""


class GeminiEmbeddings:
    def __init__(self, settings: Settings) -> None:
        self._settings = settings
        self._client = (
            None
            if settings.RAG_FAKE_PROVIDER or not settings.GEMINI_API_KEY
            else genai.Client(api_key=settings.GEMINI_API_KEY)
        )

    async def embed_documents(
        self, texts: list[str], batch_size: int | None = None
    ) -> list[list[float]]:
        if not texts:
            return []
        if self._settings.RAG_FAKE_PROVIDER:
            return [_fake_vector(t) for t in texts]
        if self._client is None:
            raise EmbeddingError("Thiếu GEMINI_API_KEY để tạo embedding.")

        size = batch_size or self._settings.EMBEDDING_BATCH_SIZE
        pacing_s = self._settings.EMBEDDING_BATCH_DELAY_MS / 1000.0
        total_batches = math.ceil(len(texts) / size)

        vectors: list[list[float]] = []
        for index, start in enumerate(range(0, len(texts), size), start=1):
            batch = texts[start : start + size]
            batch_vecs, was_rate_limited = await self._embed_batch_with_retry(
                batch,
                max_retries=self._settings.EMBEDDING_MAX_RETRIES,
                max_wait_s=float(self._settings.EMBEDDING_RETRY_MAX_WAIT_S),
            )
            vectors.extend(batch_vecs)
            logger.info(
                "Embedding lô %s/%s xong (%s đoạn, tổng %s/%s)",
                index,
                total_batches,
                len(batch),
                len(vectors),
                len(texts),
            )

            if index < total_batches:
                if was_rate_limited:
                    # Lô vừa chạm giới hạn: giãn nhịp các lô sau để không bị 429 lặp lại
                    pacing_s = min(max(pacing_s * 2, 1.0), MAX_ADAPTIVE_PACING_S)
                    logger.info("Tăng khoảng nghỉ giữa các lô lên %.1fs do rate-limit", pacing_s)
                if pacing_s > 0:
                    await asyncio.sleep(pacing_s)
        return vectors

    async def embed_query(self, text: str) -> list[float]:
        if self._settings.RAG_FAKE_PROVIDER:
            return _fake_vector(text)
        if self._client is None:
            raise EmbeddingError("Thiếu GEMINI_API_KEY để tạo embedding.")
        vecs, _ = await self._embed_batch_with_retry(
            [text], max_retries=QUERY_MAX_RETRIES, max_wait_s=QUERY_MAX_WAIT_S
        )
        return vecs[0]

    async def _embed_once(self, batch: list[str]) -> list[list[float]]:
        assert self._client is not None
        resp = await asyncio.to_thread(
            self._client.models.embed_content,
            model=self._settings.GEMINI_EMBEDDING_MODEL,
            contents=batch,
        )
        if not resp.embeddings:
            raise EmbeddingError("Gemini trả về danh sách embedding rỗng.")
        vectors = [list(e.values) for e in resp.embeddings if e.values is not None]
        if len(vectors) != len(batch):
            raise EmbeddingError(f"Gemini trả về {len(vectors)}/{len(batch)} vector.")
        return vectors

    @staticmethod
    def _compute_wait(exc: Exception, attempt: int, rate_limited: bool) -> float:
        jitter = random.uniform(0.0, 0.5)
        if rate_limited:
            hinted = _extract_retry_delay(exc)
            if hinted is not None:
                return hinted + RATE_LIMIT_BUFFER_S + jitter
            # Không có gợi ý: quota tính theo phút nên chờ đủ lâu (5s, 10s, 20s, 40s, 60s)
            return min(5.0 * (2**attempt), 60.0) + jitter
        return min(float(2**attempt), 30.0) + jitter

    async def _embed_batch_with_retry(
        self, batch: list[str], *, max_retries: int, max_wait_s: float
    ) -> tuple[list[list[float]], bool]:
        """Trả (vector, đã_từng_bị_rate_limit). Tôn trọng `retryDelay` của Gemini khi bị 429."""
        rate_limited_once = False
        last_exc: Exception | None = None

        for attempt in range(max_retries + 1):
            try:
                return await self._embed_once(batch), rate_limited_once
            except Exception as exc:
                last_exc = exc
                limited = _is_rate_limited(exc)
                rate_limited_once = rate_limited_once or limited

                if not _is_retryable(exc):
                    raise EmbeddingError(
                        f"Gemini Embedding từ chối yêu cầu (không thử lại): {_short(exc)}"
                    ) from exc
                if attempt >= max_retries:
                    break

                wait_s = self._compute_wait(exc, attempt, limited)
                if wait_s > max_wait_s:
                    raise EmbeddingError(
                        f"Gemini yêu cầu chờ ~{wait_s:.0f}s, vượt giới hạn {max_wait_s:.0f}s "
                        f"(có thể đã hết quota theo ngày): {_short(exc)}"
                    ) from exc

                logger.warning(
                    "Gemini Embedding %s, thử lại lần %s/%s sau %.1fs (lô %s đoạn)",
                    "bị rate-limit (429)" if limited else f"lỗi tạm thời: {_short(exc)}",
                    attempt + 1,
                    max_retries,
                    wait_s,
                    len(batch),
                )
                await asyncio.sleep(wait_s)

        raise EmbeddingError(
            f"Gọi Gemini Embedding thất bại sau {max_retries + 1} lần thử: {_short(last_exc)}"
        ) from last_exc
