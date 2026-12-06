from fastapi import APIRouter, BackgroundTasks, Depends
from app.api.deps import get_container, verify_key
from app.schemas.rag import IngestRequest, IngestResponse

router = APIRouter()


@router.post("/ingest", status_code=202, response_model=IngestResponse)
async def ingest_document(
    req: IngestRequest,
    background_tasks: BackgroundTasks,
    _: None = Depends(verify_key),
) -> IngestResponse:
    container = get_container()
    background_tasks.add_task(container.ingest_service.run, req)
    return IngestResponse(accepted=True, documentId=req.documentId)
