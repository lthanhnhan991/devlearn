from functools import lru_cache
from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    RAG_HOST: str = "127.0.0.1"
    RAG_PORT: int = 8000
    RAG_INTERNAL_KEY: str = "dev-internal-key"
    BACKEND_CALLBACK_BASE_URL: str = "http://127.0.0.1:4000"

    GEMINI_API_KEY: str = ""
    GEMINI_EMBEDDING_MODEL: str = "gemini-embedding-001"
    GEMINI_LLM_MODEL: str = "gemini-3.5-flash-lite"

    CHROMA_PERSIST_DIR: str = "./data/chroma"
    CHROMA_COLLECTION: str = "devlearn_chunks"

    CHUNK_SIZE: int = 800
    CHUNK_OVERLAP: int = 120
    TOP_K: int = 5
    MIN_RELEVANCE: float = 0.35
    MAX_PDF_BYTES: int = 12 * 1024 * 1024

    # Gom lô khi gọi Gemini Embedding (giảm số request/phút, tránh 429 RESOURCE_EXHAUSTED)
    EMBEDDING_BATCH_SIZE: int = Field(default=25, ge=1, le=100)
    EMBEDDING_BATCH_DELAY_MS: int = Field(default=500, ge=0)
    EMBEDDING_MAX_RETRIES: int = Field(default=5, ge=0, le=10)
    EMBEDDING_RETRY_MAX_WAIT_S: int = Field(default=90, ge=1)

    RAG_FAKE_PROVIDER: bool = False


@lru_cache
def get_settings() -> Settings:
    return Settings()
