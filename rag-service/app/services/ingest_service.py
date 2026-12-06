import logging
import time
from fastapi.concurrency import run_in_threadpool
from app.config import Settings
from app.core.chunker import chunk_pages
from app.core.downloader import DownloadError, download_pdf
from app.core.embeddings import EmbeddingError, GeminiEmbeddings
from app.core.pdf import NoTextLayerError, extract_pages
from app.core.store import VectorStore
from app.schemas.rag import IngestRequest
from app.services.callback_client import CallbackClient

logger = logging.getLogger(__name__)


class IngestService:
    def __init__(
        self,
        settings: Settings,
        store: VectorStore,
        embeddings: GeminiEmbeddings,
        callback_client: CallbackClient,
    ) -> None:
        self._settings = settings
        self._store = store
        self._embeddings = embeddings
        self._callback = callback_client

    async def run(self, req: IngestRequest) -> None:
        started = time.monotonic()
        try:
            # 1. Xóa vector cũ của documentId (idempotent)
            await run_in_threadpool(self._store.delete_by_document, req.documentId)

            # 2. Tải PDF
            pdf_bytes = await download_pdf(
                str(req.fileUrl),
                max_bytes=self._settings.MAX_PDF_BYTES,
            )

            # 3. Trích xuất văn bản theo trang
            pages = await run_in_threadpool(extract_pages, pdf_bytes)

            # 4. Cắt đoạn trong phạm vi từng trang
            chunks = await run_in_threadpool(
                chunk_pages,
                pages,
                self._settings.CHUNK_SIZE,
                self._settings.CHUNK_OVERLAP,
            )

            # 5. Tạo embedding theo lô
            vectors = await self._embeddings.embed_documents([c.text for c in chunks])

            # 6. Lưu vào ChromaDB
            chunk_count = await run_in_threadpool(
                self._store.upsert,
                req.courseId,
                req.documentId,
                req.fileName,
                chunks,
                vectors,
            )

            elapsed = round(time.monotonic() - started, 2)
            logger.info(
                "Ingest READY documentId=%s courseId=%s chunks=%s elapsed=%ss",
                req.documentId,
                req.courseId,
                chunk_count,
                elapsed,
            )
            await self._callback.notify(req.documentId, "READY", chunk_count=chunk_count)
        except DownloadError:
            await self._callback.notify(req.documentId, "FAILED", error_message="DOWNLOAD_FAILED")
        except NoTextLayerError:
            await self._callback.notify(req.documentId, "FAILED", error_message="NO_TEXT_LAYER")
        except EmbeddingError:
            await self._callback.notify(req.documentId, "FAILED", error_message="EMBEDDING_FAILED")
        except Exception as exc:
            logger.exception("Unexpected ingest error for documentId=%s: %s", req.documentId, exc)
            await self._callback.notify(req.documentId, "FAILED", error_message="INGEST_FAILED")
