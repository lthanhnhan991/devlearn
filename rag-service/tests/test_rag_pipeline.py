import chromadb
from app.core.chunker import chunk_pages
from app.core.pdf import PageText
from app.core.store import VectorStore
from app.core.embeddings import _fake_vector


def test_chunk_pages_never_crosses_page_boundary():
    pages = [
        PageText(page=1, text="Trang 1 nội dung ngắn. " * 20),
        PageText(page=2, text="Trang 2 nội dung khác. " * 20),
    ]
    chunks = chunk_pages(pages, chunk_size=150, chunk_overlap=30)
    assert len(chunks) >= 2
    assert all("Trang 2" not in c.text for c in chunks if c.page == 1)
    assert all("Trang 1" not in c.text for c in chunks if c.page == 2)


def test_vector_store_course_isolation_and_delete():
    client = chromadb.EphemeralClient()
    store = VectorStore(persist_dir="", collection_name="test_chunks", client=client)

    chunks = chunk_pages([PageText(page=1, text="Python list rất linh hoạt.")], 500, 50)
    vecs = [_fake_vector(c.text) for c in chunks]

    store.upsert("course-1", "doc-1", "python.pdf", chunks, vecs)

    hits_c1 = store.search(_fake_vector("Python list"), course_id="course-1", top_k=3)
    hits_c2 = store.search(_fake_vector("Python list"), course_id="course-2", top_k=3)

    assert len(hits_c1) == 1
    assert hits_c2 == []

    store.delete_by_document("doc-1")
    assert store.count() == 0
