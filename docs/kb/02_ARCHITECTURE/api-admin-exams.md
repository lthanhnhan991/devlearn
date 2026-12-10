---
id: api-admin-exams
title: API — Admin: Bài kiểm tra & câu hỏi
type: api
status: living
tags: [api, admin, exam, question]
related: [adr-023-exam-v2-soft-retire-history, plan-phase-12-exam-v2, api-contracts, concept-exam-lifecycle, api-admin-exam-stats, plan-phase-06-exam-admin-stats, api-exam-student]
source: "UC10; UI A04"
updated: 2026-12-09
---
# API — Admin / Exams

Quyền: owner (👤) / ADMIN (🌐) của khóa.

## DTO
```ts
interface AdminExamRowDto { id: string; title: string; moduleId: string | null; moduleTitle: string | null;
  status: 'DRAFT'|'OPEN'|'CLOSED'; durationMinutes: number; passScore: number; questionCount: number; attemptCount: number }
interface AdminOptionDto { id: string; position: number; content: string; isCorrect: boolean }
interface AdminQuestionDto { id: string; position: number; content: string; options: AdminOptionDto[]; isExposed: boolean }   // 2–8 option; position 0..7; chỉ câu đang hoạt động
interface AdminExamDto extends AdminExamRowDto { courseId: string; courseTitle: string; hasAttempts: boolean; questions: AdminQuestionDto[] }
interface QuestionInput { content: string; options: { content: string; isCorrect: boolean }[] }   // zod .strict(); dùng chung POST/PUT/import
```

## Bài kiểm tra
### `GET /admin/courses/:courseId/exams` ⇒ `200 { data: AdminExamRowDto[] }`
Thứ tự: theo vị trí module, bài cuối khóa ở cuối.

### `POST /admin/courses/:courseId/exams`
```json
{ "title": "Kiểm tra Module 1", "moduleId": "m-1", "durationMinutes": 15, "passScore": 5 }
```
`moduleId: null` ⇒ cuối khóa. `201 AdminExamDto` (`DRAFT`, 0 câu). Lỗi `409 EXAM_DUPLICATE` (module/khóa đã có bài — ép bằng chỉ mục unique từng phần, lỗi `P2002` được ánh xạ sang mã này), `400` (module không thuộc khóa).

### `GET /admin/exams/:examId` ⇒ `200 AdminExamDto` (có `isCorrect`)
### `PATCH /admin/exams/:examId`
Tập con `{ title, durationMinutes, passScore }` ⇒ `200`. (Cho phép khi `OPEN`.)
### `PATCH /admin/exams/:examId/status`
```json
{ "status": "OPEN" }
```
`200 AdminExamDto`. Chuyển trạng thái theo [[concept-exam-lifecycle]]: `409 EXAM_EMPTY` (tính trên câu đang hoạt động), `409 EXAM_HAS_ATTEMPTS`.
### `DELETE /admin/exams/:examId` ⇒ `204`; `409 EXAM_HAS_ATTEMPTS`

## Câu hỏi (mọi trạng thái bài; giữ lịch sử theo [[adr-023-exam-v2-soft-retire-history]])
Hằng số: `QUESTION_MIN_OPTIONS=2`, `QUESTION_MAX_OPTIONS=8`, `QUESTION_CONTENT_MAX=2000`, `OPTION_CONTENT_MAX=1000`, `IMPORT_MAX_QUESTIONS=200`.
### `POST /admin/exams/:examId/questions`
```json
{ "content": "Kết quả của 3 // 2 là gì?",
  "options": [ { "content": "1", "isCorrect": true }, { "content": "1.5", "isCorrect": false },
               { "content": "2", "isCorrect": false } ] }
```
Validate (`questionInputSchema`): `content` 1–2000; `options` **2–8** phần tử (thứ tự = A..H), mỗi `content` 1–1000 sau `trim`, không trùng nhau (không phân biệt hoa thường), **đúng 1** `isCorrect: true`. `201 AdminQuestionDto` (đặt cuối).
### `PUT /admin/questions/:questionId` — cùng body, thay thế toàn bộ
`200 { data: AdminQuestionDto & { replacedQuestionId: string | null } }`. Sửa **tại chỗ** (`replacedQuestionId = null`, giữ id) chỉ khi câu **chưa phơi bày** **và** bài **không `OPEN`**. Câu đã phơi bày **hoặc** bài đang `OPEN`: tạo **bản mới** (id mới), bản cũ gỡ mềm — FE **phải** dùng id mới. (Bài `OPEN` luôn đổi id để SV đang làm dở nhận `409 EXAM_CONTENT_CHANGED` khi nộp — [[api-exam-student]].) Câu đã gỡ ⇒ `409 QUESTION_RETIRED`.
### `DELETE /admin/questions/:questionId`
`200 { data: { outcome: 'DELETED' | 'RETIRED' } }` (`DELETED` = chưa phơi bày, xóa cứng; `RETIRED` = gỡ mềm). Gỡ câu cuối của bài `OPEN` ⇒ `409 EXAM_EMPTY`. FE hỏi xác nhận.
### `PUT /admin/exams/:examId/questions/order` — `{ "orderedIds": [...] }` ⇒ `200`
`orderedIds` phải đúng tập câu **đang hoạt động**; thiếu/dư ⇒ `400`.

### `POST /admin/exams/:examId/questions/import?mode=append|replace&dryRun=true|false`
Quyền: chủ khóa/Admin. Mặc định `mode=append`, `dryRun=false`. Route gắn `express.json({ limit: '1mb' })` riêng. Payload dùng đúng hình dạng `QuestionInput`, bọc trong `questions`:
```json
{ "questions": [ { "content": "…", "options": [ { "content": "1", "isCorrect": true }, { "content": "1.5", "isCorrect": false } ] } ] }
```
Tất cả-hoặc-không (một transaction). Trả **toàn bộ** lỗi (tối đa 100, kèm `truncated: true` nếu cắt):
| `code` | Khi nào |
|---|---|
| `INVALID_JSON` | Không phải JSON hợp lệ (`400`, bắt lỗi parser) |
| `EMPTY_LIST` / `TOO_MANY_QUESTIONS` | `questions` thiếu/rỗng · > 200 câu |
| `WRONG_TYPE` / `UNKNOWN_FIELD` | Sai kiểu (vd. `isCorrect: "true"`) · có trường lạ (bắt lỗi gõ như `iscorrect`) |
| `REQUIRED` / `EMPTY_CONTENT` / `TOO_LONG` | Thiếu · rỗng sau `trim` · câu > 2000, lựa chọn > 1000 ký tự |
| `TOO_FEW_OPTIONS` / `TOO_MANY_OPTIONS` | < 2 · > 8 lựa chọn |
| `NO_CORRECT_OPTION` / `MULTIPLE_CORRECT_OPTIONS` | Không có · hơn 1 đáp án đúng |
| `DUPLICATE_OPTION` / `DUPLICATE_QUESTION` | Hai lựa chọn trùng trong một câu · hai câu trùng nội dung chuẩn hóa trong file |
Cảnh báo (không chặn, chỉ `append`): `DUPLICATE_OF_EXISTING`.
- `append`: thêm cuối, `position` nối tiếp. `replace`: xử lý toàn bộ câu đang hoạt động theo quy tắc phơi bày (xóa cứng/gỡ mềm) rồi chèn từ `position = 0`; kết quả 0 câu ⇒ `EXAM_EMPTY`. UI bắt buộc xác nhận `replace`.
- `dryRun=true`: kiểm tra toàn bộ, **không ghi**.
```json
// 201 (dryRun=false)
{ "data": { "mode": "append", "created": 12, "retired": 0, "deleted": 0, "questions": [ /* AdminQuestionDto */ ] } }
// 200 (dryRun=true)
{ "data": { "valid": true, "questionCount": 12, "wouldRetire": 0, "wouldDelete": 0, "warnings": [] } }
// 400 — envelope lỗi hiện có; details[].code là phần mở rộng
{ "error": { "code": "VALIDATION_ERROR", "message": "File có 3 lỗi.", "requestId": "…",
  "details": [ { "path": "questions[3].options", "code": "TOO_FEW_OPTIONS", "message": "Câu 4: cần 2–8 lựa chọn (hiện có 1)." } ] } }
```
## Mã lỗi (thay đổi so với P06)
Bỏ `EXAM_NOT_EDITABLE`. Thêm `409 EXAM_CONTENT_CHANGED` (phía SV, xem [[api-exam-student]]), `409 QUESTION_RETIRED`. Giữ `EXAM_EMPTY`, `EXAM_HAS_ATTEMPTS`, `EXAM_DUPLICATE`.
