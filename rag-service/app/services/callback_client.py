import asyncio
import logging
import httpx
from app.config import Settings

logger = logging.getLogger(__name__)


class CallbackClient:
    def __init__(self, settings: Settings) -> None:
        self._settings = settings

    async def notify(
        self,
        document_id: str,
        status: str,
        chunk_count: int | None = None,
        error_message: str | None = None,
    ) -> None:
        base = self._settings.BACKEND_CALLBACK_BASE_URL.rstrip("/")
        url = f"{base}/internal/ai-documents/{document_id}/status"
        payload: dict[str, object] = {"status": status}
        if chunk_count is not None:
            payload["chunkCount"] = chunk_count
        if error_message is not None:
            payload["errorMessage"] = error_message[:100]

        headers = {"X-Internal-Key": self._settings.RAG_INTERNAL_KEY}
        delays = [1.0, 3.0, 9.0]

        for attempt in range(len(delays) + 1):
            try:
                async with httpx.AsyncClient(timeout=10.0) as client:
                    resp = await client.post(url, json=payload, headers=headers)
                if resp.status_code == 404:
                    logger.warning(
                        "Callback target not found (404), skipping: documentId=%s",
                        document_id,
                    )
                    return
                if 200 <= resp.status_code < 300:
                    return
                logger.warning(
                    "Callback failed with status %s for documentId=%s",
                    resp.status_code,
                    document_id,
                )
            except Exception as exc:
                logger.warning(
                    "Callback error for documentId=%s: %s",
                    document_id,
                    exc,
                )

            if attempt < len(delays):
                await asyncio.sleep(delays[attempt])
