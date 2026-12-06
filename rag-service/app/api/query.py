from fastapi import APIRouter, Depends, HTTPException
from app.api.deps import get_container, verify_key
from app.core.embeddings import EmbeddingError
from app.core.llm import LlmError
from app.schemas.rag import QueryRequest, QueryResponse

router = APIRouter()


@router.post("/query", response_model=QueryResponse)
async def query_course(
    req: QueryRequest,
    _: None = Depends(verify_key),
) -> QueryResponse:
    container = get_container()
    try:
        return await container.query_service.ask(req)
    except (EmbeddingError, LlmError) as exc:
        raise HTTPException(
            status_code=502,
            detail={"code": "AI_UNAVAILABLE", "message": str(exc)},
        ) from exc
