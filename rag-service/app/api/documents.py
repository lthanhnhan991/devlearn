from fastapi import APIRouter, Depends
from fastapi.concurrency import run_in_threadpool
from app.api.deps import get_container, verify_key

router = APIRouter()


@router.delete("/documents/{document_id}", status_code=204)
async def delete_document_vectors(
    document_id: str,
    _: None = Depends(verify_key),
) -> None:
    container = get_container()
    await run_in_threadpool(container.store.delete_by_document, document_id)


@router.delete("/courses/{course_id}", status_code=204)
async def delete_course_vectors(
    course_id: str,
    _: None = Depends(verify_key),
) -> None:
    container = get_container()
    await run_in_threadpool(container.store.delete_by_course, course_id)
