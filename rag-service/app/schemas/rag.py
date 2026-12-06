from pydantic import BaseModel, Field, HttpUrl


class IngestRequest(BaseModel):
    courseId: str = Field(..., min_length=1)
    documentId: str = Field(..., min_length=1)
    fileUrl: HttpUrl
    fileName: str = Field(..., min_length=1, max_length=255)


class IngestResponse(BaseModel):
    accepted: bool = True
    documentId: str


class QueryRequest(BaseModel):
    courseId: str = Field(..., min_length=1)
    question: str = Field(..., min_length=1, max_length=1000)
    topK: int | None = Field(default=None, ge=1, le=10)


class Source(BaseModel):
    documentId: str
    fileName: str
    page: int
    snippet: str
    score: float


class QueryResponse(BaseModel):
    answer: str
    found: bool
    sources: list[Source]


class HealthResponse(BaseModel):
    status: str
    chroma: str
    collectionCount: int
