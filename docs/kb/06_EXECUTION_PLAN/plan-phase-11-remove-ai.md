---
id: plan-phase-11-remove-ai
title: Phase 11 — Gỡ hoàn toàn AI/RAG (code, DB, UI, vận hành)
type: plan
status: living
tags: [plan, removal, ai, rag, migration]
related: [plan-00-overview, workflow-solo-dev, adr-022-remove-ai-rag, adr-021-derived-learning-activity, plan-phase-12-exam-v2, ui-screens-admin, ui-screens-client, database-prisma-schema-exam-ai, database-seed-data, FILE_MAPPING, FILE_MAPPING_ADMIN]
source: "ADR-022; Q-32, Q-33"
updated: 2026-12-09
---
# Phase 11 — Gỡ AI/RAG

> **Trạng thái**: ⬜ chưa bắt đầu. **Làm trước P12.** Nhánh `chore/remove-ai`. Cỡ **M** (xóa là chính; phần sửa nằm ở dashboard/hồ sơ SV/`lastActivityAt`). **Phụ thuộc**: P00–P10. Migration: `p11_remove_ai`. Danh sách bên dưới suy từ nhật ký P07–P10 — **chạy lệnh `rg` cuối phase để bắt phần còn sót**.

## Việc cần làm
### 0. Sao lưu & kiểm tra dữ liệu (▶️ Tech Lead, trước khi chạy migration)
- [ ] `pg_dump -t ai_documents -t ai_messages <db> > backup_ai_YYYYMMDD.sql`
- [ ] `SELECT count(*) FROM ai_messages;` · `SELECT count(*) FROM ai_documents;` · **`SELECT count(*) FROM ai_documents WHERE lesson_id IS NULL;`** (tài liệu tải riêng ở A05). Nếu > 0: xuất `file_url`/`file_public_id` để dọn tệp mồ côi trên Cloudinary (thư mục `…/ai-docs/`) — thủ công, không chặn migration. PDF bài học vẫn nằm ở `lessons.file_url`, **không mất**.
### 1. DTO / types (`backend/src/types/`) → `./sync-types.sh`
- [ ] Xóa `dto/ai.ts`, `dto/admin-ai-docs.ts`; mã lỗi `NO_READY_DOCUMENTS`, `DOCUMENT_BUSY`, `AI_UNAVAILABLE`, `AI_TIMEOUT`; nhãn `aiDocStatus`, `aiDocError`; `LessonDto.aiDocument`
- [ ] `DashboardDto`: thẻ "lượt hỏi AI" → `attemptCount` · `StudentProfileDto.summary.aiQuestionCount` → `examAttemptedCount` · `ActivityType`: bỏ `AI_QUESTION` (còn 4 loại) ([[adr-021-derived-learning-activity]])
### 2. Frontend (Bước 1)
- [ ] Xóa C07: `app/(client)/ai/`, `ChatPanel`, `MessageBubble`, `SourceLine`, `ai-chat.http.ts`; bỏ mục "Trợ lý AI" ở Navbar; đổi chữ quảng bá ở CLIENT·01
- [ ] Xóa A05: `app/admin/(panel)/ai-documents/`, `AiDocumentsManager`, `AiDocumentTable`, `features/ai/useAiDocuments.ts`, `admin-ai-docs.http.ts`; `FileDropzone` **giữ** nếu A03 còn dùng; bỏ nhóm "TRỢ LÝ AI · Tài liệu AI" trong `features/admin/nav.ts`
- [ ] A13: xóa tab và route `courses/[courseId]/ai-documents/` ⇒ **4 tab** (Tổng quan · Nội dung · Sinh viên · Bài kiểm tra)
- [ ] A03: bỏ chip/thông báo trạng thái nạp AI của bài PDF (nếu có)
- [ ] A01: thẻ 4 → **"Lượt nộp bài kiểm tra"** · A16: thẻ 5 → **"Bài kiểm tra đã làm"**, bỏ mục "Hỏi Trợ lý AI ở khóa …" khỏi dòng thời gian
- [ ] Ảnh thiết kế: đánh dấu hủy `ADMIN · 05`, `CLIENT · 07`
### 3. Backend (Bước 2)
- [ ] Xóa `modules/ai-documents/`, `modules/ai-chat/`, `modules/internal/`, `lib/rag-client.ts`, `jobs/stuck-document-sweeper.ts` (và lệnh khởi động trong `app.ts`), các mount `/ai`, `/admin/ai-documents`, `/internal`
- [ ] Gỡ cổng `IngestDispatcher`/`VectorCleaner` và việc inject vào `AdminContentService`, `AdminCoursesService`: upload/thay PDF bài học **chỉ lưu file**; xóa bài/module/khóa **bỏ bước xóa vector** và các chặn `502/504` do RAG; bỏ `upsertAiDocument`
- [ ] `config/env`: bỏ `RAG_BASE_URL`, `RAG_INTERNAL_KEY`, `RAG_TIMEOUT_MS`, `BACKEND_CALLBACK_BASE_URL`; `file-validation.ts` **giữ** (dùng cho upload bài học)
- [ ] `modules/dashboard`: thẻ AI → `COUNT(attempts)` (ADMIN `scope=ALL`; TEACHER `scope=OWN` = lượt nộp của bài thuộc khóa mình)
- [ ] `modules/students` (hồ sơ A16, KPI A15 "Hoạt động 30 ngày") và `modules/course-students` (A14): bỏ nguồn `ai_messages` khỏi `lastActivityAt`, `LearningStatus`, dòng thời gian
- [ ] `seed.ts`/`seed-ids`: bỏ tài liệu AI và lượt hỏi mẫu
### 4. DB
- [ ] `schema.prisma`: xóa model `AiDocument`, `AiMessage`, enum `DocStatus` và quan hệ `User.aiDocuments|aiMessages`, `Course.aiDocuments|aiMessages`, `Lesson.aiDocument`
- [ ] Migration `p11_remove_ai` (tạo bằng `migrate dev --create-only`, kiểm SQL):
```sql
DROP TABLE IF EXISTS ai_messages;
DROP TABLE IF EXISTS ai_documents;
DROP TYPE  IF EXISTS "DocStatus";
```
- [ ] ▶️ Tech Lead chạy: `cd backend && npm run prisma:migrate -- --name p11_remove_ai` rồi `npm run db:seed`
### 5. Dịch vụ & vận hành
- [ ] Xóa `rag-service/` (kể cả `data/chroma`, `.env`, `tests/`); `.gitignore` bỏ `rag-service/data/`; `.env.example` bỏ mọi biến RAG/Gemini; README/hướng dẫn chạy còn **2 terminal** (backend, frontend); `graphify` cập nhật

## Kiểm chứng (kết quả phải rỗng)
```bash
rg -i "rag|gemini|chroma|aiDocument|ai_document|AiMessage|ai_message|ai-chat|ai-doc|stuck-document|IngestDispatcher|VectorCleaner|INTERNAL_KEY|AI_UNAVAILABLE|AI_TIMEOUT|NO_READY_DOCUMENTS|DOCUMENT_BUSY|DocStatus|AI_QUESTION|aiQuestion|BACKEND_CALLBACK" backend frontend --glob '!**/node_modules/**' --glob '!**/migrations/**'
rg -i "trợ lý ai|tài liệu ai|hỏi ai" frontend/src
```
## Checklist test tay (Tech Lead)
- [ ] `tsc` cả hai dự án sạch; backend khởi động **không** cần biến RAG; `db:seed` chạy được
- [ ] Đăng nhập/học/thi như trước; tải, thay, xóa PDF bài học và xóa module/khóa chạy **không** gọi RAG
- [ ] `GET /ai/courses`, `POST /internal/…`, `/admin/ai-documents` trả `404`
- [ ] A01 thẻ "Lượt nộp bài kiểm tra" khớp seed; A13 còn 4 tab; A15/A16/A14 đúng, không còn "Lượt hỏi AI"; Navbar/sidebar không còn mục AI
- [ ] `python3 tools/kb_lint.py` không thêm lỗi mới
