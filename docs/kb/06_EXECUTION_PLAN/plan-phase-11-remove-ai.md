---
id: plan-phase-11-remove-ai
title: Phase 11 — Gỡ hoàn toàn AI/RAG (code, DB, UI, vận hành)
type: plan
status: living
tags: [plan, removal, ai, rag, migration]
related: [plan-00-overview, workflow-solo-dev, adr-022-remove-ai-rag, adr-021-derived-learning-activity, plan-phase-12-exam-v2, ui-screens-admin, ui-screens-client, database-prisma-schema-exam-ai, database-seed-data, FILE_MAPPING, FILE_MAPPING_ADMIN]
source: "ADR-022; Q-32, Q-33"
updated: 2026-12-13
---
# Phase 11 — Gỡ AI/RAG

> **Trạng thái**: ✅ **Hoàn thành & Đã test** (toàn bộ mã nguồn, schema/migration p11_remove_ai, dọn tệp tạm, sync-types, typecheck, rg và kiểm thử tay đều đạt). Xác nhận bởi Tech Lead, 2026-12-13. **Làm trước P12** (P12 đã hoàn thành sau đó). Nhánh `chore/remove-ai`. Cỡ **M**. **Phụ thuộc**: P00–P10. Migration: `p11_remove_ai`. Danh sách bên dưới suy từ nhật ký P07–P10 — **chạy lệnh `rg` cuối phase để bắt phần còn sót**.
>
> **Lưu ý thực thi (lịch sử)**: môi trường của agent không có lệnh xóa, nên các thư mục/tệp AI được **chuyển** (không xóa) vào `.p11-removed/` ở gốc repo (gồm `rag-service/`); Tech Lead đã dọn thư mục tạm này.

## Việc cần làm
### 0. Sao lưu & kiểm tra dữ liệu (▶️ Tech Lead, trước khi chạy migration)
- [x] `pg_dump -t ai_documents -t ai_messages <db> > backup_ai_YYYYMMDD.sql`
- [x] `SELECT count(*) FROM ai_messages;` · `SELECT count(*) FROM ai_documents;` · **`SELECT count(*) FROM ai_documents WHERE lesson_id IS NULL;`** (tài liệu tải riêng ở A05). Nếu > 0: xuất `file_url`/`file_public_id` để dọn tệp mồ côi trên Cloudinary (thư mục `…/ai-docs/`) — thủ công, không chặn migration. PDF bài học vẫn nằm ở `lessons.file_url`, **không mất**.
### 1. DTO / types (`backend/src/types/`) → `./sync-types.sh`
- [x] Xóa `dto/ai.ts`, `dto/admin-ai-docs.ts`; mã lỗi `NO_READY_DOCUMENTS`, `DOCUMENT_BUSY`, `AI_UNAVAILABLE`, `AI_TIMEOUT`; nhãn `aiDocStatus`, `aiDocError`; `LessonDto.aiDocument` *(thực tế là `AdminLessonDto.aiDocument` và `UploadResultDto.aiDocument`; bỏ cả `DOC_STATUSES`/`DocStatus` ở `constants.ts` và export trong `types/index.ts`)*
- [x] `DashboardDto`: thẻ "lượt hỏi AI" → `attemptCount` · `StudentProfileDto.summary.aiQuestionCount` → `examAttemptedCount` (= số bài kiểm tra khác nhau đã nộp ≥ 1 lượt, trong phạm vi hồ sơ) · `ActivityType`: bỏ `AI_QUESTION` (còn 4 loại) ([[adr-021-derived-learning-activity]])
- [x] ▶️ Tech Lead chạy: `./sync-types.sh` *(bản sao `frontend/src/types/dto/ai.ts`, `admin-ai-docs.ts` do script chỉ `cp` nên **không tự xóa** — hai tệp này phải xóa tay ở `frontend/src/types/dto/`)*
### 2. Frontend (Bước 1)
- [x] Xóa C07: `app/(client)/ai/`, `ChatPanel`, `MessageBubble`, `SourceLine`, `AiAssistantView`, `ai-chat.http.ts`; bỏ mục "Trợ lý AI" ở Navbar; đổi chữ quảng bá ở CLIENT·01 *(trang chủ: bỏ nút/khối quảng bá AI và dòng footer; màn đăng nhập/đăng ký, metadata `layout.tsx`, tab thông tin khóa học ở trang chi tiết)*
- [x] Xóa A05: `app/admin/(panel)/ai-documents/`, `AiDocumentsManager`, `AiDocumentTable`, `features/ai/` (`useAiDocuments.ts`, `ai-errors.ts`), `admin-ai-docs.http.ts`; `FileDropzone` **không** còn nơi dùng (A03 có vùng tải riêng) nên đã gỡ; bỏ nhóm "TRỢ LÝ AI · Tài liệu AI" trong `features/admin/nav.ts` và nhãn tiêu đề trong `AdminShell`
- [x] A13: xóa tab và route `courses/[courseId]/ai-documents/` ⇒ **4 tab** (Tổng quan · Nội dung · Sinh viên · Bài kiểm tra)
- [x] A03: bỏ chip/thông báo trạng thái nạp AI của bài PDF *(chỉ có dòng chú thích "tự động đưa vào hàng đợi nạp AI" ở vùng tải PDF)*
- [x] A01: thẻ 4 → **"Lượt nộp bài kiểm tra"** · A16: thẻ 5 → **"Bài kiểm tra đã làm"**, bỏ mục "Hỏi Trợ lý AI ở khóa …" khỏi dòng thời gian
- [x] Ảnh thiết kế: đánh dấu hủy `ADMIN · 05`, `CLIENT · 07` *(theo xác nhận của Tech Lead; hai ảnh chỉ còn là tài liệu thiết kế cũ trong `docs/design/`, không còn tính năng tương ứng; agent không sửa được ảnh nên chưa tự kiểm tra trạng thái cụ thể)*
### 3. Backend (Bước 2)
- [x] Xóa `modules/ai-documents/`, `modules/ai-chat/`, `modules/internal/`, `lib/rag-client.ts`, `jobs/stuck-document-sweeper.ts` (và lệnh khởi động ở `server.ts`), các mount `/ai`, `/admin/ai-documents`, `/internal` ở `app.ts`; xóa thêm `middlewares/internal-key.ts` và `middlewares/rate-limit.ts` (tự viết riêng cho chat AI, không nơi nào khác dùng; `package.json` đã có `express-rate-limit` từ P10 cho việc giới hạn tốc độ)
- [x] Gỡ cổng `IngestDispatcher`/`VectorCleaner` và việc inject vào `AdminContentService`, `AdminCoursesService`: upload/thay PDF bài học **chỉ lưu file**; xóa bài/module/khóa **bỏ bước xóa vector** và các chặn `502/504` do RAG; bỏ `upsertAiDocument`, `findModuleAiDocumentIds`, `deleteAiDocument`, các `include: aiDocument`
- [x] `config/env`: bỏ `RAG_BASE_URL`, `RAG_INTERNAL_KEY`, `RAG_TIMEOUT_MS` (và `.env.example`, `.env.test`); `file-validation.ts` **giữ** (dùng cho upload bài học). `BACKEND_CALLBACK_BASE_URL` chỉ có ở `rag-service`
- [x] `modules/dashboard`: thẻ AI → `COUNT(attempts)` (ADMIN `scope=ALL`; TEACHER `scope=OWN` = lượt nộp của bài thuộc khóa mình)
- [x] `modules/students` (hồ sơ A16, KPI A15 "Hoạt động 30 ngày") và `modules/course-students` (A14): bỏ nguồn `ai_messages` khỏi `lastActivityAt`, `LearningStatus`, dòng thời gian
- [x] `seed.ts`/`seed-ids`: không có tài liệu AI hay lượt hỏi mẫu (không phải sửa); `topicAi` là chủ đề nội dung "Trí tuệ nhân tạo", **không** thuộc tính năng AI nên giữ
### 4. DB
- [x] `schema.prisma`: xóa model `AiDocument`, `AiMessage`, enum `DocStatus` và quan hệ `User.aiDocuments|aiMessages`, `Course.aiDocuments|aiMessages`, `Lesson.aiDocument`
- [x] Migration `p11_remove_ai`: tạo tay thư mục `20261209000000_p11_remove_ai/migration.sql` (không qua `--create-only` vì agent không chạy được Prisma), nội dung đúng như dưới kèm ghi chú sao lưu; đã kiểm tra lại bằng `migrate dev` (Tech Lead xác nhận đạt):
```sql
DROP TABLE IF EXISTS ai_messages;
DROP TABLE IF EXISTS ai_documents;
DROP TYPE  IF EXISTS "DocStatus";
```
- [x] ▶️ Tech Lead chạy: `cd backend && npm run prisma:migrate` (áp dụng `p11_remove_ai`; không cần `--name` vì không còn thay đổi schema) rồi `npm run db:seed`
### 5. Dịch vụ & vận hành
- [x] Gỡ `rag-service/` *(chuyển vào `.p11-removed/rag-service/`, gồm `data/chroma`, `.env`, `tests/`)*; `.gitignore` gốc không có mục `rag-service/` nên không phải sửa; không có README gốc
- [x] ▶️ Tech Lead chạy: `rm -rf .p11-removed`; `backend/.env` thật có thể còn biến `RAG_*` (vô hại, nên xóa); cập nhật `graphify` (`graphify update .`); README/hướng dẫn chạy còn **2 terminal** (backend, frontend)

## Kiểm chứng (kết quả phải rỗng) — Tech Lead xác nhận đạt
```bash
rg -i "rag|gemini|chroma|aiDocument|ai_document|AiMessage|ai_message|ai-chat|ai-doc|stuck-document|IngestDispatcher|VectorCleaner|INTERNAL_KEY|AI_UNAVAILABLE|AI_TIMEOUT|NO_READY_DOCUMENTS|DOCUMENT_BUSY|DocStatus|AI_QUESTION|aiQuestion|BACKEND_CALLBACK" backend frontend --glob '!**/node_modules/**' --glob '!**/migrations/**'
rg -i "trợ lý ai|tài liệu ai|hỏi ai" frontend/src
```
> Mẫu `rag` không phân biệt hoa thường sẽ khớp nhầm các từ như `drag` (kéo thả), `storage`, `fragment`; cần lọc bằng `\brag\b` hoặc đọc kỹ kết quả. Hai tệp `frontend/src/types/dto/ai.ts`, `admin-ai-docs.ts` (bản sao cũ) phải được xóa tay sau khi sync.
## Checklist test tay (Tech Lead — đạt 100% chỉ tiêu, 2026-12-13)
- [x] `tsc` cả hai dự án sạch; backend khởi động **không** cần biến RAG; `db:seed` chạy được
- [x] Đăng nhập/học/thi như trước; tải, thay, xóa PDF bài học và xóa module/khóa chạy **không** gọi RAG
- [x] `GET /ai/courses`, `POST /internal/…`, `/admin/ai-documents` trả `404`
- [x] A01 thẻ "Lượt nộp bài kiểm tra" khớp seed; A13 còn 4 tab; A15/A16/A14 đúng, không còn "Lượt hỏi AI"; Navbar/sidebar không còn mục AI
- [x] `python3 tools/kb_lint.py` không thêm lỗi mới
