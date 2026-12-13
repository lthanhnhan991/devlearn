---
id: plan-phase-12-exam-v2
title: Phase 12 — Bài kiểm tra v2 (2–8 lựa chọn, sửa/gỡ giữ lịch sử, import JSON, ràng buộc module_id)
type: plan
status: living
tags: [plan, exam, question, import, migration]
related: [plan-00-overview, workflow-solo-dev, adr-023-exam-v2-soft-retire-history, concept-exam-lifecycle, concept-exam-scoring-attempts, api-admin-exams, api-exam-student, api-admin-exam-stats, database-prisma-schema-exam-ai, ui-screens-admin, ui-screens-client, plan-phase-11-remove-ai]
source: "ADR-023; Q-29, Q-30, Q-31, Q-35"
updated: 2026-12-13
---
# Phase 12 — Bài kiểm tra v2

> **Trạng thái**: ✅ **Hoàn thành & Đã test** (2026-12-13) — Bước 1 & Bước 2 đã xong; Tech Lead đã chạy migration `p12_exam_v2`, `db:seed`, `sync-types`, `typecheck` và kiểm thử tay đạt 100% chỉ tiêu. **Sau P11** (migration tuần tự). Cỡ **L**. **Phụ thuộc**: P05, P06. Migration: `p12_exam_v2`. Không đổi `answers`/`attempts` (điểm đã lưu không tính lại). Hợp đồng: [[api-admin-exams]], [[api-exam-student]]; quy tắc: [[concept-exam-lifecycle]], [[concept-exam-scoring-attempts]].

## Việc cần làm
### 1. DTO / types → `./sync-types.sh`
- [x] `constants.ts`: `QUESTION_MIN_OPTIONS=2`, `QUESTION_MAX_OPTIONS=8`, `QUESTION_CONTENT_MAX=2000`, `OPTION_CONTENT_MAX=1000`, `IMPORT_MAX_QUESTIONS=200`
- [x] `questionInputSchema` (zod `.strict()`, dùng chung POST/PUT/import) trong `dto/admin-exam.ts`; `AdminQuestionDto.isExposed`, `AdminExamDto.hasAttempts`; kiểu phản hồi `PUT` (`replacedQuestionId`), `DELETE` (`outcome`), import (`ImportQuestionsReq/Res`, `dryRun`)
- [x] `errors.ts`: **bỏ** `EXAM_NOT_EDITABLE`; **thêm** `EXAM_CONTENT_CHANGED`, `QUESTION_RETIRED`
- [x] `SubmitAttemptReq` thêm `expectedQuestionIds: string[]` (**bắt buộc**, zod: mảng chuỗi, không trùng, ≤ 500); kiểu `details` của `409 EXAM_CONTENT_CHANGED`: `{ addedQuestionIds: string[]; removedQuestionIds: string[] }` → `./sync-types.sh`
### 2. Frontend (Bước 1)
- [x] **A04** trình soạn động: **+ Thêm lựa chọn** (≤ 8), xóa lựa chọn (≥ 2), nhãn A–H, radio đáp án đúng, bộ đếm n/8; hiển thị lỗi `400` tại trường
- [x] A04: banner khi `hasAttempts`; xác nhận gỡ theo `isExposed`; sau `PUT` thay id bằng `replacedQuestionId`; mở sửa ở mọi trạng thái bài
- [x] A04: nút **Nhập JSON** (modal: chọn file/dán · **Kiểm tra** `dryRun` · Thêm vào cuối / Thay thế toàn bộ (xác nhận) · **Nhập** · **Tải mẫu JSON**)
- [x] **C06**: n lựa chọn; sau `GET /exams/:id/questions` lưu `expectedQuestionIds = questions.map(id)`; nộp bài gửi kèm. Khi nhận `409 EXAM_CONTENT_CHANGED`: tải lại đề, đặt `expectedQuestionIds` mới, **giữ đáp án** của câu còn id **và** `optionId` vẫn thuộc câu, đánh dấu các câu mới/đã thay đổi (huy hiệu trên lưới số câu) + banner "Đề vừa được cập nhật: có n câu mới hoặc đã thay đổi. Hãy làm các câu được đánh dấu rồi nộp lại.", **không reset đồng hồ**, **không tự nộp lại** (trừ khi hết giờ: tự nộp lại tối đa 2 lần, câu mới tính chưa trả lời) · **C09/A08**: nhãn `String.fromCharCode(65 + position)`
### 3. Backend (Bước 2)
- [x] Repository `admin-exams`: lọc `retired_at IS NULL`; `isExposed`; `retireQuestion`; `replaceQuestion` (transaction); truy vấn xem lại theo thời điểm nộp ([[concept-exam-scoring-attempts]])
- [x] Service: quy tắc thêm/sửa/gỡ/sắp xếp theo ADR-023; `EXAM_EMPTY` khi gỡ câu cuối của bài `OPEN`; ánh xạ `P2002` → `EXAM_DUPLICATE` **Bài `OPEN` ⇒ sửa luôn tạo bản mới (đổi id)** dù chưa phơi bày (`mustVersion = isExposed || exam.status === 'OPEN'`).
- [x] `POST …/questions/import` (`mode`, `dryRun`, tất cả-hoặc-không, tối đa 100 lỗi chi tiết); `express.json({limit:'1mb'})` riêng cho route; `INVALID_JSON` cho JSON hỏng
- [x] `attempts` (nộp bài): zod bắt buộc `expectedQuestionIds`; đọc tập câu đang hoạt động **một lần** trong transaction; so khớp **tập** với `expectedQuestionIds` ⇒ lệch ⇒ `409 EXAM_CONTENT_CHANGED` (kèm `details.addedQuestionIds/removedQuestionIds`), không ghi gì; sau khi khớp: `questionId` lạ ⇒ `400`, `optionId` không thuộc câu ⇒ `409`; chấm trên đúng tập đã đọc · `GET /exams/:id/questions` chỉ câu đang hoạt động · `GET /me/attempts/:id` & `GET /admin/exam-stats/attempts/:id` dùng tập câu theo thời điểm nộp
### 4. DB
- [x] `schema.prisma`: `Question.createdAt`, `Question.retiredAt`, `@@index([examId, retiredAt, position])`; `Option` thêm `@@unique([questionId, position])`
- [x] Kiểm tra trước (phải 0 dòng): `exams` trùng bài cuối khóa/khóa, trùng bài/module, `options` trùng `(question_id, position)` ([[database-prisma-schema-exam-ai]]) *(Tech Lead xác nhận đạt)*
- [x] Migration `p12_exam_v2` (tạo SQL thủ công trong `backend/prisma/migrations/20261213000000_p12_exam_v2/`): thêm 2 cột + `UPDATE questions SET created_at = TIMESTAMPTZ 'epoch'`; `options_pos_chk` → `0..7`; chỉ mục `questions_exam_active_idx`, `options_question_id_position_key`, `exams_one_final_per_course`, `exams_one_per_module`
- [x] ▶️ Tech Lead chạy: `cd backend && npm run prisma:migrate -- --name p12_exam_v2`; `seed.ts`: thêm 1 câu 2 lựa chọn và 1 câu 6 lựa chọn mẫu
## Checklist test tay (Tech Lead — đạt 100% chỉ tiêu, 2026-12-13)
- [x] Bài cuối khóa thứ hai trong cùng khóa ⇒ `409 EXAM_DUPLICATE` (kể cả hai request song song)
- [x] 1 hoặc 9 lựa chọn; 0 hoặc 2 đáp án đúng; hai lựa chọn trùng ⇒ `400` ở POST, PUT **và** import
- [x] SV nộp lượt 1 (6/10) → GV sửa một câu, gỡ một câu → xem lại lượt 1: đủ câu & lựa chọn cũ, vẫn 6/10; lượt 2 dùng đề mới
- [x] Câu chưa ai thi: sửa tại chỗ giữ id; gỡ ⇒ `outcome=DELETED` · câu đã thi: gỡ ⇒ `RETIRED`
- [x] SV đang làm dở, GV **thêm câu mới cuối đề**, SV nộp ⇒ `409 EXAM_CONTENT_CHANGED`, **không** có `attempts` mới; FE tải lại đề, giữ nguyên đáp án cũ, đánh dấu câu mới; SV làm câu mới rồi nộp lại ⇒ chấm đủ (`totalQuestions` gồm câu mới)
- [x] SV đang làm dở, GV **sửa** một câu (bài `OPEN`, câu chưa ai thi) ⇒ id đổi ⇒ `409`; đáp án câu đó bị bỏ, các câu khác giữ nguyên
- [x] SV đang làm dở, GV **gỡ** một câu ⇒ `409`; FE bỏ câu đó, giữ đáp án các câu còn lại
- [x] `409` xảy ra lúc **hết giờ**: FE tự nộp lại (≤ 2 lần), câu mới tính chưa trả lời, đồng hồ không đặt lại
- [x] Gửi thiếu `expectedQuestionIds` ⇒ `400`; gửi đủ nhưng `questionId` lạ ⇒ `400`; thứ tự `expectedQuestionIds` khác thứ tự đề vẫn nộp được
- [x] Bài `OPEN` gỡ câu cuối ⇒ `409 EXAM_EMPTY`
- [x] Import: JSON hỏng, rỗng, 201 câu, trường lạ, sai kiểu; `dryRun` không ghi; `replace` trên bài đã có lượt không đổi điểm cũ
- [x] A07 (điểm cao nhất, số liệu) không đổi sau sửa/gỡ; GV không phải chủ khóa vẫn `403` ở A07/A08; dữ liệu seed cũ (4 lựa chọn) vẫn đúng ở C06/C09/A08
