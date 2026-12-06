import logging
from fastapi import FastAPI
from app.api import documents, health, ingest, query

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s [%(name)s] %(message)s",
)

app = FastAPI(
    title="DevLearn RAG Service",
    version="1.0.0",
    docs_url="/docs",
    redoc_url=None,
)

app.include_router(health.router)
app.include_router(ingest.router)
app.include_router(query.router)
app.include_router(documents.router)
