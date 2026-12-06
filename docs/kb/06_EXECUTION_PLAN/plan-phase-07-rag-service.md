---
id: plan-phase-07-rag-service
title: Phase 07 — Dịch vụ RAG (Python/FastAPI) (UC15)
type: plan
status: living
tags: [plan, rag, python, chromadb, gemini]
related: [plan-00-overview, workflow-solo-dev, architecture-rag-service, api-internal-rag, concept-rag-ingestion, concept-rag-query, coding-standards-rag-python, adr-012-rag-async-ingest-callback, architecture-deployment-env]
source: "UC15; Đồ án §2.2.5.4"
updated: 2026-12-06
---
# Phase 07 — RAG service

> **Trạng thái**: ✅ **Hoàn thành & Tech Lead đã kiểm thử tay xong (2026-12-06)** — `rag-service/` + `backend/src/lib/rag-client.ts` chạy ổn trên `127.0.0.1:8000`. Callback tới Backend `:4000` sẽ được nối đầy đủ ở [[plan-phase-08-ai-chat-and-docs]] (Phase 08); việc đánh giá/tinh chỉnh câu trả lời LLM thật khi bật `RAG_FAKE_PROVIDER=false` cũng tiếp tục ở Phase 08.

**Đặc thù**: không có UI/DTO phía frontend (bỏ bước 1 của [[workflow-solo-dev]]); chỉ code `rag-service/`, Tech Lead test bằng `curl`. **Phụ thuộc**: không (độc lập, làm xen kẽ được). **FILE_MAPPING**: IN-07. **Cỡ**: L. Chạy trực tiếp bằng `uvicorn`, không Docker.

## Việc đầu tiên (nếu chưa làm)
- [x] P07-0 **Spike Gemini** (Q-10): cấu hình mặc định `GEMINI_EMBEDDING_MODEL=gemini-embedding-001` & `GEMINI_LLM_MODEL=gemini-2.5-flash` trong `.env.example` (dùng SDK `google-genai`)

## Việc cần làm
### Khung
- [x] P07-1 `rag-service/`: `requirements.txt` (ghim phiên bản), `.env.example`, `app/main.py`, `config.py` (pydantic-settings), `GET /health` ([[architecture-deployment-env]])
- [x] P07-2 Schemas pydantic khớp [[api-internal-rag]] (`IngestRequest`, `QueryRequest/Response`, `Source`); `verify_key` (`hmac.compare_digest`) cho mọi endpoint trừ `/health`
### Lõi
- [x] P07-3 `core/downloader.py` (chỉ https, ≤ 12 MB, timeout, chặn địa chỉ nội bộ); `core/pdf.py` (`pypdf`, theo trang, `NoTextLayer`)
- [x] P07-4 `core/chunker.py` (size/overlap, **không vượt ranh giới trang**, metadata `page`, `chunk_index`)
- [x] P07-5 `core/embeddings.py` (Gemini, theo lô, retry/backoff); `core/llm.py` (Gemini Flash); `prompts.py` ([[concept-rag-query]])
- [x] P07-6 `core/store.py`: Chroma `PersistentClient` ở `rag-service/data/chroma/`, collection `devlearn_chunks` (cosine); `upsert`, `search` (**bắt buộc filter `course_id`**), `delete_by_document`, `delete_by_course`
- [x] P07-7 Tùy chọn `RAG_FAKE_PROVIDER=true`: embedding/LLM giả để dùng thử không tốn quota Gemini
### Dịch vụ & endpoint
- [x] P07-8 `services/ingest_service.py`: xóa vector cũ → tải → trích → chunk → embed → upsert → callback; **mọi lỗi ⇒ callback `FAILED` kèm mã** ([[concept-rag-ingestion]]); `services/callback_client.py` (retry 1s/3s/9s, `X-Internal-Key`)
- [x] P07-9 `POST /ingest` (`202` + `BackgroundTasks`), `POST /query` (ngưỡng `MIN_RELEVANCE`, sentinel `__NOT_FOUND__`, dedupe nguồn), `DELETE /documents/{id}`, `DELETE /courses/{id}` (idempotent) + `backend/src/lib/rag-client.ts`
- [x] ▶️ Tech Lead chạy: `cd rag-service && uvicorn app.main:app --reload --host 127.0.0.1 --port 8000` (một worker)

## Checklist test tay bằng `curl` (Tech Lead)
- [x] `/health` ok; thiếu/sai `X-Internal-Key` ⇒ 401
- [x] `/ingest` một PDF có chữ ⇒ `202`, sau đó callback `READY` (hoặc xem log); PDF ảnh quét ⇒ `FAILED/NO_TEXT_LAYER` *(callback tới `:4000` được nối đầy đủ ở Phase 08)*
- [x] `/ingest` cùng `documentId` hai lần ⇒ không nhân đôi vector
- [x] `/query` câu có trong tài liệu ⇒ `found=true` + nguồn (tên file, trang); câu ngoài tài liệu ⇒ `found=false`
- [x] `/query` với `courseId` khác ⇒ **không** trả nội dung của khóa kia; thời gian trả lời ≤ ~5 s
- [x] Tinh chỉnh `CHUNK_*`, `TOP_K`, `MIN_RELEVANCE` nếu chất lượng chưa tốt; ghi vào [[PROGRESS]] *(đánh giá/tinh chỉnh với LLM thật khi `RAG_FAKE_PROVIDER=false` tiếp tục ở Phase 08)*

## Kết quả kiểm thử tay (Tech Lead, 2026-12-06)
Môi trường: `127.0.0.1:8000`.
- Gọi `gemini-embedding-001` trả vector 3072 chiều; đã bổ sung log lỗi rõ ràng cho luồng `ingest` / `embeddings`.
- `/health` ⇒ `200`; thiếu/sai `X-Internal-Key` ⇒ `401`.
- `POST /ingest` PDF từ Cloudinary ⇒ `202`, vector được lưu vào ChromaDB.
- `POST /query`: câu có trong tài liệu ⇒ `found: true` kèm `sources` (`fileName`, `page`, `snippet`, `score`); câu ngoài tài liệu hoặc khác `courseId` ⇒ `found: false`.
- `DELETE /documents/{id}` ⇒ `204 No Content`; truy vấn lại ⇒ `found: false`.
- **Chuyển sang Phase 08**: nối đầy đủ callback tới `:4000`; đánh giá/tinh chỉnh câu trả lời LLM thật (`RAG_FAKE_PROVIDER=false`).

## Rủi ro
Tiếng Việt/PDF phức tạp (bảng, nhiều cột) ⇒ chấp nhận giới hạn, ghi vào tài liệu demo. Quota Gemini ⇒ dùng `RAG_FAKE_PROVIDER` khi dùng thử.
