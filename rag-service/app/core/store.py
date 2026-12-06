from pathlib import Path
import chromadb
from chromadb.api import ClientAPI
from app.core.chunker import TextChunk
from app.prompts import ContextHit


class VectorStore:
    def __init__(
        self,
        persist_dir: str,
        collection_name: str = "devlearn_chunks",
        client: ClientAPI | None = None,
    ) -> None:
        if client is not None:
            self._client = client
        else:
            Path(persist_dir).mkdir(parents=True, exist_ok=True)
            self._client = chromadb.PersistentClient(path=persist_dir)

        self._collection = self._client.get_or_create_collection(
            name=collection_name,
            metadata={"hnsw:space": "cosine"},
        )

    def upsert(
        self,
        course_id: str,
        document_id: str,
        file_name: str,
        chunks: list[TextChunk],
        vectors: list[list[float]],
    ) -> int:
        if not chunks:
            return 0

        ids = [f"{document_id}:{c.chunk_index}" for c in chunks]
        documents = [c.text for c in chunks]
        metadatas = [
            {
                "course_id": course_id,
                "document_id": document_id,
                "file_name": file_name,
                "page": c.page,
                "chunk_index": c.chunk_index,
            }
            for c in chunks
        ]

        self._collection.upsert(
            ids=ids,
            embeddings=vectors,
            documents=documents,
            metadatas=metadatas,
        )
        return len(chunks)

    def search(
        self,
        query_vector: list[float],
        course_id: str,
        top_k: int = 5,
    ) -> list[ContextHit]:
        total = self._collection.count()
        if total == 0:
            return []

        result = self._collection.query(
            query_embeddings=[query_vector],
            n_results=min(top_k, total),
            where={"course_id": course_id},
            include=["documents", "metadatas", "distances"],
        )

        docs = (result.get("documents") or [[]])[0]
        metas = (result.get("metadatas") or [[]])[0]
        dists = (result.get("distances") or [[]])[0]

        hits: list[ContextHit] = []
        for doc, meta, dist in zip(docs, metas, dists):
            if not meta:
                continue
            similarity = max(0.0, 1.0 - float(dist))
            hits.append(
                ContextHit(
                    document_id=str(meta.get("document_id", "")),
                    file_name=str(meta.get("file_name", "")),
                    page=int(meta.get("page", 1)),
                    text=str(doc),
                    similarity=round(similarity, 4),
                )
            )
        return hits

    def delete_by_document(self, document_id: str) -> None:
        self._collection.delete(where={"document_id": document_id})

    def delete_by_course(self, course_id: str) -> None:
        self._collection.delete(where={"course_id": course_id})

    def count(self) -> int:
        return self._collection.count()
