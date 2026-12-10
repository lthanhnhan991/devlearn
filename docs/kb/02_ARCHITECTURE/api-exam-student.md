---
id: api-exam-student
title: API — Làm bài kiểm tra & Kết quả (phía SV)
type: api
status: stable
tags: [api, exam, attempts]
related: [adr-023-exam-v2-soft-retire-history, api-contracts, concept-exam-lifecycle, concept-exam-scoring-attempts, plan-phase-05-exam-student]
source: "UC05, UC06, UC16; UI C06, C09"
updated: 2026-12-09
---
# API — Exam (SV)

Mọi endpoint yêu cầu đã ghi danh khóa chứa bài. SV **không** thấy bài `DRAFT` (`404`).

## `GET /exams/:examId` 🎓
```json
{ "data": { "id": "e-1", "title": "Kiểm tra Module 1", "courseId": "c-1", "courseTitle": "Nhập môn Python", "moduleId": "m-1",
            "status": "OPEN", "durationMinutes": 15, "passScore": 5, "questionCount": 10,
            "myAttempts": [ { "id": "a-1", "attemptNo": 1, "score": 6, "correctCount": 6, "totalQuestions": 10, "passed": true, "submittedAt": "2026-11-10T02:00:00.000Z" } ] } }
```
`passed` tính theo `passScore` hiện tại.

## `GET /exams/:examId/questions` 🎓
Yêu cầu `status = OPEN` (ngược lại `403 EXAM_NOT_OPEN`). Chỉ trả câu **đang hoạt động**, mỗi câu **2–8** lựa chọn (`position` 0..7). **Không có `isCorrect`.**
```json
{ "data": { "examId": "e-1", "durationMinutes": 15,
  "questions": [ { "id": "q-1", "position": 0, "content": "Kết quả của 3 // 2 là gì?",
      "options": [ { "id": "o-1", "position": 0, "content": "1" }, { "id": "o-2", "position": 1, "content": "1.5" },
                   { "id": "o-3", "position": 2, "content": "2" }, { "id": "o-4", "position": 3, "content": "0" } ] } ] } }
```

**`expectedQuestionIds`**: FE lấy `expectedQuestionIds = data.questions.map(q => q.id)` ngay khi nhận response này (tập ID câu đang hoạt động lúc SV vào làm bài) và gửi lại khi nộp bài. Không thêm trường mới vào response.

## `POST /exams/:examId/attempts` 🎓
Nộp bài (cũng dùng khi hết giờ). Chỉ gửi câu đã trả lời.
```json
// Request
{ "expectedQuestionIds": ["q-1", "q-2", "q-3"],
  "answers": [ { "questionId": "q-1", "optionId": "o-1" }, { "questionId": "q-2", "optionId": "o-7" } ] }
```
```json
// 201
{ "data": { "attemptId": "a-2", "attemptNo": 2, "correctCount": 8, "totalQuestions": 10, "score": 8,
            "passScore": 5, "passed": true, "submittedAt": "2026-11-15T08:30:00.000Z" } }
```
Kiểm tra theo **đúng thứ tự** sau:
1. **Cấu trúc** ⇒ `400 VALIDATION_ERROR`: `expectedQuestionIds` **bắt buộc**, là mảng chuỗi, không trùng, tối đa 500 phần tử (được phép rỗng); `answers` là mảng (có thể rỗng), không trùng `questionId`.
2. **So khớp tập đề** ⇒ `409 EXAM_CONTENT_CHANGED`: backend đọc **một lần** (trong cùng transaction với bước chấm) tập ID câu đang hoạt động (`retired_at IS NULL`) và so sánh **bằng nhau theo tập** (bỏ qua thứ tự) với `expectedQuestionIds`. Lệch vì **thêm mới**, **sửa** (bản mới có id mới) hoặc **gỡ** câu hỏi đều bị từ chối: **không chấm, không ghi `attempts`/`answers`**.
3. **Đáp án** (chỉ chạy khi tập đã khớp): `questionId` không thuộc đề ⇒ `400`; `optionId` không thuộc đúng câu (lựa chọn vừa bị thay) ⇒ `409 EXAM_CONTENT_CHANGED`.

```json
// 409
{ "error": { "code": "EXAM_CONTENT_CHANGED", "message": "Đề kiểm tra vừa được cập nhật. Vui lòng tải lại đề.", "requestId": "…",
  "details": { "addedQuestionIds": ["q-11"], "removedQuestionIds": ["q-3"] } } }
```
`addedQuestionIds` = câu đang hoạt động mà SV chưa có (câu mới hoặc bản thay thế); `removedQuestionIds` = câu SV có nhưng nay không còn hoạt động; cả hai `[]` khi chỉ lệch `optionId`. FE **không bắt buộc** dùng `details` (có thể tự so sánh sau khi tải lại đề).

Xử lý ở FE: [[ui-screens-client]] (Ghi chú P12). Lỗi: `400`, `403 NOT_ENROLLED`, `403 EXAM_NOT_OPEN`, `409 EXAM_CONTENT_CHANGED`, `404`. Thuật toán: [[concept-exam-scoring-attempts]].

## `GET /me/exam-results` 🎓
Một dòng/bài đã làm; sắp theo `lastSubmittedAt` giảm dần.
```json
{ "data": [ { "course": { "id": "c-1", "title": "Nhập môn Python" },
              "exam": { "id": "e-1", "title": "Kiểm tra Module 1", "passScore": 5 },
              "attemptCount": 2, "bestScore": 8, "passed": true,
              "lastSubmittedAt": "2026-11-15T08:30:00.000Z", "bestAttemptId": "a-2" } ] }
```

## `GET /me/attempts/:attemptId` 🎓
Chỉ lượt của chính SV (người khác ⇒ `404`). Trả `AttemptReviewDto` ([[api-contracts]] §3).
```json
{ "data": { "attempt": { "id": "a-2", "attemptNo": 2, "score": 8, "correctCount": 8, "totalQuestions": 10, "passed": true, "submittedAt": "…" },
  "exam": { "id": "e-1", "title": "Kiểm tra Module 1", "passScore": 5, "courseTitle": "Nhập môn Python" },
  "questions": [ { "id": "q-1", "position": 0, "content": "…", "selectedOptionId": "o-1", "isCorrect": true,
      "options": [ { "id": "o-1", "position": 0, "content": "1", "isCorrect": true } ] } ] } }
```
Câu bỏ trống: `selectedOptionId: null`, `isCorrect: false`.

## Ghi chú P12
Xem lại một lượt (`GET /me/attempts/:id`) dùng tập câu **có hiệu lực tại `submitted_at`**, nên câu đã bị sửa/gỡ sau đó vẫn hiện đúng như SV đã làm; số lựa chọn mỗi câu 2–8 ([[concept-exam-scoring-attempts]]).
Cơ chế `expectedQuestionIds` ([[adr-023-exam-v2-soft-retire-history]]) bảo đảm SV không bị chấm thiếu oan khi GV **thêm** câu vào đề lúc đang làm bài.
