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
        logger.info(
            "Ingest STARTED documentId=%s courseId=%s fileName=%s",
            req.documentId,
            req.courseId,
            req.fileName,
        )
        try:
            # 1. Xóa vector cũ của documentId (idempotent)
            await run_in_threadpool(self._store.delete_by_document, req.documentId)

            # 2. Tải PDF
            pdf_bytes = await download_pdf(
                str(req.fileUrl),
                max_bytes=self._settings.MAX_PDF_BYTES,
            )
            logger.info(
                "Ingest DOWNLOADED documentId=%s bytes=%s",
                req.documentId,
                len(pdf_bytes),
            )

            # 3. Trích xuất văn bản theo trang
            pages = await run_in_threadpool(extract_pages, pdf_bytes)
            total_chars = sum(len(p.text) for p in pages)
            logger.info(
                "Ingest EXTRACTED documentId=%s pages=%s chars=%s",
                req.documentId,
                len(pages),
                total_chars,
            )

            # 4. Cắt đoạn trong phạm vi từng trang
            chunks = await run_in_threadpool(
                chunk_pages,
                pages,
                self._settings.CHUNK_SIZE,
                self._settings.CHUNK_OVERLAP,
            )
            if not chunks:
                raise NoTextLayerError("Không tạo được đoạn văn bản nào từ tài liệu PDF.")

            # 5. Tạo embedding theo lô
            vectors = await self._embeddings.embed_documents([c.text for c in chunks])
            if len(vectors) != len(chunks):
                raise EmbeddingError(
                    f"Số lượng vector ({len(vectors)}) không khớp số đoạn ({len(chunks)})."
                )

            # 6. Lưu vào ChromaDB
            chunk_count = await run_in_threadpool(
                self._store.upsert,
                req.courseId,
                req.documentId,
                req.fileName,
                chunks,
                vectors,
            )
            if chunk_count == 0:
                raise RuntimeError("ChromaDB upsert trả về 0 chunks.")

            elapsed = round(time.monotonic() - started, 2)
            logger.info(
                "Ingest READY documentId=%s courseId=%s chunks=%s elapsed=%ss",
                req.documentId,
                req.courseId,
                chunk_count,
                elapsed,
            )
            await self._callback.notify(req.documentId, "READY", chunk_count=chunk_count)
        except DownloadError as exc:
            logger.error(
                "Ingest FAILED documentId=%s code=DOWNLOAD_FAILED reason=%s",
                req.documentId,
                exc,
            )
            await self._callback.notify(req.documentId, "FAILED", error_message="DOWNLOAD_FAILED")
        except NoTextLayerError as exc:
            logger.error(
                "Ingest FAILED documentId=%s code=NO_TEXT_LAYER reason=%s",
                req.documentId,
                exc,
            )
            await self._callback.notify(req.documentId, "FAILED", error_message="NO_TEXT_LAYER")
        except EmbeddingError as exc:
            logger.error(
                "Ingest FAILED documentId=%s code=EMBEDDING_FAILED reason=%s",
                req.documentId,
                exc,
            )
            await self._callback.notify(req.documentId, "FAILED", error_message="EMBEDDING_FAILED")
        except Exception as exc:
            logger.exception(
                "Ingest FAILED documentId=%s code=INGEST_FAILED reason=%s",
                req.documentId,
                exc,
            )
            await self._callback.notify(req.documentId, "FAILED", error_message="INGEST_FAILED")
