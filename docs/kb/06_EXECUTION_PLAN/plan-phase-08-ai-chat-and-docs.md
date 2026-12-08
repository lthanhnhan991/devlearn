---
id: plan-phase-08-ai-chat-and-docs
title: Phase 08 — Tài liệu AI (Admin) + Chat AI (SV) (UC07, UC11)
type: plan
status: living
tags: [plan, ai, rag, chat, documents]
related: [plan-00-overview, workflow-solo-dev, concept-rag-ingestion, concept-rag-query, api-ai-chat, api-admin-ai-docs, api-internal-rag, plan-phase-07-rag-service, ui-screens-admin, ui-screens-client, database-erd]
source: "UC07, UC11; UI A05, C07"
updated: 2026-12-07
---
# Phase 08 — AI docs & Chat

> **Trạng thái**: ✅ **Hoàn thành & Tech Lead đã kiểm thử tay xong (2026-12-07)** — cả 3 cụm (DTO/schema/callback/sweeper · API `ai-documents`/`ai-chat` + nối `content`/`courses` · Frontend A05 + C07) đã chạy; luồng Nạp lại → Đã nạp và hỏi Trợ lý AI kèm nguồn trích dẫn hoạt động. Đánh giá/tinh chỉnh chất lượng câu trả lời LLM thật khi bật `RAG_FAKE_PROVIDER=false` vẫn là việc theo dõi sau (xem "Điểm phát sinh").

**Phạm vi**: A05 tài liệu AI, C07 chat AI, ghép Backend ↔ RAG. **Phụ thuộc**: P04, P07. **FILE_MAPPING**: AD-10, CL-12, IN-08. **Cỡ**: L.

## Việc cần làm
### DTO
- [x] P08-1 `backend/src/types/dto/ai.ts`, `admin-ai-docs.ts`: `AiDocumentDto`, `AiCourseOptionDto`, `AiMessageDto`, `AskReq/Res`, `SourceDto` ([[api-ai-chat]], [[api-admin-ai-docs]]) → `./sync-types.sh` *(kèm `errors.ts`: `NO_READY_DOCUMENTS`, `DOCUMENT_BUSY`; `labels.ts`: `aiDocStatus`, `aiDocError`)*
### UI
- [x] P08-2 A05: `FileDropzone` + chọn khóa (G-05), `AiDocumentTable` (chip trạng thái, `errorMessage` dịch sang tiếng Việt, **Nạp lại · Xóa** có xác nhận), tự làm mới mỗi 3–5 giây khi còn dòng đang xử lý *(dùng chung `AiDocumentsManager` cho A05 và tab `ai-documents` của chi tiết khóa; mục "Tài liệu AI" đã bật ở `features/admin/nav.ts`)*
- [x] P08-3 C07: `ChatPanel` (select khóa, bong bóng, "Nguồn: tài liệu, trang n", trạng thái đang trả lời, nút Thử lại), trạng thái chưa ghi danh khóa nào / khóa chưa có tài liệu, giới hạn 1000 ký tự *(`MessageBubble`, `SourceLine` không hiển thị `score`; link `/ai` đã có sẵn ở Navbar)*
### Gọi API (http)
- [x] P08-4 `services/http/admin-ai-docs.http.ts` (multipart), `ai-chat.http.ts`; hook làm mới định kỳ khi còn `PENDING|PROCESSING` *(hook `features/ai/useAiDocuments.ts`, chu kỳ 4 giây; tên export chat có tiền tố `Ai`: `getAiCourses`, `getAiMessages`, `askAi`)*
### Backend
- [x] P08-5 `lib/rag-client.ts`: `ingest`, `query`, `deleteDocument`, `deleteCourse` (timeout, ánh xạ lỗi — [[api-internal-rag]]) *(đã có từ P07; P08 chỉ rà soát: đọc body trong cửa sổ timeout, JSON hỏng ⇒ `AI_UNAVAILABLE`, DELETE chỉ coi 2xx là thành công)*
- [x] P08-6 `modules/ai-documents`: list / POST (multipart → Cloudinary → `PENDING` → `/ingest` → `PROCESSING`) / reingest / delete (RAG trước, DB sau; **giữ file** nếu có `lesson_id`)
- [x] P08-7 Thay bản no-op `IngestDispatcher`/`VectorCleaner` của P04 bằng bản thật: upload PDF bài học ⇒ ingest; xóa bài/khóa ⇒ xóa vector *(thực tế P04 chưa có hai cổng này; P08 tạo interface `IngestDispatcher`/`VectorCleaner` do `AiDocumentsService` cài đặt, inject vào `AdminContentService` và `AdminCoursesService`)*
- [x] P08-8 `modules/internal`: `POST /internal/ai-documents/:id/status` (kiểm key; chuyển trạng thái hợp lệ; `404` khi đã xóa); `jobs/stuck-document-sweeper.ts` (5 phút; > 15 phút ⇒ `FAILED/TIMEOUT`)
- [x] P08-9 `modules/ai-chat`: `GET /ai/courses`, `GET …/messages`, `POST …/ask` (kiểm ghi danh + có tài liệu `READY`; lưu `ai_messages` gồm `sources`; **không lưu khi lỗi**; rate limit 10/phút/người dùng)
### Cập nhật DB
- [x] P08-10 ~~`schema.prisma`: thêm `AiMessage` + `User.aiMessages`, `Course.aiMessages`~~ — **không cần**: `AiMessage`/bảng `ai_messages` và các relation đã có từ migration `init`. Thay đổi thực tế: `AiDocument.updatedAt` (`@default(now()) @updatedAt`, map `updated_at`) + index `[status, updatedAt]`
- [x] ▶️ Tech Lead chạy: `cd backend && npm run prisma:migrate -- --name p08_ai_document_updated_at` *(thay cho `p08_ai_messages`)*

## Checklist test tay (Tech Lead — bật 3 terminal: backend, rag-service, frontend)
- [x] GV tải PDF ở A05 ⇒ "Đang xử lý" → "Đã nạp"; PDF ảnh quét ⇒ "Lỗi" + lý do; **Nạp lại** hoạt động; xóa tài liệu ⇒ AI không còn trích nguồn đó
- [x] SV hỏi ⇒ có câu trả lời + "Nguồn: tên tài liệu, trang n"; câu ngoài tài liệu ⇒ thông báo không tìm thấy; chưa ghi danh ⇒ bị chặn
- [x] Tắt rag-service rồi hỏi ⇒ báo lỗi thân thiện + Thử lại (và không lưu lượt hỏi lỗi)
- [x] Khóa A không rò nội dung sang khóa B; hỏi > 10 câu/phút ⇒ 429

## Điểm phát sinh thực tế (đã chốt)
- **Migration**: dùng `p08_ai_document_updated_at`. Job quét treo dựa vào `updatedAt` (đặt lại khi đổi trạng thái hoặc Nạp lại), không dùng `uploadedAt`, để không quét nhầm tài liệu vừa bấm Nạp lại.
- **Chống race callback**: chỉ chuyển `PENDING → PROCESSING` bằng cập nhật có điều kiện (`markProcessingIfPending`); callback chỉ nhận `PENDING|PROCESSING → READY|FAILED`. Callback lặp hoặc đến muộn khi đã `READY/FAILED` bị bỏ qua nhưng vẫn trả `200`; bản ghi đã xóa hoặc id sai định dạng ⇒ `404`. `chunkCount` chỉ ghi log (chưa có cột lưu).
- **Biến môi trường**: khóa nội bộ là `RAG_INTERNAL_KEY` ở cả `backend/.env` và `rag-service/.env` (giá trị phải khớp). Địa chỉ callback của rag-service là **`BACKEND_CALLBACK_BASE_URL`** (mặc định `http://127.0.0.1:4000`), không phải `API_CALLBACK_BASE_URL`; đường dẫn đầy đủ `{base}/internal/ai-documents/:id/status`.
- **Mã lỗi**: 5 mã chuẩn `NO_TEXT_LAYER`, `DOWNLOAD_FAILED`, `EMBEDDING_FAILED`, `RAG_UNREACHABLE`, `TIMEOUT`. rag-service còn phát `INGEST_FAILED` (lỗi chưa phân loại); backend **map mọi mã lạ (gồm `INGEST_FAILED`) về `EMBEDDING_FAILED` kèm log cảnh báo**. Hướng xử lý triệt để (sửa rag-service phát mã chuẩn, hoặc thêm mã thứ 6) để ngỏ.
- **Phân quyền A05** (theo guard của `admin-courses`): GV chỉ thao tác trên khóa/tài liệu của mình, ADMIN thao tác tất cả; sai quyền `403`, không tồn tại `404`.
- **Phân quyền C07**: chỉ `STUDENT`; `TEACHER`/`ADMIN` nhận `403`; chưa ghi danh ⇒ `403 NOT_ENROLLED`; khóa chưa có tài liệu `READY` ⇒ `409 NO_READY_DOCUMENTS`; `found` suy ra từ `sources.length > 0`; lỗi `502/504` không lưu `ai_messages`, `found=false` vẫn lưu.
- **Xóa/thay PDF khi RAG lỗi**: chặn bằng `502/504`, giữ nguyên dữ liệu (RAG trước, DB sau) để tránh sót vector. Thay PDF mà upload Cloudinary lỗi sau khi đã xóa vector ⇒ xóa bản ghi AI. Gỡ PDF, đổi sang URL ngoài hoặc đổi `contentType` khỏi PDF ⇒ xóa vector + bản ghi AI, không ingest URL ngoài. Xóa module/bài/khóa ⇒ xóa vector trước; xóa khóa chỉ gọi RAG khi khóa có tài liệu AI và dọn thêm tệp tải riêng trên Cloudinary.
- **Xóa tài liệu đang `PENDING/PROCESSING` ở A05** vẫn được phép (đúng đặc tả); rủi ro hiếm: ingest đang chạy có thể ghi vector mồ côi sau khi xóa. Xóa tài liệu gắn bài học ở A05 chỉ xóa bản ghi AI, giữ tệp Cloudinary của bài học.
- **Bản ghi `PENDING` cũ từ P04** (chưa từng ingest) bị job quét chuyển `FAILED/TIMEOUT` sau 15 phút kể từ migration; Nạp lại được từ A05.
- **LLM thật**: luồng hỏi đáp với `RAG_FAKE_PROVIDER=false` đã được Tech Lead xác nhận (xem "Hậu kiểm thực tế với Gemini thật" bên dưới). Việc đánh giá chất lượng câu trả lời và tinh chỉnh `CHUNK_*`, `TOP_K`, `MIN_RELEVANCE` vẫn còn để ngỏ, cần làm khi chuẩn bị demo.

## Hậu kiểm thực tế với Gemini thật (2026-12-07, `RAG_FAKE_PROVIDER=false`)
- **Embedding bị `429 RESOURCE_EXHAUSTED` (Free Tier, `gemini-embedding-001`)**: `rag-service/app/core/embeddings.py` gom lô (`EMBEDDING_BATCH_SIZE=25`, nghỉ `EMBEDDING_BATCH_DELAY_MS=500`), parse `retryDelay` + đệm ~1s, tự giãn nhịp giữa các lô sau khi gặp 429, thử lại tối đa `EMBEDDING_MAX_RETRIES=5` (chờ tối đa `EMBEDDING_RETRY_MAX_WAIT_S=90`; lỗi 4xx khác không thử lại; `/query` chỉ thử lại 1 lần, chờ ≤ 8 giây). Biến mới nằm trong `config.py` và `.env.example` (kèm gợi ý `CHUNK_SIZE`/`CHUNK_OVERLAP`). Theo Tech Lead, nạp thành công PDF 72 trang (109 chunks). Contract nội bộ và callback `FAILED/EMBEDDING_FAILED` giữ nguyên.
- **Lệch số chiều vector ChromaDB**: chế độ fake tạo vector 64 chiều, embedding thật 3072 chiều; trộn hai loại trong cùng collection gây lỗi. Khi đổi chế độ cần xóa/tái tạo `rag-service/data/chroma` (hoặc đổi `CHROMA_COLLECTION`) rồi Nạp lại tài liệu từ A05.
- **Model LLM**: `gemini-2.5-flash` trả `404 NotFound` trên project hiện tại → dùng `gemini-3.5-flash-lite` (Free Tier) qua `GEMINI_LLM_MODEL` (đã đổi trong `.env.example`). Lưu ý: giá trị mặc định trong `config.py` vẫn là `gemini-2.5-flash` (chỉ dùng khi `.env` không khai báo) nên đồng bộ.
- **Log khi gọi LLM lỗi** (`app/core/llm.py`): mỗi lần thử ghi tên model, loại lỗi, code/status, thông điệp rút gọn kèm gợi ý theo mã (404 model, 401/403 khóa, 429 quota); sau 3 lần thất bại ghi log lỗi tổng; `LlmError` kèm tên model. Mã `502 AI_UNAVAILABLE`, luồng thử lại và contract không đổi.
- **Xác nhận luồng hoàn chỉnh** (Tech Lead): upload/Nạp lại PDF ở A05 → callback `READY` → hỏi đáp trên `/ai` với LLM thật trả lời kèm nguồn trích dẫn.
- **Còn theo dõi**: PDF rất dài cộng thời gian chờ rate-limit có thể vượt ngưỡng 15 phút của job quét treo (cân nhắc tăng `CHUNK_SIZE`); hết quota theo ngày không tự hồi.

## Rủi ro
Callback không tới ⇒ kiểm `BACKEND_CALLBACK_BASE_URL` trong `rag-service/.env` (mặc định `http://127.0.0.1:4000`) và `RAG_INTERNAL_KEY` hai bên khớp; job quét treo là lưới an toàn. Chuẩn bị sẵn tài liệu đã nạp trước khi demo (quota Gemini).
