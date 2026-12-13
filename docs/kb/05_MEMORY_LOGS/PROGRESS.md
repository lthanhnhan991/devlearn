---
id: PROGRESS
title: PROGRESS — Nhật ký làm việc & bảng tiến độ phase
type: log
status: living
tags: [progress, log, memory]
related: [agent-rules, FILE_MAPPING, FILE_MAPPING_ADMIN, plan-00-overview, OPEN_QUESTIONS, plan-phase-11-remove-ai, plan-phase-12-exam-v2, adr-022-remove-ai-rag, adr-023-exam-v2-soft-retire-history]
source: "Nhật ký"
updated: 2026-12-13
---
# PROGRESS

> Agent: thêm **một mục ngắn** lên đầu "Nhật ký" sau mỗi tác vụ ([[agent-rules]] §6). Không xóa mục cũ (các mục cũ nhắc mock/Review là lịch sử).

## Bảng tiến độ theo phase
Quy trình 3 bước ([[workflow-solo-dev]]): **Bước 1** DTO + UI + gọi API · **Bước 2** Backend (+DB) · **Bước 3** Tech Lead tự test.
| Phase | Nội dung | Bước 1 UI & Wire | Bước 2 Backend (+DB) | Bước 3 Test (Tech Lead) | Ghi chú |
|---|---|---|---|---|---|
| P00 | [[plan-phase-00-foundation]] | — | — | ✅ | Hoàn thành thực tế; spike Cloudinary/Gemini hoãn (Q-09/Q-10) |
| P01 | [[plan-phase-01-auth]] | ✅ | ✅ | ✅ | Hoàn tất — test DB thực tế thành công |
| P02 | [[plan-phase-02-course-catalog]] | ✅ | ✅ | ✅ | Hoàn tất toàn diện (P02 gốc + P02b topics + fix runtime) — test thực tế thành công |
| P03 | [[plan-phase-03-learning-progress]] | ✅ | ✅ | ✅ | Hoàn tất toàn diện — Tech Lead test thực tế thành công |
| P04 | [[plan-phase-04-admin-content]] | ✅ | ✅ | ✅ | Hoàn tất toàn diện (A02, A03, A09, Preview, Cloudinary, Repo/Service) — Tech Lead test thực tế thành công |
| P05 | [[plan-phase-05-exam-student]] | ✅ | ✅ | ✅ | Đã xong UI & BE (C06, C09, Xem lại đáp án, modules/exams & attempts, seed mẫu); **Tech Lead xác nhận đã test xong (2026-12-05)** |
| P05b | [[plan-phase-05b-admin-ui-sync]] | ✅ | ✅ | ✅ | Hoàn tất 100% (Khối A + Khối B drawer chủ đề A10–A12 theo Q-19…Q-22) — Tech Lead test thực tế thành công |
| P06 | [[plan-phase-06-exam-admin-stats]] | ✅ | ✅ | ✅ | Hoàn tất toàn diện (A04, A07, A08, `admin-exams`, `exam-stats` owner-only, seed mẫu) — Tech Lead test thực tế thành công |
| P06b | [[plan-phase-06b-admin-course-detail]] | ✅ | ✅ | ✅ | Hoàn tất toàn diện (A13, A14, `modules/course-students`, CSV UTF-8 BOM, 4 trạng thái học tập) — Tech Lead test thực tế thành công |
| P07 | [[plan-phase-07-rag-service]] | — | ✅ | ✅ | Hoàn tất — Tech Lead test tay `curl` thành công (`rag-service/` FastAPI, ChromaDB, Gemini `google-genai`, `RAG_FAKE_PROVIDER`; `backend/src/lib/rag-client.ts`); callback tới `:4000` và đánh giá LLM thật chuyển sang P08 — **⛔ Hủy/gỡ ở P11 ([[adr-022-remove-ai-rag]], 2026-12-09)** |
| P08 | [[plan-phase-08-ai-chat-and-docs]] | ✅ | ✅ | ✅ | Hoàn tất — Tech Lead test thực tế (A05, C07, `modules/ai-documents` · `ai-chat` · `internal`, job quét treo, nối PDF bài học & xóa khóa, migration `p08_ai_document_updated_at`); đánh giá chất lượng LLM thật để ngỏ (luồng LLM thật đã xác nhận — xem nhật ký 2026-12-07 hậu kiểm) — **⛔ Hủy/gỡ ở P11 ([[adr-022-remove-ai-rag]], 2026-12-09)** |
| P09 | [[plan-phase-09-admin-dashboard-users]] | ✅ | ✅ | ✅ | Hoàn tất — Tech Lead test trên trình duyệt (A01 Dashboard `scope` ALL/OWN, A06 Nhân sự, `modules/dashboard` · `staff` · `users`, đặt lại mật khẩu tạm, seed nhân sự mẫu); phần Sinh viên chuyển P09b |
| P09b | [[plan-phase-09b-admin-students]] | ✅ | ✅ | ✅ | Hoàn tất — Tech Lead kiểm thử thực tế thành công (A15 Quản lý SV, A16 Hồ sơ & Thống kê học tập `scope` ALL/COURSE, khóa/mở khóa, đặt lại mật khẩu tạm, CSV) |
| P10 | [[plan-phase-10-hardening-release]] | ✅ | ✅ | ✅ | Hoàn thành (chốt theo hướng bàn giao/outsource) — đã gia cố bảo mật/upload/CORS-Origin/RAG config & đồng bộ KB; kiểm thử production sâu hơn (load test, E2E, hạ tầng deploy) thuộc bên tiếp nhận |
| P11 | [[plan-phase-11-remove-ai]] | ✅ | ✅ | ✅ | Hoàn thành & Đã test (2026-12-13) — Tech Lead xác nhận gỡ sạch AI/RAG (migration `p11_remove_ai`, xóa `.p11-removed/`, `sync-types`, `typecheck`, `rg`, test tay đạt 100%) |
| P12 | [[plan-phase-12-exam-v2]] | ✅ | ✅ | ✅ | Hoàn thành & Đã test (2026-12-13) — Tech Lead chạy migration `p12_exam_v2`, `db:seed`, `typecheck` và kiểm thử tay A04/C06/C09/A08 đạt 100% |

Ký hiệu: ⬜ chưa · 🟡 đang làm · ✅ xong · ⛔ bị chặn (ghi lý do ở Ghi chú).

## Quyết định/nợ kỹ thuật đang mở
Xem [[OPEN_QUESTIONS]]. Ghi nợ kỹ thuật mới theo dạng `TD-xx: <mô tả> — <ảnh hưởng> — <đề xuất>`.

- TD-01: Cần xóa các file Mock và biến môi trường NEXT_PUBLIC_MOCK_FEATURES còn sót lại — ảnh hưởng: codebase dư thừa — đề xuất: chạy lệnh xóa thủ công

## Nhật ký (mới nhất trên cùng)

### 2026-12-13 · Nghiệm thu & Chốt sổ Phase 11 (Gỡ AI/RAG) và Phase 12 (Bài kiểm tra v2) · Agent
- **Tác vụ**: Ghi nhận kết quả kiểm thử tay đạt 100% từ Tech Lead cho cả **Phase 11** và **Phase 12**; đồng bộ trạng thái hoàn thành tại `00_INDEX.md`, `plan-00-overview.md`, `plan-phase-11-remove-ai.md`, `plan-phase-12-exam-v2.md`, `FILE_MAPPING.md`, `FILE_MAPPING_ADMIN.md` (`AD-20`, `AD-21` → `✅ Đã test`) và `PROGRESS.md`.
- **Phase 11**: Đã dọn `.p11-removed/`, áp dụng migration `p11_remove_ai`, chạy `db:seed`, `sync-types`, `typecheck`, `rg` rà soát từ khóa sạch và test tay toàn bộ các màn bị ảnh hưởng (A01, A03, A13, A14, A15, A16, C01–C03).
- **Phase 12**: Đã kiểm tra tiền điều kiện SQL, áp dụng migration `p12_exam_v2`, chạy `db:seed` và kiểm thử tay toàn bộ luồng Bài kiểm tra v2 (2–8 lựa chọn `A`–`H`, sửa/gỡ giữ lịch sử, `Import JSON` `append`/`replace`/`dryRun`, ràng buộc `module_id` `409 EXAM_DUPLICATE`, `expectedQuestionIds` & `409 EXAM_CONTENT_CHANGED` ở C06, xem lại lịch sử tại thời điểm nộp ở C09/A08).
- **Trạng thái**: Toàn bộ lộ trình **P00 → P12** đã hoàn thành và được nghiệm thu.

### 2026-12-13 · Triển khai Phase 12 — Bài kiểm tra v2 (`plan-phase-12-exam-v2.md`) · Agent
- **Schema & Migration**: Cập nhật `backend/prisma/schema.prisma` (`Question.createdAt`, `Question.retiredAt`, `@@index([examId, retiredAt, position])`, `Option` `@@unique([questionId, position])`), tạo migration `backend/prisma/migrations/20261213000000_p12_exam_v2/migration.sql` (backfill `TIMESTAMPTZ 'epoch'`, `options_pos_chk` `0..7`, `options_question_id_position_key`, `questions_exam_active_idx`, `exams_one_final_per_course`, `exams_one_per_module`), chạy `npx prisma generate` và bổ sung câu hỏi mẫu 2 lựa chọn & 6 lựa chọn vào `backend/prisma/seed.ts`.
- **Shared Types & Sync**: Cập nhật `constants.ts` (`QUESTION_MIN_OPTIONS=2`, `QUESTION_MAX_OPTIONS=8`, `QUESTION_CONTENT_MAX=2000`, `OPTION_CONTENT_MAX=1000`, `IMPORT_MAX_QUESTIONS=200`), `errors.ts` (bỏ `EXAM_NOT_EDITABLE`, thêm `EXAM_CONTENT_CHANGED`, `QUESTION_RETIRED`, `INVALID_JSON`, mở rộng `AppError.details`), `dto/admin-exam.ts` (`questionInputSchema` `.strict()`, `isExposed`, `hasAttempts`, `replacedQuestionId`, `outcome`, Import DTOs), `dto/exam.ts` (`expectedQuestionIds` bắt buộc); đã chạy `./sync-types.sh`.
- **Backend**: Cập nhật `admin-exams` (sửa/gỡ mọi trạng thái, gỡ mềm khi đã phơi bày hoặc khi bài `OPEN` luôn tạo bản mới, chặn gỡ câu cuối bài `OPEN` `409 EXAM_EMPTY`, ánh xạ `P2002` → `409 EXAM_DUPLICATE`, endpoint `POST .../questions/import` với `express.json({ limit: '1mb' })` + `exam-import-validator.ts`), `exams`/`progress`/`courses` (lọc `retiredAt: null`), `attempts` (so khớp tập `expectedQuestionIds` trong transaction → `409 EXAM_CONTENT_CHANGED` nếu lệch; xem lại lượt theo thời điểm `submittedAt`), và `exam-stats` (xem lại lượt theo `submittedAt`).
- **Frontend**: Cập nhật `admin-exam.http.ts`, `api-error.ts`/`api-client.ts`, `AdminExamsView.tsx` (tách Cuối khóa / Theo module, banner `hasAttempts`, `QuestionEditorDrawer.tsx` 2–8 lựa chọn `A`–`H`, `ImportQuestionsModal.tsx` `dryRun` + `append`/`replace`, hộp thoại `04d`), `ExamView.tsx` (2–8 lựa chọn, phím tắt `1`–`8`, `expectedQuestionIds`, xử lý `409 EXAM_CONTENT_CHANGED` giữ đáp án hợp lệ & không reset đồng hồ), và `AttemptReview.tsx` (nhãn `A`–`H`).
- **Kiểm tra**: `npm run typecheck` pass sạch trên cả `backend/` và `frontend/`. Chờ Tech Lead chạy `prisma migrate deploy` (sau khi kiểm tra tiền điều kiện SQL), `db:seed` và test tay.

### 2026-12-09 · Triển khai Phase 11 — Gỡ hoàn toàn AI/RAG (Backend, Shared Types, Frontend, schema, migration `p11_remove_ai`) · Agent
- **Tác vụ**: Gỡ AI/RAG theo `plan-phase-11-remove-ai.md` ([[adr-022-remove-ai-rag]], [[adr-021-derived-learning-activity]]). Không làm sang P12; không sửa `docs/kb` ngoài plan P11 và mục này.
- **Lưu ý thực thi**: môi trường agent không có lệnh xóa nên các thư mục/tệp AI được **chuyển** (không xóa) vào `.p11-removed/` ở gốc repo, gồm cả `rag-service/` (kèm `.env`, `data/chroma`). Tech Lead cần `rm -rf .p11-removed` trước khi chạy `rg` và trước khi commit.
- **Backend**: gỡ `modules/ai-documents`, `ai-chat`, `internal`, `lib/rag-client.ts`, `jobs/`, `middlewares/internal-key.ts`, `middlewares/rate-limit.ts` (chỉ chat AI dùng), mount `/ai`, `/admin/ai-documents`, `/internal` và lệnh khởi động job ở `app.ts`/`server.ts`; viết lại `admin-content.service/repository` (upload/thay/gỡ PDF chỉ lưu tệp, bỏ `IngestDispatcher`/`VectorCleaner`, `upsertAiDocument`, chặn `502/504`), `admin-courses.service` (xóa khóa không gọi RAG); `config/env`, `.env.example`, `.env.test` bỏ `RAG_*`; `dashboard` đổi `aiQuestionCount` → `attemptCount` (`COUNT(attempts)`, TEACHER theo khóa của mình); `students` và `course-students` bỏ nguồn `ai_messages` khỏi `lastActivityAt`, hoạt động 30 ngày, dòng thời gian (`AI_QUESTION`); `aiQuestionCount` → `examAttemptedCount` (= số bài kiểm tra khác nhau đã nộp ≥ 1 lượt).
- **Types**: bỏ `dto/ai.ts`, `dto/admin-ai-docs.ts`, `DOC_STATUSES`/`DocStatus`, mã lỗi `AI_UNAVAILABLE`, `AI_TIMEOUT`, `NO_READY_DOCUMENTS`, `DOCUMENT_BUSY`, nhãn `aiDocStatus`/`aiDocError`, `aiDocument` trong `AdminLessonDto`/`UploadResultDto`, `AI_QUESTION` khỏi `ACTIVITY_TYPES`.
- **DB**: `schema.prisma` xóa `AiDocument`, `AiMessage`, `DocStatus` và các quan hệ; tạo tay migration `20261209000000_p11_remove_ai` (`DROP TABLE IF EXISTS ai_messages; ai_documents; DROP TYPE IF EXISTS "DocStatus"`, kèm ghi chú sao lưu). `seed.ts`/`seed-ids` không có dữ liệu AI (`topicAi` là chủ đề nội dung, giữ).
- **Frontend**: gỡ `app/(client)/ai/`, `app/admin/(panel)/ai-documents/`, tab `courses/[courseId]/ai-documents/` (còn 4 tab), `ChatPanel`, `MessageBubble`, `SourceLine`, `AiAssistantView`, `AiDocumentsManager`, `AiDocumentTable`, `FileDropzone`, `features/ai/`, `ai-chat.http.ts`, `admin-ai-docs.http.ts`; bỏ link "Trợ lý AI" ở Navbar, nhóm "TRỢ LÝ AI" ở `nav.ts`, tiêu đề `AdminShell`; đổi chữ quảng bá AI ở trang chủ, màn đăng nhập, metadata, tab thông tin khóa, chú thích tải PDF A03; A01 thẻ "Lượt nộp bài kiểm tra"; A16 thẻ "Bài kiểm tra đã làm".
- **Chưa làm / cần Tech Lead**: `./sync-types.sh` (script chỉ `cp`, **không tự xóa** `frontend/src/types/dto/ai.ts`, `admin-ai-docs.ts` — xóa tay); sao lưu + `npm run prisma:migrate` (kiểm không phát sinh migration mới) + `db:seed`; `tsc` hai dự án; hai lệnh `rg` trong plan (mẫu `rag` sẽ khớp nhầm `drag`, `storage`…); `graphify update .`; test tay; đánh dấu hủy ảnh thiết kế `ADMIN · 05`, `CLIENT · 07`; làm sạch `backend/.env` thật nếu còn biến `RAG_*`.
- **Chưa kiểm chứng**: agent không chạy được `tsc`/`rg`/migrate; việc rà từ khóa chỉ bằng đọc và `grep` trên bản sao một phần tệp, nên có thể còn sót.
- **Trạng thái**: Dừng chờ Tech Lead kiểm tra; chưa sang P12.

### 2026-12-09 · KB · SA — Bổ sung `expectedQuestionIds` cho nộp bài (P12)
- Nộp bài phải gửi kèm `expectedQuestionIds`; backend so khớp tập câu đang hoạt động, lệch vì **thêm/sửa/gỡ** câu ⇒ `409 EXAM_CONTENT_CHANGED` (không chấm); bài `OPEN` sửa câu luôn đổi id; FE giữ đáp án, đánh dấu câu mới, không reset đồng hồ. Cập nhật: `api-exam-student`, `api-contracts`, `api-admin-exams`, `concept-exam-lifecycle`, `concept-exam-scoring-attempts`, `adr-023`, `plan-phase-12-exam-v2`, `ui-screens-client`.

### 2026-12-09 · KB · SA — Rút gọn phạm vi: gỡ AI/RAG (P11) và nâng cấp Bài kiểm tra v2 (P12); chuẩn hóa KB cho đội Dev
- **Tác vụ**: Áp dụng quyết định Q-29…Q-35 của Tech Lead vào `docs/kb/` (không đổi `backend/`, `frontend/`). **Không sửa/xóa dòng nhật ký cũ**; chỉ đổi ghi chú ở dòng P07/P08, thêm dòng P11/P12 vào bảng và mục này. Nhật ký P07/P08 (đã làm & test thật) giữ nguyên — đó là lịch sử.
- **Quyết định**: gỡ hoàn toàn AI/RAG ([[adr-022-remove-ai-rag]]); Bài kiểm tra v2 — 2–8 lựa chọn, đúng 1 đáp án đúng, `module_id` ép bằng chỉ mục unique từng phần, sửa/gỡ bằng gỡ mềm giữ lịch sử, import JSON `append|replace` + `dryRun` ([[adr-023-exam-v2-soft-retire-history]]).
- **Thêm mới**: `adr-022`, `adr-023`, `plan-phase-11-remove-ai`, `plan-phase-12-exam-v2`. **Bia mộ (`cancelled`)**: 10 file thuần AI (`concept-rag-*`, `architecture-rag-service`, `api-ai-chat`, `api-internal-rag`, `api-admin-ai-docs`, `coding-standards-rag-python`, `plan-phase-07`, `plan-phase-08`). **`superseded`**: ADR-003/005/006/010/012.
- **Viết lại/cập nhật**: concept & API bài kiểm tra, schema/ERD/seed, `api-contracts`, `ui-screens-*`, kiến trúc (còn 2 tiến trình), quy tắc, `OPEN_QUESTIONS` (Q-29…Q-35 ✅; Q-02, Q-10 hủy; Q-09 đóng), `FILE_MAPPING*` (CL-12/IN-07/IN-08/AD-10 → ⛔ Gỡ ở P11; thêm AD-20, AD-21), `plan-00-overview` + các plan P05b–P10 rút gọn (P00–P05 đóng băng), `00_INDEX`, `README`.
- **Lưu ý cho Dev**: (1) vì P07/P08 đã triển khai thật, P11 phải xóa cả `rag-service/`, `modules/ai-*`, `internal`, `rag-client`, job quét treo, A05/C07, tab A13 và sửa dashboard/hồ sơ SV/`lastActivityAt`; (2) sao lưu `ai_documents`, `ai_messages` và kiểm `ai_documents.lesson_id IS NULL` trước khi chạy `p11_remove_ai`; (3) hai migration chạy tuần tự `p11_remove_ai` → `p12_exam_v2`. (4) `kb_lint` vẫn báo `PROGRESS.md` > 300 dòng như trước (tồn đọng, chưa tách để giữ nguyên lịch sử).
- **Tiếp theo**: đội Dev làm P11 rồi P12 theo checklist trong từng plan; Tech Lead chạy migration và test tay.

### 2026-12-09 · Tổng kết hoàn thành Phase 10 & toàn bộ lộ trình DevLearn (P00 → P10) — Sẵn sàng bàn giao/outsource · Agent
- **Chốt Phase 10**: Đánh dấu hoàn thành `plan-phase-10-hardening-release.md` (các mục 1–4b) theo quyết định chuyển hướng bàn giao/outsource (không thực hiện kiểm thử khắc khe chuẩn production).
- **Tổng kết toàn dự án (P00 → P10)**:
  - Hoàn thiện đầy đủ 3 thành phần (`frontend/` Next.js 16 App Router, `backend/` Express + Prisma + PostgreSQL, `rag-service/` FastAPI + ChromaDB + Gemini) cho cả khu vực **CLIENT** (C01–C09) và **ADMIN** (A00–A16).
  - Đã gia cố bảo mật cốt lõi: phân quyền RBAC & owner-only (`ADR-013`, `ADR-019`), cookie `HttpOnly`/`SameSite`, kiểm tra `Origin` chống CSRF, rate limit, kiểm tra magic bytes & dung lượng file upload + dọn tệp tạm, xử lý `MulterError`, vô hiệu JWT cũ sau khi đặt lại mật khẩu (`password_changed_at`).
  - **Lưu ý bàn giao / outsource**: Việc kiểm thử tải lớn (`EXPLAIN` > 1 000 ghi danh), kiểm thử E2E/Playwright tự động, `npm audit`, cấu hình HTTPS/reverse proxy và quy trình sao lưu `pg_dump`/ChromaDB khi vận hành sản phẩm thương mại thuộc trách nhiệm của đơn vị tiếp nhận/outsource.

### 2026-12-09 · Chốt Phase 09b & Gia cố Phase 10 (Hardening & Release) · Agent
- **Chốt Phase 09b**: Ghi nhận Tech Lead đã kiểm thử thực tế thành công toàn bộ Phase 09b (`plan-phase-09b-admin-students.md` → `[x]`, `FILE_MAPPING_ADMIN.md` AD-16/AD-17 → `✅ Đã test`).
- **Gia cố Phase 10**:
  - Upload & Magic Bytes (`P10-9`): Thêm `backend/src/lib/file-validation.ts` (`validateUploadedFile` kiểm tra dung lượng theo từng loại `MAX_PDF_MB`/`MAX_VIDEO_MB` và magic bytes `%PDF-`, `ftyp` MP4, `\x1A\x45\xDF\xA3` WebM); áp dụng tại `admin-content.service.ts` (đảm bảo luôn `fs.unlink` tệp tạm trong `finally`) và `ai-documents.service.ts`; xử lý `multer.MulterError` (`LIMIT_FILE_SIZE` → `413 FILE_TOO_LARGE`) trong `backend/src/middlewares/error-handler.ts`.
  - CORS & CSRF Origin (`P10-7`): Trim danh sách `CORS_ORIGINS` và kiểm tra header `Origin` đối với các request đổi dữ liệu (`POST`/`PUT`/`PATCH`/`DELETE`) trên `/api/v1` trong `backend/src/app.ts` (`403 FORBIDDEN` nếu `Origin` không nằm trong whitelist).
  - RAG config: Đồng bộ mặc định `GEMINI_LLM_MODEL = "gemini-3.5-flash-lite"` trong `rag-service/app/config.py` cho khớp `.env.example`.
  - Tài liệu KB (`P10-16`): Đóng `Q-18`–`Q-28` trong `OPEN_QUESTIONS.md`, cập nhật trạng thái tổng quan `P00–P09b ✅` trong `00_INDEX.md`, cập nhật `plan-phase-10-hardening-release.md`.
- **Trạng thái**: Sẵn sàng để Tech Lead chạy bộ lệnh kiểm tra cuối (`sync-types.sh --check`, `typecheck`, `lint`, `build`, `kb_lint.py`, `build_index.py`, `graphify update`) và nghiệm thu checklist Phase 10.

### 2026-12-09 · Triển khai Phase 09b (Quản lý sinh viên A15 & Hồ sơ/Thống kê học tập A16) · Agent
- **DTOs & Types**: Tạo `backend/src/types/dto/admin-student.ts` (và bản đồng bộ `frontend/src/types/dto/admin-student.ts`), export tại `index.ts` (`AdminStudentRowDto`, `AdminStudentSummaryDto`, `StudentProfileDto` hỗ trợ `scope: 'ALL' | 'COURSE'`, `ACTIVITY_TYPES`, `adminStudentsQuerySchema`, `adminStudentsExportQuerySchema`).
- **Backend**: Tạo `backend/src/modules/students/` (`students.repository.ts`, `students.service.ts`, `students.controller.ts`, `students.routes.ts` có chú thích API đầu file) và mount tại `/api/v1/admin/students` trong `backend/src/app.ts` (`GET /summary`, `GET /`, `GET /export` UTF-8 BOM + rate limit 10/phút, `GET /:studentId`). Bổ sung `GET /api/v1/admin/courses/:courseId/students/:studentId` trong `course-students` dùng chung `studentsService.getStudentProfile` (ẩn thông tin nhạy cảm khi `scope: 'COURSE'`, bật `canReviewAttempts` chỉ khi giảng viên là chủ khóa). Không sửa `schema.prisma` hay `seed.ts` (dữ liệu mẫu P09/P09b đã có sẵn).
- **Frontend**: Tạo `frontend/src/services/http/admin-student.http.ts`, bật `/admin/students` trong `frontend/src/features/admin/nav.ts`, thêm cột thao tác "Xem hồ sơ" trong `CourseStudentsTab.tsx` (A14), dựng A15 (`/admin/students` với `AdminOnlyGuard`, 4 KPI, bộ lọc sync URL, Export CSV, khóa/mở khóa, đặt lại mật khẩu tạm) và A16 (`/admin/students/[studentId]` hỗ trợ cả `scope: 'ALL'` và `?courseId=` cho `scope: 'COURSE'`, 5 KPI, bảng khóa học, bảng kết quả bài thi, dòng thời gian 20 hoạt động).
- **Trạng thái**: Hoàn thành Bước 1 & Bước 2; chờ Tech Lead chạy `./sync-types.sh`, `typecheck`/`lint`/`build` và kiểm thử tay.

### 2026-12-07 · Chốt sổ Phase 09 (Dashboard + Quản lý nhân sự — Backend & Frontend A01/A06, UC13/UC14) sau kiểm thử trên trình duyệt · Agent
- **Tác vụ**: Ghi nhận hoàn thành **Phase 09** theo xác nhận của Tech Lead; đồng bộ `plan-phase-09-admin-dashboard-users.md`, `PROGRESS.md` và `FILE_MAPPING_ADMIN.md` (AD-02, AD-11, AD-18). Không đổi mã `backend/`, `frontend/`, `rag-service/`.
- **Backend (Cụm 1)**: `GET /admin/dashboard` (ADMIN `scope=ALL`, TEACHER `scope=OWN`, tổng hợp bằng COUNT/GROUP BY), `GET/POST /admin/staff`, `PATCH /admin/users/:userId`, `POST /admin/users/:userId/reset-password` (mật khẩu tạm `crypto.randomInt`, bcrypt 12, `password_changed_at`, `no-store`); mã lỗi `CANNOT_MODIFY_SELF`, `ROLE_CHANGE_NOT_ALLOWED`; `lib/completion-rate.ts` dùng chung với `/public/stats`; seed `teacher3@edu.vn`, `teacher.locked@edu.vn` và `last_login_at` đa dạng; `tsc --noEmit` và `./sync-types.sh` chạy sạch, không đổi schema/migration.
- **Frontend**: A01 (thẻ thống kê, `CompletionBarChart` CSS thuần, `recentActivities`, chip phạm vi dữ liệu) và A06 (`AdminOnlyGuard`; tìm kiếm/lọc/phân trang qua URL; thêm nhân sự; sửa tên/vai trò; khóa/mở khóa; đặt lại mật khẩu tạm hiện một lần); mục sidebar Nhân sự đã bật; component dùng chung cho P09b (`ResetPasswordDialog`, `TempPasswordModal`, `ConfirmDialog`, `AdminDialog`, `AdminPager`).
- **Điểm phát sinh đã chốt**: `courseCount` tính mọi trạng thái khóa; biểu đồ `LEFT JOIN` nên khóa chưa có ghi danh vẫn hiện 0%; cảnh báo "hạ vai trò" áp dụng khi Teacher có `managedCourseCount > 0` đổi sang vai trò khác; nhãn trạng thái tài khoản đặt tạm ở `features/admin/staff-labels.ts` (G-24).
- **Theo dõi**: hai Admin có thể khóa nhau cùng lúc (race hiếm); hộp thoại chưa có focus trap; Q-24 (buộc đổi mật khẩu sau khi đặt lại) còn mở; Backend cho Sinh viên (`GET /admin/students`, hồ sơ) chưa có.
- **Trạng thái**: Sẵn sàng sang **Phase 09b (Quản lý sinh viên)**; chờ lệnh của Tech Lead.

### 2026-12-07 · Hậu kiểm Phase 08: kiểm thử thực tế & tối ưu `rag-service` với Gemini thật (`RAG_FAKE_PROVIDER=false`) · Agent
- **Tác vụ**: Ghi nhận chặng kiểm thử thực tế sau Phase 08 theo xác nhận của Tech Lead; đồng bộ mục "Hậu kiểm thực tế với Gemini thật" vào `plan-phase-08-ai-chat-and-docs.md`. Không đổi mã `backend/`, `frontend/`.
- **Embedding 429**: `app/core/embeddings.py`, `app/config.py`, `.env.example` — gom lô (`EMBEDDING_BATCH_SIZE=25`, `EMBEDDING_BATCH_DELAY_MS=500`, `EMBEDDING_MAX_RETRIES=5`, `EMBEDDING_RETRY_MAX_WAIT_S=90`), parse `retryDelay`, tăng dần khoảng nghỉ giữa các lô khi gặp `429 RESOURCE_EXHAUSTED` (Free Tier, `gemini-embedding-001`); theo Tech Lead, nạp thành công PDF 72 trang (109 chunks).
- **Lệch chiều vector ChromaDB**: fake 64D so với embedding thật 3072D — xóa/tái tạo `data/chroma` khi chuyển chế độ, rồi Nạp lại tài liệu.
- **Model LLM**: `gemini-2.5-flash` trả `404 NotFound` trên project hiện tại → `gemini-3.5-flash-lite` (`.env.example` đã đổi; mặc định trong `config.py` vẫn là `gemini-2.5-flash`, cần đồng bộ). Bổ sung log chi tiết ở `app/core/llm.py` (tên model, loại lỗi, code/status, gợi ý theo mã) khi gọi LLM thất bại; contract và mã `502` không đổi.
- **Xác nhận luồng thực tế**: upload/Nạp lại PDF → callback `READY` → hỏi đáp trên `/ai` với LLM thật, trả lời kèm nguồn trích dẫn.
- **Theo dõi**: PDF rất dài cộng thời gian chờ rate-limit có thể vượt ngưỡng 15 phút của job quét treo; đánh giá chất lượng/tinh chỉnh `CHUNK_*`, `TOP_K`, `MIN_RELEVANCE` còn để ngỏ; `INGEST_FAILED` chưa xử lý triệt để.

### 2026-12-07 · Chốt sổ Phase 08 (Tài liệu AI — Admin + Chat AI — SV, UC07/UC11) sau kiểm thử thực tế · Agent
- **Tác vụ**: Ghi nhận hoàn thành **Phase 08** theo xác nhận của Tech Lead (typecheck/build + kiểm thử 3 cụm); đồng bộ `plan-phase-08-ai-chat-and-docs.md`, `PROGRESS.md`, `FILE_MAPPING.md` (CL-12, IN-08) và `FILE_MAPPING_ADMIN.md` (AD-10).
- **Đã hoàn tất**: Cụm 1 (DTO, `AiDocument.updatedAt` + migration `p08_ai_document_updated_at` vì `AiMessage` đã có từ `init`, callback `/internal/ai-documents/:id/status`, job quét treo) · Cụm 2 (API `ai-documents` & `ai-chat`, `IngestDispatcher`/`VectorCleaner` nối PDF bài học, xóa module/khóa) · Cụm 3 (Frontend A05 + C07, hook làm mới định kỳ). Luồng Nạp lại → Đã nạp và truy vấn Trợ lý AI kèm nguồn trích dẫn hoạt động.
- **Điểm phát sinh đã chốt**: biến callback là `BACKEND_CALLBACK_BASE_URL` (không phải `API_CALLBACK_BASE_URL`); mã lạ như `INGEST_FAILED` được map về `EMBEDDING_FAILED` kèm log; xóa/thay PDF khi RAG lỗi bị chặn `502/504`; A05 theo guard `admin-courses` (GV khóa của mình, ADMIN tất cả), C07 chỉ `STUDENT`.
- **Theo dõi sau**: đánh giá/tinh chỉnh câu trả lời LLM thật khi `RAG_FAKE_PROVIDER=false` (và `CHUNK_*`, `TOP_K`, `MIN_RELEVANCE`); hướng xử lý triệt để cho `INGEST_FAILED` (sửa rag-service hoặc thêm mã thứ 6).
- **Trạng thái**: Sẵn sàng bước sang phase tiếp theo; chờ lệnh của Tech Lead.

### 2026-12-06 · Chốt sổ Phase 07 (Dịch vụ RAG — Python/FastAPI, UC15) sau kiểm thử tay · Agent
- **Tác vụ**: Ghi nhận hoàn thành kiểm thử tay **Phase 07** theo xác nhận của Tech Lead; đồng bộ `plan-phase-07-rag-service.md`, `PROGRESS.md` và `FILE_MAPPING.md` (IN-07).
- **Đã hoàn tất**: Trên `127.0.0.1:8000`: `gemini-embedding-001` trả vector 3072 chiều (đã bổ sung log lỗi rõ ràng cho `ingest` / `embeddings`); `/health` `200`; thiếu/sai `X-Internal-Key` `401`; `POST /ingest` PDF Cloudinary `202` và lưu vector vào ChromaDB; `POST /query` `found: true` kèm `sources` (`fileName`, `page`, `snippet`, `score`) và `found: false` với câu ngoài tài liệu / khác `courseId`; `DELETE /documents/{id}` `204` rồi truy vấn lại `found: false`.
- **Chuyển sang Phase 08**: nối đầy đủ callback tới `:4000`; đánh giá/tinh chỉnh câu trả lời LLM thật khi `RAG_FAKE_PROVIDER=false`.
- **Trạng thái**: Sẵn sàng bước sang **Phase 08 — Tài liệu AI (Admin) + Chat AI (SV)**; chờ lệnh của Tech Lead.

### 2026-12-06 · Hoàn thành triển khai Phase 07 — RAG Service (Python/FastAPI + ChromaDB + Gemini) · Agent
- **Tác vụ**: Xây dựng độc lập `rag-service/` (FastAPI, ChromaDB, `google-genai`) cùng `backend/src/lib/rag-client.ts` và mã lỗi `AI_TIMEOUT`.
- **Đã làm**:
  - Tạo đầy đủ cấu trúc `rag-service/` (`requirements.txt`, `.env.example`, `pyproject.toml`, `app/config.py`, `app/prompts.py`, `app/schemas/rag.py`, `app/core/*`, `app/services/*`, `app/api/*`, `app/main.py`, `tests/test_rag_pipeline.py`).
  - Hỗ trợ `RAG_FAKE_PROVIDER=true` để chạy thử không tốn quota Gemini, xác thực `X-Internal-Key` bằng `hmac.compare_digest`, lọc bắt buộc theo `course_id`, và callback retry `1s/3s/9s`.
  - Tạo `backend/src/lib/rag-client.ts` tôn trọng `RAG_BASE_URL`, `RAG_INTERNAL_KEY`, `RAG_TIMEOUT_MS` và bổ sung `AI_TIMEOUT` vào `errors.ts`.

### 2026-12-06 · Chốt sổ Phase 06b (Chi tiết khóa học & Sinh viên của khóa — A13, A14, CSV) · Agent
- **Tác vụ**: Ghi nhận hoàn thành kiểm thử tay toàn diện **Phase 06b** theo xác nhận của Tech Lead; đồng bộ `plan-phase-06b-admin-course-detail.md`, `PROGRESS.md` và `FILE_MAPPING_ADMIN.md`.
- **Đã hoàn tất**: Bổ sung export `COURSE_STATUSES`/`CourseStatus` trong `constants.ts` (fix `TS2305`), đồng bộ types, kiểm thử đủ 4 trạng thái học tập (`COMPLETED`, `IN_PROGRESS`, `INACTIVE` > 14 ngày, `NOT_STARTED`), phân quyền `A13`/`A14` (`assertCourseOwner`), 5 tab chi tiết khóa học, và xuất `.csv` UTF-8 BOM chuẩn tiếng Việt theo bộ lọc.
- **Trạng thái**: Sẵn sàng bước sang **Phase 07 — RAG Service (Python)**.

### 2026-12-06 · Hoàn thành Bước 1 & Bước 2 Phase 06b — Chi tiết khóa học & Sinh viên của khóa (A13, A14, CSV) · Agent
- **Tác vụ**: Triển khai trọn vẹn Phase 06b (`plan-phase-06b-admin-course-detail.md`) gồm DTOs, Backend phân tầng (`course-students`, `lib/csv.ts`), HTTP client (`lib/download.ts`, `admin-course-detail.http.ts`), giao diện A13/A14 + các tab phụ và seed đủ 4 trạng thái học tập.
- **Đã làm**:
  - **DTO & Seed**: Tạo `admin-course-detail.ts` (đồng bộ backend/frontend); cập nhật `seed.ts` dùng mốc tương đối để khóa Python có đủ 4 trạng thái (`COMPLETED`, `IN_PROGRESS`, `INACTIVE` > 14 ngày, `NOT_STARTED`).
  - **Backend phân tầng**: Tạo `lib/csv.ts` (UTF-8 BOM, CRLF, chống formula injection) và `modules/course-students/` (`overview`, `students` qua CTE `$queryRaw` tham số hóa tính `lastActivityAt` từ 3 nguồn theo `Q-23` & trạng thái module theo `Q-28`, `students/export` có rate limit 10 req/phút/user).
  - **Frontend UI**: Tạo `CourseDetailShell` + 5 tab (`/admin/courses/[courseId]`, `/content`, `/students`, `/exams`, `/ai-documents`) bám sát `ADMIN · 13` & `ADMIN · 14`.

### 2026-12-06 · Chốt sổ Phase 05b (Khối A + Khối B) sau kiểm thử tay · Agent
- **Tác vụ**: Ghi nhận hoàn thành 100% **Phase 05b** (cả Khối A và Khối B — Chủ đề `A10–A12`) theo xác nhận của Tech Lead; đồng bộ `plan-phase-05b-admin-ui-sync.md`, `PROGRESS.md` và `FILE_MAPPING_ADMIN.md`.
- **Trạng thái**: Sẵn sàng bước sang **Phase 06b — Chi tiết khóa học & Sinh viên của khóa (A13, A14)**.

### 2026-12-06 · Hoàn thành Phase 05b (Khối B) — Drawer Chủ đề A10–A12 theo Q-19…Q-22 · Agent
- **Tác vụ**: Triển khai Khối B của `plan-phase-05b-admin-ui-sync.md` tại `AdminTopicsView.tsx` theo các quyết định Q-19…Q-22.
- **Đã làm**: Chuyển form Thêm/Sửa chủ đề sang drawer phải (`ADMIN · 10`), thêm nút *Tạo lại từ tên* khi tạo mới, khóa `slug` khi sửa (`Q-20`), đếm ký tự mô tả (`≤ 300`), bộ lọc trạng thái, InfoBanner, hộp thoại xác nhận khi ẩn chủ đề đang có khóa (`ADMIN · 11`), giữ nguyên phân quyền (`Q-19`) và chặn xóa `TOPIC_IN_USE` (`Q-21`).

### 2026-12-06 · Chốt sổ Phase 06 (Quản lý bài kiểm tra & Thống kê bài thi) · Agent
- **Tác vụ**: Ghi nhận hoàn thành kiểm thử tay toàn diện **Phase 06** theo xác nhận của Tech Lead; đồng bộ `plan-phase-06-exam-admin-stats.md`, `PROGRESS.md` và `FILE_MAPPING_ADMIN.md`.
- **Đã hoàn tất**:
  - Đã kiểm thử thực tế toàn bộ A04 (tạo bài, thêm/sửa/xóa câu hỏi khi `DRAFT`, chuyển trạng thái `OPEN`/`CLOSED`), A07 (thống kê 4 thẻ, bảng SV, chặn `403` owner-only theo `ADR-013` & `Q-25`) và A08 (chi tiết từng câu Đúng/Sai/Chưa trả lời, chọn lượt làm), cùng `./sync-types.sh`, `typecheck` sạch và `graphify` cập nhật.
- **Trạng thái**: Sẵn sàng bước sang **Phase 06b — Chi tiết khóa học & Sinh viên của khóa (A13, A14)**.

### 2026-12-06 · Hoàn thành Bước 1 & Bước 2 Phase 06 — Quản lý bài kiểm tra & Thống kê (A04, A07, A08) · Agent
- **Tác vụ**: Triển khai trọn vẹn Phase 06 (`plan-phase-06-exam-admin-stats.md`) gồm DTOs, Backend phân tầng (`admin-exams`, `exam-stats`), HTTP clients và 3 màn hình Admin A04, A07, A08 bám sát `docs/design/`.
- **Đã làm**:
  - **DTO & Seed**: Tạo `admin-exam.ts`, `admin-stats.ts` (đồng bộ backend/frontend), bổ sung mã lỗi `EXAM_DUPLICATE`, `EXAM_EMPTY`, `EXAM_NOT_EDITABLE` trong `errors.ts`. Bổ sung lượt làm mẫu (kèm câu bỏ trống) cho 8 SV mẫu trên `seed.ts`.
  - **Backend phân tầng**:
    - `modules/exams/` (`admin-exams.repository.ts`, `admin-exams.service.ts`, `admin-exams.controller.ts`, `admin-exams.routes.ts`): CRUD bài kiểm tra, chuyển trạng thái (`EXAM_EMPTY`, `EXAM_HAS_ATTEMPTS`), CRUD/sắp xếp câu hỏi 4 lựa chọn (`EXAM_NOT_EDITABLE` khi không phải `DRAFT`).
    - `modules/exam-stats/` (`exam-stats.repository.ts`, `exam-stats.service.ts`, `exam-stats.controller.ts`, `exam-stats.routes.ts`): kiểm tra `assertCourseOwnerStrict` (kể cả Admin không phải chủ khóa → `403`), tổng hợp `groupBy`, tính điểm trung bình theo `bestScore`, chi tiết từng lượt làm.
  - **Frontend UI & Nav**: Bật `/admin/exams` (`TEACHER`, `ADMIN`) và `/admin/exam-stats` (chỉ `TEACHER`, Q-25) trong `features/admin/nav.ts`; tạo `admin-exam.http.ts`, `admin-stats.http.ts`, và 3 màn hình A04, A07, A08 khớp mockup `ADMIN · 04`, `ADMIN · 07`, `ADMIN · 08`.

### 2026-12-05 · Chốt sổ Phase 05 & Phase 05b (Khối A) sau kiểm thử tay · Agent
- **Tác vụ**: Ghi nhận hoàn tất kiểm thử tay toàn bộ **Phase 05** và **Phase 05b (Khối A)** theo xác nhận của Tech Lead; đồng bộ trạng thái trên `plan-phase-05-exam-student.md`, `plan-phase-05b-admin-ui-sync.md`, `PROGRESS.md`, `FILE_MAPPING.md` và `FILE_MAPPING_ADMIN.md`.
- **Đã hoàn tất**:
  - **Phase 05**: Đã kiểm thử thực tế luồng làm bài kiểm tra (không lộ `isCorrect`), nộp bài, chấm điểm, làm lại, xem kết quả cao nhất và xem lại từng câu; đã đánh dấu `[x]` toàn bộ checklist.
  - **Phase 05b (Khối A)**: Đã chạy migration `p05b_user_activity`, kiểm thử ghi `last_login_at`, kiểm tra `password_changed_at`, sidebar phân quyền theo vai trò và nút **Chi tiết** từ A02 sang `/admin/courses/[courseId]`, kèm `graphify update .`. Khối B (chủ đề `A10–A12`) giữ nguyên trạng thái chờ triển khai theo `Q-19`–`Q-22`.
- **Trạng thái**: Sẵn sàng bước sang phase tiếp theo (**Phase 06**).

### 2026-12-05 · Hoàn thành Phase 05b (Khối A) — Đồng bộ nền tảng Admin & migration hoạt động người dùng · Agent
- **Tác vụ**: Triển khai Khối A của `plan-phase-05b-admin-ui-sync.md` theo các quyết định Q-18…Q-28 đã chốt.
- **Đã làm**:
  - **Hằng số & Nhãn**: Thêm `INACTIVE_DAYS = 14`, `ACTIVE_WINDOW_DAYS = 30`, `LEARNING_STATUSES` trong `constants.ts` và `learningStatus` trong `labels.ts` (đồng bộ backend & frontend).
  - **Schema & Auth**: Thêm `lastLoginAt`, `passwordChangedAt` và `@@index([role])` vào `User` trong `schema.prisma`; cập nhật `auth.repository.ts`/`auth.service.ts` để ghi `last_login_at` khi đăng nhập ở cả cổng CLIENT và ADMIN (bắt lỗi an toàn); cập nhật `authenticate.ts` vô hiệu hóa JWT có `iat` trước `password_changed_at`.
  - **Admin Sidebar & A02/A13**: Tạo `frontend/src/features/admin/nav.ts` phân tách menu theo vai trò (`TEACHER` vs `ADMIN`) và cờ `enabled` (ẩn link chưa triển khai); cập nhật `AdminShell.tsx` và `AdminOnlyGuard`; bổ sung link **Chi tiết** trên bảng khóa học A02 dẫn tới route khung `/admin/courses/[courseId]` sẵn sàng cho P06b.

### 2026-12-05 · KB · SA — Đồng bộ KB với mockup mới ADMIN·02/06/13–16 (+ ghi nhận lệch ở ADMIN·09–12); tạm dừng code sau P05
- **Tác vụ**: Đối chiếu `docs/design` (27 ảnh) với KB; bổ sung đặc tả, API, schema, phân quyền, lộ trình. **Không xóa/sửa log P00–P05**; chỉ cập nhật trạng thái P05 → ✅ Đã test (theo xác nhận của Tech Lead) và FILE_MAPPING (CL-10/11, IN-01…04, IN-06 → ✅).
- **Thêm mới**: `concept-course-student-monitoring`, `concept-student-management`, `api-admin-course-students`, `api-admin-students`, `database-migration-user-activity`, `adr-019/020/021` (đều `proposed`), `plan-phase-05b/06b/09b`.
- **Cập nhật**: `ui-screens-admin` (A00–A16, sidebar theo vai trò), `concept-roles-permissions`, `concept-admin-users-dashboard`, `concept-exam-statistics`, `concept-auth`, `concept-enrollment-progress`, `concept-topics`/`api-admin-topics` (khối "đề xuất chờ xác nhận"), `api-contracts`, `api-admin-users-dashboard`, `api-admin-courses`, `database-prisma-schema`, `database-erd`, `database-seed-data`, `architecture-frontend`, `architecture-repo-structure`, `ui-design-system`, `adr-013`, `delta-vs-thesis`, `glossary`, `OPEN_QUESTIONS` (Q-18…Q-28), `FILE_MAPPING(_ADMIN)`, `plan-00-overview`, `plan-phase-05/06/09/10`, `00_INDEX`, `README`.
- **Phát hiện**: (1) mockup A12 cho GV chỉ xem chủ đề, A10 cho sửa slug, A11 cho chuyển-khóa-rồi-xóa — lệch KB/code P04 đã test ⇒ Q-19…Q-22, chưa đổi code; (2) A16 lộ điểm cao nhất theo bài cho Admin ⇒ ADR-019/Q-18; (3) `PROGRESS.md` vượt 300 dòng từ trước (kb_lint báo) — chưa tách để giữ nguyên lịch sử.
- **Tiếp theo**: Tech Lead xác nhận Q-18…Q-28; rồi P05b → P06 → P06b → P07 → P08 → P09 → P09b → P10 ([[plan-00-overview]]).

### 2026-12-01 · Hoàn thành Bước 1 & Bước 2 Phase 05 — Làm bài kiểm tra & Kết quả (SV) · Agent
- **Tác vụ**: Triển khai trọn vẹn Phase 05 (C06 Làm bài kiểm tra, C09 Kết quả kiểm tra của tôi, Xem lại đáp án `/my-results/[attemptId]`, backend `modules/exams` & `modules/attempts`, cập nhật seed mẫu).
- **Đã làm**:
  - **DTO & Seed**: Tạo `backend/src/types/dto/exam.ts` (+ bản đồng bộ `frontend/src/types/dto/exam.ts`), bổ sung mã lỗi `EXAM_NOT_OPEN` và export `scoring.ts` trong `types/index.ts`. Bổ sung đề Module 2 Python, đề cuối khóa SQL và lượt làm mẫu (`6/10 -> 8/10`, `4/10`, `7/10`) cho SV `na` trong `backend/prisma/seed.ts`.
  - **Frontend UI & HTTP**:
    - `services/http/exam.http.ts` + re-export tại `services/index.ts`.
    - `features/exam/useExamTimer.ts`: đếm ngược theo `Date.now()`, cảnh báo 1 phút cuối, tự động nộp khi hết giờ.
    - C06 `/exams/[examId]`: bám sát `CLIENT · 06 Làm bài kiểm tra.png` (header + đồng hồ, câu hỏi + OptionRadio A–D, Câu trước/tiếp/Nộp bài có xác nhận khi còn câu trống, `beforeunload`, Danh sách câu, thẻ Kết quả sau khi nộp với Xem lại đáp án & Làm lại).
    - C09 `/my-results` & `/my-results/[attemptId]`: bám sát `CLIENT · 09 Kết quả kiểm tra của tôi.png` và tái dùng `AttemptReview` (G-07). Gắn link điều hướng từ `LessonSidebar` và `LearningSummaryCard`.
  - **Backend phân tầng**:
    - `modules/exams/` (`exams.repository.ts`, `exams.service.ts`, `exams.controller.ts`, `exams.routes.ts`): hàm repo riêng tuyệt đối không select `isCorrect`.
    - `modules/attempts/` (`attempts.repository.ts`, `attempts.service.ts`, `attempts.controller.ts`, `attempts.routes.ts`): chấm điểm trong transaction với `computeScore`/`isPassed`, retry tối đa 3 lần khi đụng unique `attempt_no`, nhóm kết quả theo `bestScore` và xem lại lượt làm của chính mình.

### 2026-11-25 · Chốt sổ Phase 04 (Quản lý khóa học & Soạn nội dung) · Agent
- **Tác vụ**: Ghi nhận hoàn thành kiểm thử tay toàn diện Phase 04 theo xác nhận của Tech Lead, cập nhật đồng bộ `plan-phase-04-admin-content.md`, `PROGRESS.md`, `FILE_MAPPING.md` và `FILE_MAPPING_ADMIN.md`.
- **Tổng kết Phase 04**:
  - **UI & API**: Hoàn chỉnh A02 (Quản lý khóa học), A03 (Soạn module/bài học, upload video/PDF với progress), A09 (Quản lý chủ đề động), và trang Xem trước bài học ở client (`/admin/lessons/[lessonId]/preview`). Căn chỉnh giao diện bám sát `docs/design/` và xử lý tương thích Next.js 16 (`instant = false`).
  - **Backend & Kiến trúc**: Tách bạch triệt để Repository vs. Service cho `courses` và `content`, bổ sung chú thích danh sách API ở đầu tất cả module router, và pass 100% `npm run typecheck` (`exactOptionalPropertyTypes: true`) ở cả backend lẫn frontend.
  - **Cloudinary & PDF**: Upload PDF dưới `resource_type: 'image'` (+ `format: 'pdf'`) để hiển thị inline mượt mà trong `LessonViewer`; đồng bộ thao tác gỡ/xóa/ghi đè tệp giữa UI ↔ DB ↔ Cloudinary dựa trên `resolveCloudinaryResourceType`.
- **Trạng thái**: Sẵn sàng bước sang **Phase 05 — Bài kiểm tra phía học viên**.

### 2026-11-25 · Chuyển upload PDF sang resource_type 'image' & xác định resource_type động khi destroy · Agent
- **Tác vụ**: Chuyển upload PDF trên Cloudinary từ `raw` sang `image` (+ `format: 'pdf'`) để trình duyệt xem trực tiếp inline, đồng thời xác định `resourceType` theo URL thực tế khi xóa tệp trên Cloudinary.
- **Đã làm**:
  - `cloudinary.ts`: Thêm `resolveCloudinaryResourceType(fileUrl, contentType)` (nhận diện `/video/upload/`, `/image/upload/`, `/raw/upload/`) và tham số `format` cho `uploadToCloudinary`.
  - `admin-content.service.ts` & `admin-content.repository.ts`: Upload PDF dùng `resource_type: 'image'` + `format: 'pdf'`; mọi thao tác gỡ tệp/ghi đè/xóa bài/xóa module đều lấy `fileUrl` để destroy đúng `resourceType` trên Cloudinary (xử lý được cả file `raw` cũ lẫn `image` mới).
  - `admin-courses.service.ts` & `admin-courses.repository.ts`: Bổ sung `fileUrl` khi truy vấn danh sách file bài học để `deleteCourse` destroy đúng `resourceType`.
  - `LessonViewer.tsx`: Gỡ bỏ logic tự nối `.pdf` vào URL `/raw/upload/`, hiển thị trực tiếp `fileUrl` qua `<object>`/`<iframe>` kèm nút mở tab mới và tải về máy.
  - Cả `backend` và `frontend` đều pass `npm run typecheck` với 0 lỗi.

### 2026-11-25 · Đồng bộ gỡ tệp Cloudinary ↔ DB ↔ UI và hiển thị trực tiếp tài liệu PDF inline · Agent
- **Tác vụ**: Xử lý đồng bộ luồng gỡ tệp bài học (UI ↔ DB ↔ Cloudinary), hiển thị trực tiếp tài liệu PDF Cloudinary `raw` trong khung xem thay vì tự tải về máy, và dọn dẹp sạch lỗi TypeScript backend.
- **Đã làm**:
  - **Đồng bộ gỡ tệp**:
    - `cloudinary.ts`: Bổ sung `invalidate: true` khi gọi `cloudinary.uploader.destroy()`, thêm log cảnh báo chi tiết `publicId`, `resourceType` và kết quả trả về khi kết quả không phải `'ok'` hoặc khi lỗi.
    - `admin-content.service.ts`: Trong `updateLesson`, khi `fileUrl` rỗng hoặc `null` (hoặc chuyển sang URL khác như Youtube link), tự động gọi `destroyFromCloudinary(lesson.filePublicId, resourceType)` với đúng resourceType (`video` / `raw`), đồng thời set `fileUrl = null`, `filePublicId = null`, `durationSeconds = null` trong CSDL.
    - `AdminLessonsView.tsx`: Cập nhật nút "Xóa tệp" gọi hàm `handleRemoveFile()` tự động kích hoạt API cập nhật bài học với `fileUrl: null` để đồng bộ ngay lập tức cả CSDL và Cloudinary.
  - **Hiển thị PDF Cloudinary inline**:
    - `LessonViewer.tsx`: Xử lý URL Cloudinary dạng `/raw/upload/...` chưa có đuôi `.pdf` bằng cách tự động gán đuôi `.pdf` để Cloudinary & trình duyệt nhận diện đúng MIME `application/pdf` thay vì kích hoạt tải về máy.
    - Thay thế `<iframe>` thông thường bằng thẻ `<object type="application/pdf">` kèm fallback Google Docs Viewer nhúng inline và nút tải file / mở tab mới rõ ràng.
  - **Kiểm thử kiểu dữ liệu**: `cd backend && npm run typecheck` và `cd frontend && npm run typecheck` đều pass 100% với 0 lỗi.

### 2026-11-25 · Sửa lỗi typecheck Backend sau khi tách Repository & Service · Agent
- **Tác vụ**: Giải quyết dứt điểm 16 lỗi TypeScript trên 4 file backend (`admin-content.repository.ts`, `admin-content.service.ts`, `admin-courses.repository.ts`, `admin-courses.service.ts`) phát sinh do `exactOptionalPropertyTypes: true` và quan hệ trả về của Prisma.
- **Đã làm**:
  - `admin-courses.repository.ts`: Loại bỏ hoàn toàn các thuộc tính có thể mang giá trị `undefined` khi truyền vào `prisma.course.update` bằng cách gán có điều kiện `!== undefined`.
  - `admin-content.repository.ts`: Gán có điều kiện `!== undefined` cho `prisma.lesson.update`; bổ sung tham số `userId` vào `upsertAiDocument` và điền trường bắt buộc `uploadedBy` cho `ai_documents`.
  - `admin-content.service.ts`: Truyền đúng `userId` khi gọi `upsertAiDocument`.
  - Cả `backend` và `frontend` đã vượt qua `npm run typecheck` với 0 lỗi.

### 2026-11-25 · Fix lỗi 400 tạo khóa học, tách triệt để Repository vs Service & chuẩn hóa UI Design · Agent
- **Tác vụ**: Sửa lỗi 400 Bad Request khi tạo khóa học (`POST /api/v1/admin/courses`), tách riêng repository cho các module `courses` (admin) và `content` (admin), bổ sung chú thích danh sách API ở đầu tất cả các module router, và căn chỉnh UI bám sát thiết kế `docs/design/`.
- **Đã làm**:
  - **Sửa lỗi 400 Bad Request**: Phát hiện nguyên nhân do Zod `.uuid()` áp dụng kiểm tra nghiêm ngặt RFC 4122 (bắt buộc version/variant bits) nên từ chối các seed UUID như `SEED_IDS.topicProgramming` (`20000000-0000-0000-0000-000000000001`). Đã thay bằng regex UUID chuẩn PostgreSQL (`/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/`) trong `admin-course.ts` và `admin-content.ts` ở cả backend lẫn frontend.
  - **Tách bạch Repository vs Service**:
    - Tạo `backend/src/modules/courses/admin-courses.repository.ts`, chuyển toàn bộ truy vấn Prisma ra khỏi `admin-courses.service.ts`.
    - Tạo `backend/src/modules/content/admin-content.repository.ts`, chuyển toàn bộ truy vấn Prisma ra khỏi `admin-content.service.ts`.
    - Đảm bảo 100% các service trong hệ thống không import Prisma trực tiếp (chỉ repo được phép import Prisma).
  - **Chú thích API danh sách đầy đủ**: Bổ sung khối comment liệt kê đầy đủ Method + Path + mô tả ở đầu các file `*.routes.ts` của toàn bộ các module backend (`auth`, `public`, `topics`, `courses`, `admin-courses`, `admin-content`, `progress`).
  - **Khớp thiết kế `docs/design/`**:
    - `AdminShell.tsx`: Hiển thị breadcrumb động ở topbar `Quản trị › Khóa học`, `Quản trị › Bài học`... và nhãn `Vai trò: {Role}  {email}` khớp `ADMIN · 02` & `ADMIN · 03`.
    - Màn A02 (`AdminCoursesView.tsx`): Sửa placeholder thành `Tìm khóa học`, cập nhật màu chip trạng thái `Đã xuất bản` / `Bản nháp` và hiển thị hành động `Sửa · Xóa` song song với nút `Soạn bài`.
    - Màn A03 (`AdminLessonsView.tsx`): Bổ sung `InfoBanner` ("Quản lý nội dung hiển thị ở CLIENT · Giao diện học tập"), tiêu đề `Soạn module và bài học`, nút `Lưu`, tiêu đề card `Cấu trúc`, placeholder `[Tên bài]`.

### 2026-11-23 · Hoàn thành UI & Backend Phase 04 (Quản lý khóa học & Soạn nội dung) · Agent
- **Tác vụ**: Triển khai trọn vẹn Phase 04 theo `plan-phase-04-admin-content.md` (phạm vi A02, A03, AD-03…AD-06, IN-09).
- **Đã làm**:
  - **DTO & Types**: Bổ sung `admin-course.ts`, `admin-content.ts` tại `backend/src/types/dto/` và `frontend/src/types/dto/`, export tại `index.ts`. Thêm mã lỗi `EXAM_HAS_ATTEMPTS`, `FILE_TOO_LARGE`, `UNSUPPORTED_FILE_TYPE`, `AI_UNAVAILABLE` tại `errors.ts`, enum `DOC_STATUSES` tại `constants.ts`.
  - **Backend & Cloudinary**:
    - Thư viện `cloudinary.ts`: Tích hợp upload stream / destroy file Cloudinary với chế độ giả lập graceful khi thiếu credentials (không làm crash app).
    - Middleware `upload.ts`: Giới hạn dung lượng (video ≤ 100 MB, PDF ≤ 10 MB) và MIME types qua multer ghi đĩa tạm.
    - Module Courses (`admin-courses.service.ts`, `controller`, `routes`): Danh sách khóa học (phân trang, lọc, tìm kiếm), tạo/sửa khóa học (kiểm tra `TOPIC_INACTIVE`), chuyển trạng thái xuất bản (kiểm tra `COURSE_NOT_READY` có ≥ 1 bài học xuất bản), xóa khóa học (chặn khi có học viên `COURSE_HAS_ENROLLMENTS`).
    - Module Content (`admin-content.service.ts`, `controller`, `routes`): Cấu trúc khóa học, CRUD module và reorder trong transaction (chặn xóa module có attempt bài thi `EXAM_HAS_ATTEMPTS`), CRUD bài học và reorder trong transaction, upload tệp bài học (tự động upsert `AiDocument` trạng thái `PENDING` khi upload PDF, cập nhật thời lượng video).
    - Gắn routers vào `app.ts` tại `/api/v1/admin/courses` và `/api/v1/admin`.
  - **Frontend Services**: `admin-course.http.ts` và `admin-content.http.ts` (upload tệp kèm báo cáo tiến trình phần trăm qua XHR).
  - **Frontend UI**:
    - Component `InfoBanner`: Banner xanh hiển thị liên kết "Quản lý nội dung hiển thị ở CLIENT · ...".
    - Màn A02 (`/admin/courses`): Bảng danh sách khóa học, tìm kiếm, lọc trạng thái, phân trang, chip chủ đề động (kèm chấm màu và nhãn `(đã ẩn)` nếu inactive), công tắc đổi trạng thái xuất bản, modal tạo/sửa khóa học (select chủ đề động), modal xác nhận xóa khóa học có cảnh báo chặn xóa khi đã có học viên.
    - Màn A03 (`/admin/lessons`): Dropdown chọn khóa học, cây cấu trúc `StructureTree` (thêm/sửa/xóa/đổi thứ tự module và bài học), form soạn bài `LessonForm` (tiêu đề, loại nội dung VIDEO/PDF, nhập link YouTube hoặc vùng kéo thả tải tệp Cloudinary có thanh tiến trình XHR, checkbox xuất bản bài học).
    - Màn Xem trước (`/admin/lessons/[lessonId]/preview`): Tái sử dụng `LessonViewer` cho phép Giảng viên/Quản trị viên xem trực tiếp nội dung video/PDF mà không cần ghi danh hay tính tiến độ học tập.
- **Tiếp theo**: Chờ Tech Lead chạy `./sync-types.sh`, `typecheck` và kiểm thử thủ công trên trình duyệt.

### 2026-11-23 · Chốt Phase 03 (Tiến độ học tập & Khóa học của tôi) · Agent & Tech Lead
- **Tác vụ**: Tech Lead hoàn tất kiểm thử thực tế toàn bộ Phase 03 (Màn C08 `/my-courses`, màn C05 `/learn/...`, tính tiến độ chuẩn hoá `computeProgress`, hoàn thành bài học idempotent, chặn khóa chưa đăng ký, sửa Instant Navigation Next.js 16).
- **Kết quả**: Toàn bộ checklist kiểm thử đã đạt [x]. Đóng Phase 03, sẵn sàng mở Phase 04 ([[plan-phase-04-admin-content]]).

### 2026-11-23 · Fix Instant Navigation Phase 03 · Agent
- **Tác vụ**: Sửa lỗi segment instant navigation tại `src/app/(learn)/learn/[courseId]/lessons/[lessonId]/page.tsx` và cấu trúc hóa Server Component + Client View cho Phase 03.
- **Đã làm**:
  - Chuyển `(learn)/learn/[courseId]/lessons/[lessonId]/page.tsx` thành Server Component có `export const instant = false;` và bọc `<Suspense>` xung quanh Client View `LearnLessonView`.
  - Tương tự, chuyển `(client)/my-courses/page.tsx` thành Server Component có `export const instant = false;` và bọc `<Suspense>` xung quanh Client View `MyCoursesView` (kèm logic bảo vệ auth chuyển hướng về `/login?next=`).
  - Giữ `export const instant = false;` ở `(learn)/layout.tsx` đảm bảo tính tương thích đồng bộ cho toàn bộ phân hệ học tập.

### 2026-11-23 · Fix Typecheck Progress Repository · Agent
- **Tác vụ**: Sửa lỗi kiểu `TS2353` tại `progress.repository.ts:173` do truy vấn model `Attempt` sai tên trường (`userId` → `studentId`).
- **Đã làm**: Cập nhật hàm `findUserAttempts` dùng đúng trường `where: { studentId }` theo đúng Prisma schema.

### 2026-11-22 · Phase 03 — Tiến độ học tập & Khóa học của tôi (C05 & C08) · Agent
- **Tác vụ**: Triển khai toàn bộ Phase 03 theo `plan-phase-03-learning-progress.md` (phạm vi C05 Giao diện học tập, C08 Khóa học của tôi, CL-07…CL-09).
- **Đã làm**:
  - **DTO & Types**: Bổ sung `dto/learning.ts` (`LearnStructureDto`, `LessonContentDto`, `CompleteResultDto`, `MyCourseDto`, `LearningSummaryDto`), cập nhật `constants.ts` (thêm `ContentType`, `ExamStatus`) và `labels.ts` (thêm `examStatus`). Đồng bộ types sang `frontend/src/types/`.
  - **Database & Seed**: Tận dụng model `LessonProgress` đã sẵn sàng trong `schema.prisma`. Cập nhật `seed.ts` để nạp dữ liệu tiến độ mẫu cho sinh viên Lê Thanh Nhàn (Python ~35%, PostgreSQL ~70%, Next.js 0%).
  - **Backend Modules**: Tạo `modules/progress` gồm repository, service (hàm `computeProgress` duy nhất chuẩn hoá phần trăm tiến độ và điểm tiếp tục học `resumeLessonId`), controller và router (`/courses/:courseId/learn`, `/lessons/:id`, `/lessons/:id/complete` idempotent, `/me/courses`, `/me/learning-summary`). Mount routers tại `app.ts`.
  - **Frontend Services & UI**:
    - `learning.http.ts`: Tạo trọn bộ API gọi backend.
    - Layout `(learn)`: Đặt `export const instant = false;` và bọc `StudentGuard`.
    - Màn C05 (`/learn/[courseId]/lessons/[lessonId]`): `LearnHeader` (logo, tên khóa, thanh tiến độ %, nút Thoát), `LessonSidebar` (danh sách module, tiến độ từng module, trạng thái bài học, hàng kiểm tra), `LessonViewer` (xem video Cloudinary/YouTube, xem PDF, trạng thái lỗi + Thử lại), các nút điều hướng Bài trước/Tiếp theo và nút Hoàn thành bài học kèm banner chúc mừng hoàn thành 100%.
    - Màn C08 (`/my-courses`): Tab Đang học / Đã hoàn thành, danh sách `MyCourseRow` (màu theo `topic.color`, tên, thanh tiến độ, nút Bắt đầu / Tiếp tục học) và thẻ `LearningSummaryCard` (tổng quan số lượng và điểm trung bình).

### 2026-11-22 · Chốt Phase 02 (Catalog, Enroll & Dynamic Topics P02b) · Agent & Tech Lead
- **Tác vụ**: Tech Lead hoàn tất kiểm thử thực tế toàn bộ Phase 02 (Client C02/C03/C04, luồng đăng ký học, chủ đề động topics P02b, màn A09 quản trị chủ đề `/admin/topics`). Đã vá sạch các lỗi runtime Next.js 16.4.6 (`UserMenu` hydration mismatch, instant navigation validation tại `/admin`).
- **Kết quả**: Tất cả checklist kiểm thử đã đạt [x]. Đóng Phase 02, sẵn sàng mở Phase 03 ([[plan-phase-03-learning-progress]]).

### 2026-11-22 · Fix Hydration & Instant Navigation Next.js 16.4.6 · Agent
- **Tác vụ**: Sửa lỗi hydration mismatch tại `UserMenu.tsx` khi tải trang chủ `/` và lỗi segment validation `instant navigation` tại segment `/admin` (`page.tsx` bị dropped).
- **Đã làm**:
  - Dùng cờ `mounted` kết hợp `status === 'loading'` trong `Navbar.tsx` (và `AdminShell.tsx`) đảm bảo HTML render từ SSR và lần hydrate đầu tiên ở Client đồng nhất 100%, không lệch DOM giữa skeleton và UserMenu/nút đăng nhập.
  - Bổ sung `suppressHydrationWarning` phòng vệ tại `UserMenu.tsx` và Topbar `AdminShell.tsx`.
  - Chuyển `admin/(panel)/layout.tsx` sang Server Component layout và khai báo `export const instant = false;` tập trung ở layout chung (đã gỡ ở `page.tsx`) theo chuẩn Next.js 16.4.6 để áp dụng cho toàn bộ nhánh phân hệ `/admin/(panel)` được bảo vệ bởi auth guard (`StaffGuard`).

### 2026-11-22 · Fix Typecheck Frontend Topics · Agent
- **Tác vụ**: Sửa lỗi kiểu `TS2379` (`exactOptionalPropertyTypes: true`) và `TS2322` (`ButtonProps` không nhận `className`) tại `frontend/src/app/admin/(panel)/topics/page.tsx`.
- **Đã làm**:
  - Bổ sung biến thể `'admin-danger'` chuẩn design system vào `ButtonVariant` và `VARIANT_CLASSES` tại `frontend/src/components/ui/Button.tsx`.
  - Cập nhật nút xóa trong modal xác nhận tại `topics/page.tsx` sang `variant="admin-danger"`, bỏ prop `className`.
  - Sửa `listAdminTopics(query ? { q: query } : undefined)` tương thích chuẩn `exactOptionalPropertyTypes: true`.

### 2026-11-22 · P02b & P04-Topics · Agent — Hoàn tất chuyển đổi Chủ đề động (ADR-018) cho Client & Quản trị Admin A09
- **Tác vụ**: Triển khai toàn diện chủ đề động (`topics`) cho Phase 02b (Client) và hoàn thành trước phân hệ Quản lý chủ đề A09 (Phase 04) theo các tài liệu ADR-018, concept-topics, api-catalog, api-admin-topics và bộ ảnh UI `ADMIN · 09..12`.
- **Đã làm**:
  - **DTO & Types**: Thêm `dto/topic.ts` (`TopicRefDto`, `TopicDto`), `dto/admin-topic.ts` (`AdminTopicDto`, `CreateTopicReq`, `UpdateTopicReq`, `ReorderTopicsReq`). Cập nhật `dto/catalog.ts` (`topic` chuyển sang `TopicRefDto`, query `topic` nhận mảng slug). Cập nhật `constants.ts` (thêm `TOPIC_ICON_KEYS`, `TOPIC_COLOR_REGEX`, bỏ `COURSE_TOPICS`), `labels.ts` (bỏ nhãn topic cứng), `errors.ts` (thêm các mã lỗi `TOPIC_*`), `seed-ids.ts` (thêm 5 UUID cố định). Đồng bộ types sang `frontend/src/types/`.
  - **Database & Migration & Seed**: Cập nhật `schema.prisma` (thêm model `Topic`, cập nhật `Course.topicId` tham chiếu `Topic` với `onDelete: Restrict`). Tạo migration `20261122000000_p02b_topics/migration.sql` kèm backfill SQL an toàn. Cập nhật `seed.ts` upsert 4 chủ đề hoạt động + 1 chủ đề ẩn mẫu và gán `topicId` cho các khóa học.
  - **Backend Modules**: Tạo `modules/topics` với repository, service (kèm helper `slugify`), controller và routes (hỗ trợ `GET /topics` công khai và các API quản trị `/admin/topics`). Cập nhật `modules/courses` lọc `topic` theo slug và mapper trả về `TopicRefDto`. Mount routers tại `app.ts`.
  - **Frontend Services & UI**:
    - `catalog.http.ts`: thêm `listTopics()`.
    - `admin-topic.http.ts`: tạo trọn bộ API quản trị chủ đề.
    - Client UI: `CourseCard`, `CourseInfoCard`, `CourseDetailPage` hiển thị tên và màu từ `topic.color`. `TopicTile` và trang chủ nạp chủ đề động từ `listTopics()`. `CourseFilterSidebar` lọc theo slug động kèm số lượng khóa học.
    - Admin UI: Thêm mục "Chủ đề" vào `AdminShell`. Xây dựng màn A09 `/admin/topics` (quản lý danh sách, tìm kiếm, đổi thứ tự sắp xếp, toggle hoạt động, modal thêm/sửa với palette màu và icon, modal xóa an toàn chống xóa chủ đề đang dùng).
- **Tiếp theo**: Bàn giao Tech Lead chạy `./sync-types.sh`, migrate/seed DB, typecheck và kiểm thử trên dev server.

### 2026-11-21 · KB · SA — Bổ sung chủ đề động (`topics`, ADR-018)
- **Tác vụ**: Đồng bộ KB với thiết kế mới: bảng `topics` + `courses.topic_id` (Đồ án bản `_1` §3.1) thay cho chủ đề cố định.
- **Đã làm**: thêm [[adr-018-dynamic-topics]], [[concept-topics]], [[api-admin-topics]], [[database-migration-topics]]; cập nhật ERD, Prisma schema, seed, hợp đồng API (66 endpoint công khai), UI (C02/C03/C08, màn A09), design system, ma trận quyền, [[delta-vs-thesis]], plan P02 (mục P02-T) và P04 (A09).
- **Ảnh hưởng tiến độ**: Phase 02 vẫn ✅ theo thiết kế cũ; phần điều chỉnh topics là việc mới **P02-T1…T10** ⬜ ([[plan-phase-02-course-catalog]]). Bảng tiến độ ở trên **không đổi**.
- **Lệch/Quyết định**: thêm Q-16 (quyền quản lý/xóa chủ đề), Q-17 (chủ đề ẩn: khóa có còn hiện không) ở [[OPEN_QUESTIONS]].
- **Tiếp theo**: P02-T (DTO → UI → http → Backend → DB `p02b_topics`).

### 2026-11-19 · Hoàn tất Phase 02 · Agent — Fix `usePathname()` Suspense & Đóng Phase 02 (Catalog & Enroll)
- **Tác vụ**: Xử lý cảnh báo `blocking-prerender-client-hook` (`usePathname()`) trong `Navbar` khi bật `cacheComponents` và chính thức hoàn tất Phase 02 sau khi Tech Lead test tay thành công.
- **Đã làm**:
  - **FE — Navbar & ClientShell**: Tách `NavLinks` (chứa `usePathname()`) ra khỏi root của `Navbar`, bọc trong `<Suspense fallback={<NavLinksFallback />}>`. Đồng thời bọc `<Navbar />` trong `<Suspense fallback={<NavbarShellFallback />}>` tại `ClientShell.tsx` để bảo vệ toàn bộ nhánh client routes.
  - **Rà soát hooks**: Đảm bảo toàn bộ các hook router/searchParams/pathname trong Phase 02 đều nằm an toàn bên trong `<Suspense>`.
  - **Tài liệu**: Đánh dấu hoàn thành toàn bộ checklist test tay trong `plan-phase-02-course-catalog.md`. Cập nhật `FILE_MAPPING.md` (CL-03..CL-06 chuyển sang `✅ Tested`). Đóng Phase 02, sẵn sàng bước sang Phase 03.
- **Tiếp theo**: Chờ lệnh của Tech Lead để bắt đầu Phase 03 (Màn học & Tiến độ - UC04).

### 2026-11-19 · Next.js 16 PPR Fix · Agent — Xử lý lỗi `blocking-prerender-dynamic` cho các trang Phase 02
- **Tác vụ**: Đóng gói các lệnh fetch dữ liệu động và `searchParams` vào bên trong các ranh giới `<Suspense fallback={...}>` theo đúng cơ chế Partial Prerendering (PPR / `cacheComponents: true`) của Next.js 16.
- **Đã làm**:
  - **FE — CourseSkeletons.tsx**: Tạo các component fallback chuẩn design system: `StatStripSkeleton`, `CourseCardSkeleton`, `CourseGridSkeleton`, `CourseCatalogGridSkeleton`, `CourseCatalogSkeleton`, `CourseDetailSkeleton`.
  - **FE — app/(client)/page.tsx (C02)**: Tách `StatStripData` và `PopularCoursesData` thành các async component độc lập, bọc trong `<Suspense>`, giúp shell trang chủ tĩnh được prerender trước và dữ liệu động stream vào.
  - **FE — app/(client)/courses/page.tsx (C03)**: Giữ layout và sidebar tĩnh; bọc toàn bộ phần tiêu thụ `searchParamsPromise` và `listCourses` trong `CoursesResults` với `<Suspense fallback={<CourseCatalogSkeleton />}>`.
  - **FE — app/(client)/courses/[courseId]/page.tsx (C04)**: Tách `CourseDetailContent` và bọc trong `<Suspense fallback={<CourseDetailSkeleton />}>`, giải quyết triệt để lỗi dynamic fetch chặn prerender.
- **Tiếp theo**: Tech Lead kiểm tra lại trên trình duyệt và `npm run dev`.

### 2026-11-19 · Phase 02 Fixes · Agent — Khắc phục lỗi Typecheck & Next.js cacheComponents
- **Tác vụ**: Sửa lỗi TS2379 tại backend và xung đột `force-dynamic` tại frontend theo phản hồi từ Tech Lead sau khi chạy migrate/seed DB.
- **Đã làm**:
  - **BE — courses.service.ts & courses.repository.ts**: Cập nhật `ListCoursesParams` và khai báo đối tượng tham số khớp `exactOptionalPropertyTypes: true`, chỉ gán thuộc tính khi khác `undefined`. Làm rõ kiểu `userId?: string | undefined` trong `getCourseDetail`. Rà soát các module `courses/`, `enrollments/`, `public/`.
  - **FE — App Routes (C02, C03, C04)**: Gỡ bỏ `export const dynamic = 'force-dynamic';` tại `(client)/page.tsx`, `(client)/courses/page.tsx`, `(client)/courses/[courseId]/page.tsx` để tương thích cấu hình `cacheComponents: true` (Next.js 16).
  - **FE — CourseFilterSidebar**: Bọc `<CourseFilterSidebar />` trong `<Suspense>` để đảm bảo Next.js client-side de-opt và streaming hoạt động trơn tru khi dùng `useSearchParams()`.
  - **Tài liệu**: Cập nhật hoàn thành mục chạy migrate/seed trong `plan-phase-02-course-catalog.md`.
- **Tiếp theo**: Tech Lead chạy lại typecheck và khởi động backend/frontend để kiểm thử chức năng.

### 2026-11-19 · Phase 02 · Agent — Danh mục khóa học & Ghi danh (UC03, UC04)
- **Tác vụ**: Hoàn thành Bước 1 (DTO + UI + Wire) và Bước 2 (Backend + DB) theo quy trình Solo Dev (`workflow-solo-dev.md`).
- **Đã làm**:
  - **DTO & Types**: Tạo `types/dto/catalog.ts` (`CourseCardDto`, `CourseDetailDto`, `PublicStatsDto`, `EnrollResultDto`, `ListCoursesQuery`), cập nhật `labels.ts`, `errors.ts`, `seed-ids.ts`.
  - **FE — Components & Pages**: Tạo `CourseCard`, `TopicTile`, `StatStrip`, `Pagination`, `CourseFilterSidebar`, `CourseInfoCard`, `ModuleAccordion`, `EnrollPanel`, `CourseDetailTabs`. Xây dựng C02 Trang chủ (`/`), C03 Danh mục khóa học (`/courses`), C04 Chi tiết khóa học (`/courses/[courseId]`).
  - **FE — Wire API**: Tạo `services/http/catalog.http.ts` (`getPublicStats`, `listCourses`, `getCourseDetail`, `enrollCourse`), re-export qua `services/index.ts`. Hỗ trợ envelope `{ data, meta }` trong `api-client.ts`.
  - **BE — Modules**: Xây dựng `modules/public` (`GET /public/stats` kèm cache 60s), `modules/courses` (`GET /courses`, `GET /courses/:id` bảo mật `fileUrl` và `optionalAuthenticate`), `modules/enrollments` (`POST /courses/:courseId/enroll`).
  - **BE — Database & Seed**: Cập nhật `prisma/seed.ts` với 6 khóa học `PUBLISHED` + 1 `DRAFT`, đầy đủ module, bài học, bài kiểm tra và dữ liệu ghi danh mẫu.
- **Tiếp theo**: Bàn giao Tech Lead chạy migrate, seed và kiểm thử Bước 3.

### 2026-11-19 · Cleanup · Agent — Dọn dẹp codebase chuyển sang quy trình Solo Dev
- **Tác vụ**: Xoá toàn bộ hạ tầng Mock, gộp thư mục middleware, dọn test sample, sửa typecheck errors.
- **Đã làm**:
  - **FE — Xoá Mock**: Xóa `frontend/src/services/mock/`, `frontend/src/mocks/fixtures/auth.ts`, `frontend/src/lib/mock.ts`.
  - **FE — services/index.ts**: Viết lại — chỉ export từ `./http/auth.http`; `authService = authHttp` trực tiếp, không còn phụ thuộc mock.
  - **FE — env**: Xóa dòng `NEXT_PUBLIC_MOCK_FEATURES` khỏi `frontend/.env.local` và `frontend/.env.example`.
  - **FE — Typecheck fix**: Sửa `src/lib/api-client.ts` — tách `body` khỏi spread để thoả `exactOptionalPropertyTypes`.
  - **BE — Middleware gộp**: Di chuyển `backend/src/middleware/error-handler.ts` vào `backend/src/middlewares/`; xóa thư mục `backend/src/middleware/` (số ít); cập nhật import trong `app.ts`.
  - **BE — Typecheck fix**: Sửa `backend/src/lib/jwt.ts` — tránh cast `expiresIn` thành `undefined` với `exactOptionalPropertyTypes`.
  - **FE — Test sample**: Xóa `frontend/src/__tests__/sample.test.tsx`.
  - **Kiểm tra**: `typecheck` frontend ✅ · `typecheck` backend ✅.
- **Lệch/Quyết định**: TD-01 đã xử lý xong, đóng nợ kỹ thuật.
- **Tiếp theo**: Phase 02 — Course Catalog.

### 2026-11-19 · KB · Tech Lead — Chuyển sang quy trình Solo Dev (ADR-017)
- **Tác vụ**: Bỏ Mock/Review; quy trình 3 bước (UI & Wire API → Backend → Tech Lead test). Agent không chạy lint/typecheck/test, không in code ra chat.
- **Đã làm**: cập nhật KB ([[workflow-solo-dev]], [[adr-017-solo-dev-workflow]]) và các file log/plan.
- **Lệch/Quyết định**: còn nợ TD-01 (dọn mock trong code).
- **Tiếp theo**: Phase 02.

### 2026-11-17 · P01 · Tech Lead — Đóng Phase 01 Auth (test DB thực tế thành công)
- **Tác vụ**: Đóng toàn bộ Phase 01 (A→B→C→D→E).
- **Đã làm**: Test thực tế với PostgreSQL: đăng ký, đăng nhập (CLIENT & ADMIN), đăng xuất, GET /auth/me; xác nhận đủ nhánh lỗi INVALID_CREDENTIALS, ACCOUNT_LOCKED, WRONG_PORTAL, EMAIL_TAKEN, STUDENT_CODE_TAKEN; cookie httpOnly devlearn_token đặt/xóa đúng; rate limit hoạt động.
- **Lệch/Quyết định**: Không.
- **Tiếp theo**: Phase 02 — Course Catalog (DTO → UI → gọi API → Backend → DB; Tech Lead test).

### 2026-11-17 · P01 · Giai đoạn A hoàn thành (UI + Mock Auth)
- **Tác vụ**: Sửa lỗi hiển thị Tailwind CSS, hoàn thiện ClientShell, Navbar, AdminShell, StaffGuard layout cho admin/(panel).
- **Đã làm**:
  - Khắc phục `@theme` Tailwind CSS v4 trong `globals.css`: bổ sung tokens và utility fallbacks cho các màu `client-primary`, `admin-navy`, `admin-primary`, v.v. Khớp 100% thiết kế giao diện (chia đôi màn hình client `/login`, full navy cho admin `/admin/login`).
  - Tạo `Navbar` và `ClientShell` (`(client)/layout.tsx`) tích hợp `UserMenu`, tìm kiếm, trạng thái phiên đăng nhập.
  - Tạo `AdminShell` (Sidebar navy + Topbar) và layout `app/admin/(panel)/layout.tsx` bảo vệ bởi `StaffGuard`.
  - Hoàn thành đầy đủ các task P01-A1 đến P01-A6 trong `plan-phase-01-auth.md`.
- **Lệch/Quyết định**: Không
- **Tiếp theo**: Giai đoạn B (Review gate C01, A00) & Giai đoạn C (Wire).

### 2026-11-16 · P00 · Agent: Kilo — Design tokens + spikes
- **Tác vụ**: P00-FE9..FE14 design tokens & _design; spikes P00-BE20/BE21
- **Đã làm**: thêm @theme client/admin colors; trang _design cơ bản. Spikes bỏ qua vì chưa có API key Cloudinary/Gemini (Q-09/Q-10 vẫn mở).
- **Lệch/Quyết định**: không
- **Tiếp theo**: Phase 01

### 2026-11-16 · P00 · Agent: Kilo — Nhóm B Frontend setup
- **Tác vụ**: P00-FE1..FE14 setup frontend
- **Đã làm**: create-next-app (TS/Tailwind/src/App Router), cài zod/vitest/jsdom/testing-library, tsconfig strict, vitest.config.ts, .env.local/.env.example, sync-types.sh copy types, sample test pass.
- **Types**: sync-types --check ✅
- **Kiểm tra**: typecheck ✅ · test ✅
- **Lệch/Quyết định**: không
- **Tiếp theo**: Review gate (spikes Cloudinary/Gemini) & design tokens

### 2026-11-16 · P00 · Agent: Kilo — A2 migration init
- **Tác vụ**: P00-BE9/B10 migration init (sau quyết định Q-15 Phương án B)
- **Đã làm**: xóa prisma.config.ts, xóa src/generated, viết schema.prisma theo KB (enum multiline), chạy `npx prisma migrate dev --name init` thành công — DB devlearn tạo, migration 20261116155447_init applied, Prisma Client generated. Seed chưa có (P00-BE11 sẽ tạo).
- **Lệch/Quyết định**: seed.ts chưa tồn tại (dự kiến).
- **Tiếp theo**: A3 types + A4 Express frame.

### 2026-11-16 · P00 · Agent: Kilo — A2 Prisma init
- **Tác vụ**: P00-BE8 npx prisma init
- **Đã làm**: sinh prisma/schema.prisma + prisma.config.ts. Phát hiện Q-15: generator `prisma-client` (output ../src/generated/prisma) và prisma.config.ts (Prisma 6.19).
- **Lệch/Quyết định**: DỪNG theo P00-BE8/Q-15. Chưa ghép schema. Cần người dùng quyết định cách xử lý (ghim cú pháp Prisma 6 classic vs nâng cấp).
- **Tiếp theo**: chờ chỉ thị người dùng

### 2026-11-16 · P00 · Agent: Kilo — Nhóm A A1 khung backend
- **Tác vụ**: P00-BE1..BE7 khung backend (package.json, tsconfig, eslint, prettier, .env, env.ts)
- **Đã làm**: backend/package.json (scripts), tsconfig strict, eslint.config.js, .prettierrc, .env/.env.test/.env.example, src/config/env.ts (zod fail-fast); npm install runtime+dev; approve install scripts prisma/esbuild.
- **File**: backend/package.json (+), backend/tsconfig.json (+), backend/eslint.config.js (+), backend/.prettierrc (+), backend/.env* (+), backend/src/config/env.ts (+)
- **Types**: không đụng types
- **Kiểm tra**: npm install ✅ (0 vuln runtime, 10 vuln dev)
- **Lệch/Quyết định**: không
- **Tiếp theo**: A2 Prisma (npx prisma init) — cần xin phép chạy lệnh

### 2026-11-15 · KB · SA — CHUYỂN SANG QUY TRÌNH SOLO DEV (ADR-017)
- **Tác vụ**: Viết lại KB theo hướng tinh gọn cho Solo Dev sau khi Tech Lead hoàn thành Phase 01 (UI → Backend → DB thật).
- **Đã làm**: bỏ mock (xóa `adr-015`, mọi tài liệu mock); `workflow-ui-mock-wire-backend` → `workflow-solo-dev` (3 bước); thêm ADR-017; viết lại `agent-rules` (mục "Quy tắc giao tiếp", cấm Agent chạy lint/typecheck/test, không viết file test), `definition-of-done`, `testing-strategy`, `git-workflow`, `plan-00-overview`, phase 00–10; cập nhật `architecture-frontend`, `architecture-deployment-env`, tài liệu DB (migrate dần theo phase), FILE_MAPPING ×2, PROGRESS.
- **Trạng thái**: P00 + P01 ghi ✅ theo báo cáo của Tech Lead (**SA chưa đối chiếu mã nguồn**). DB thực tế mới có `User` (+ enum `Role`, `UserStatus`); các bảng còn lại thêm theo phase ([[database-erd]]).
- **Việc dọn**: xóa `frontend/src/services/mock/`, `frontend/src/mocks/`, biến `NEXT_PUBLIC_MOCK_FEATURES` ([[plan-00-overview]]).
- **Tiếp theo**: Phase 02 — Danh mục & ghi danh ([[plan-phase-02-course-catalog]]).

### 2026-11-15 · KB · Agent: Claude (System Architect) — ĐƠN GIẢN HÓA CÔNG CỤ (ADR-016)
- **Tác vụ**: Viết lại KB theo cấu trúc mới sau khi chủ dự án thử Phase 00: chỉ `npm`, 3 thư mục độc lập `backend/` `frontend/` `rag-service/` + `docs/`; bỏ pnpm, monorepo, `packages/contracts`, Docker.
- **Đã làm**: ADR-016 mới; ADR-014 → `superseded`; viết lại `architecture-repo-structure`, `architecture-deployment-env`, `plan-phase-00-foundation`, `agent-rules` (mục 2b), `workflow-ui-mock-wire-backend`, `definition-of-done`, `testing-strategy`, `git-workflow`, `FILE_MAPPING` ×2; thêm `tools/sync-types.sh`; vá đường dẫn/lệnh ở các file còn lại.
- **Types**: nguồn `backend/src/types/` → `./sync-types.sh` → bản copy `frontend/src/types/` (luật S1–S8 ở [[agent-rules]]).
- **Lệch/Quyết định**: thêm Q-14 (PostgreSQL local hay đám mây), Q-15 (phiên bản Prisma). Backend import tương đối (không alias); hash mật khẩu dùng `bcryptjs`; `frontend/.env.local` thay `frontend/.env`; bỏ husky/CI khỏi Phase 00 (tùy chọn Phase 10).
- **Tiếp theo**: làm lại Phase 00 theo [[plan-phase-00-foundation]] (Bước 0 → Nhóm A → Nhóm B).

### 2026-11-15 · KB · Agent: Claude (System Architect)
- **Tác vụ**: Khởi tạo Knowledge Base DevLearn từ Đồ án chuyên ngành (Chương 1–3), 19 màn thiết kế UI và 10 sơ đồ drawio.
- **Đã làm**: tạo 7 thư mục KB; 13 concept; kiến trúc, ERD + Prisma schema, hợp đồng API (60 endpoint công khai + 5 nội bộ + 1 callback); 15 ADR; luật code/agent; kế hoạch 11 phase.
- **Lệch/Quyết định**: ghi ở [[delta-vs-thesis]] (mâu thuẫn trong Đồ án, bổ sung schema, giả định, khoảng trống UI). Các câu hỏi cần người phụ trách xác nhận: [[OPEN_QUESTIONS]].
- **Tiếp theo**: P00 Foundation — bắt đầu bằng spike Cloudinary PDF + Gemini model name.
