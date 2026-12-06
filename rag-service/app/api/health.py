from fastapi import APIRouter
from app.api.deps import get_container
from app.schemas.rag import HealthResponse

router = APIRouter()


@router.get("/health", response_model=HealthResponse)
def health() -> HealthResponse:
    container = get_container()
    count = container.store.count()
    return HealthResponse(status="ok", chroma="ok", collectionCount=count)
