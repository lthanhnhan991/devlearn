import asyncio
import hashlib
import math
from google import genai
from app.config import Settings


class EmbeddingError(Exception):
    pass


def _fake_vector(text: str, dim: int = 64) -> list[float]:
    digest = hashlib.sha256(text.encode("utf-8")).digest()
    raw = [((digest[i % len(digest)] / 255.0) * 2.0 - 1.0) for i in range(dim)]
    norm = math.sqrt(sum(v * v for v in raw)) or 1.0
    return [v / norm for v in raw]


class GeminiEmbeddings:
    def __init__(self, settings: Settings) -> None:
        self._settings = settings
        self._client = (
            None
            if settings.RAG_FAKE_PROVIDER or not settings.GEMINI_API_KEY
            else genai.Client(api_key=settings.GEMINI_API_KEY)
        )

    async def embed_documents(self, texts: list[str], batch_size: int = 20) -> list[list[float]]:
        if not texts:
            return []
        if self._settings.RAG_FAKE_PROVIDER:
            return [_fake_vector(t) for t in texts]
        if self._client is None:
            raise EmbeddingError("Thiếu GEMINI_API_KEY để tạo embedding.")

        vectors: list[list[float]] = []
        for i in range(0, len(texts), batch_size):
            batch = texts[i : i + batch_size]
            batch_vecs = await self._embed_batch_with_retry(batch)
            vectors.extend(batch_vecs)
        return vectors

    async def embed_query(self, text: str) -> list[float]:
        if self._settings.RAG_FAKE_PROVIDER:
            return _fake_vector(text)
        if self._client is None:
            raise EmbeddingError("Thiếu GEMINI_API_KEY để tạo embedding.")
        vecs = await self._embed_batch_with_retry([text])
        return vecs[0]

    async def _embed_batch_with_retry(self, batch: list[str]) -> list[list[float]]:
        assert self._client is not None
        delays = [1.0, 2.0, 4.0]
        last_exc: Exception | None = None

        for attempt in range(len(delays) + 1):
            try:
                resp = await asyncio.to_thread(
                    self._client.models.embed_content,
                    model=self._settings.GEMINI_EMBEDDING_MODEL,
                    contents=batch,
                )
                if not resp.embeddings:
                    raise EmbeddingError("Gemini trả về danh sách embedding rỗng.")
                vectors = [list(e.values) for e in resp.embeddings if e.values is not None]
                if len(vectors) != len(batch):
                    raise EmbeddingError(
                        f"Gemini trả về {len(vectors)}/{len(batch)} vector."
                    )
                return vectors
            except Exception as exc:
                last_exc = exc
                if attempt < len(delays):
                    await asyncio.sleep(delays[attempt])

        raise EmbeddingError(f"Gọi Gemini Embedding thất bại sau nhiều lần thử: {last_exc}")
