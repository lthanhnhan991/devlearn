import logging
from fastapi.concurrency import run_in_threadpool
from app.config import Settings
from app.core.embeddings import GeminiEmbeddings
from app.core.llm import GeminiLlm
from app.core.store import VectorStore
from app.prompts import (
    NOT_FOUND_MESSAGE,
    NOT_FOUND_SENTINEL,
    ContextHit,
    build_prompt,
)
from app.schemas.rag import QueryRequest, QueryResponse, Source

logger = logging.getLogger(__name__)


def _dedupe_sources(hits: list[ContextHit], limit: int = 5) -> list[Source]:
    seen: set[tuple[str, int]] = set()
    sources: list[Source] = []

    for h in hits:
        key = (h.document_id, h.page)
        if key in seen:
            continue
        seen.add(key)
        snippet = h.text[:200].strip()
        sources.append(
            Source(
                documentId=h.document_id,
                fileName=h.file_name,
                page=h.page,
                snippet=snippet,
                score=h.similarity,
            )
        )
        if len(sources) >= limit:
            break

    return sources


class QueryService:
    def __init__(
        self,
        settings: Settings,
        store: VectorStore,
        embeddings: GeminiEmbeddings,
        llm: GeminiLlm,
    ) -> None:
        self._settings = settings
        self._store = store
        self._embeddings = embeddings
        self._llm = llm

    async def ask(self, req: QueryRequest) -> QueryResponse:
        top_k = req.topK if req.topK is not None else self._settings.TOP_K
        q_vec = await self._embeddings.embed_query(req.question)

        raw_hits = await run_in_threadpool(
            self._store.search,
            q_vec,
            req.courseId,
            top_k,
        )

        min_rel = -1.0 if self._settings.RAG_FAKE_PROVIDER else self._settings.MIN_RELEVANCE
        hits = [h for h in raw_hits if h.similarity >= min_rel]

        if not hits:
            return QueryResponse(found=False, answer=NOT_FOUND_MESSAGE, sources=[])

        prompt = build_prompt(req.question, hits)
        answer = await self._llm.generate(prompt)

        if not answer or answer.strip() == NOT_FOUND_SENTINEL:
            return QueryResponse(found=False, answer=NOT_FOUND_MESSAGE, sources=[])

        sources = _dedupe_sources(hits, limit=5)
        return QueryResponse(found=True, answer=answer, sources=sources)
