import hmac
from functools import lru_cache
from fastapi import Header, HTTPException
from app.config import Settings, get_settings
from app.core.embeddings import GeminiEmbeddings
from app.core.llm import GeminiLlm
from app.core.store import VectorStore
from app.services.callback_client import CallbackClient
from app.services.ingest_service import IngestService
from app.services.query_service import QueryService


class ServiceContainer:
    def __init__(self, settings: Settings) -> None:
        self.settings = settings
        self.store = VectorStore(
            persist_dir=settings.CHROMA_PERSIST_DIR,
            collection_name=settings.CHROMA_COLLECTION,
        )
        self.embeddings = GeminiEmbeddings(settings)
        self.llm = GeminiLlm(settings)
        self.callback_client = CallbackClient(settings)
        self.ingest_service = IngestService(
            settings=settings,
            store=self.store,
            embeddings=self.embeddings,
            callback_client=self.callback_client,
        )
        self.query_service = QueryService(
            settings=settings,
            store=self.store,
            embeddings=self.embeddings,
            llm=self.llm,
        )


@lru_cache
def get_container() -> ServiceContainer:
    return ServiceContainer(get_settings())


def verify_key(
    x_internal_key: str | None = Header(default=None, alias="X-Internal-Key"),
) -> None:
    expected = get_settings().RAG_INTERNAL_KEY
    if not x_internal_key or not hmac.compare_digest(x_internal_key, expected):
        raise HTTPException(
            status_code=401,
            detail={"code": "UNAUTHORIZED", "message": "X-Internal-Key không hợp lệ."},
        )
