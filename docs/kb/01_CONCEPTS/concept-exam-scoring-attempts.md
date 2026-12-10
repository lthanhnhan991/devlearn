---
id: concept-exam-scoring-attempts
title: Chấm điểm tự động & Lượt làm bài (Attempts)
type: concept
status: stable
tags: [exam, scoring, attempts, uc16]
related: [adr-023-exam-v2-soft-retire-history, concept-exam-lifecycle, concept-exam-statistics, adr-011-exam-retake-best-score, api-exam-student, database-prisma-schema-exam-ai]
source: "Đồ án §2.3.1.4, UC05/UC06/UC16, §2.2.5.3"
updated: 2026-12-09
---
# Chấm điểm & Lượt làm

## Công thức (UC16)
```
score      = round( correctCount / totalQuestions × 10 , 2 )   // thang 10
passed     = score >= exam.passScore
```
- `totalQuestions` = số câu **đang hoạt động** (`retired_at IS NULL`) **tại thời điểm nộp**; được lưu vào `attempts` và **không tính lại** khi đề đổi sau đó ([[adr-023-exam-v2-soft-retire-history]]).
- Câu **không trả lời** tính sai. Không tạo bản ghi `answers` cho câu bỏ trống → màn chi tiết GV hiện **"Chưa trả lời"**.
- Làm tròn dùng `Decimal`/`Math.round(x*100)/100`; lưu `numeric(4,2)`.

## Lượt làm (Attempt)
- Mỗi lần **Nộp bài** tạo **1 `attempts`** + các `answers`. `attempt_no` tăng dần theo `(exam_id, student_id)` (1, 2, 3…).
- **Cho phép làm lại không giới hạn** (UC05: "Làm lại: tạo lần làm mới, điểm cao nhất được ghi nhận") — [[adr-011-exam-retake-best-score]].
  - Câu "mỗi sinh viên chỉ nộp một lần" trong bảng quy trình Đồ án được hiểu là **mỗi lượt chỉ nộp một lần** (nộp xong lượt đó là khóa lượt). Xem [[delta-vs-thesis]] C-01.
- **Điểm ghi nhận của SV = điểm cao nhất** trong các lượt (`bestScore`). `Đạt` nếu `bestScore >= passScore`.

## Nộp bài — thuật toán (transaction)
```
1. assertEnrolled(student, exam.courseId); assert exam.status == OPEN
2. validate cấu trúc payload: expectedQuestionIds bắt buộc (mảng chuỗi, không trùng, ≤ 500);
   answers không trùng questionId                                           ⇒ sai: 400
3. load các câu đang hoạt động (retired_at IS NULL) + options (kèm isCorrect) — MỘT lần, trong transaction
4. so khớp tập: set(activeIds) == set(expectedQuestionIds)  (bỏ qua thứ tự)
   lệch (thêm / sửa / gỡ câu) ⇒ 409 EXAM_CONTENT_CHANGED — KHÔNG chấm, KHÔNG ghi attempts/answers
5. validate answers (chỉ khi tập đã khớp): questionId ∈ activeIds (lạ ⇒ 400);
   optionId thuộc đúng question (không thuộc ⇒ 409 EXAM_CONTENT_CHANGED)
6. correctCount = số câu có option đã chọn isCorrect;  totalQuestions = activeIds.size
7. attemptNo = (max(attempt_no) của (exam,student) ?? 0) + 1      // trong TX
8. INSERT attempts(...); INSERT answers(...) (chỉ câu đã trả lời)
9. return AttemptResult
```
Đua dữ liệu (2 request song song): ràng buộc `UNIQUE(exam_id, student_id, attempt_no)` làm 1 request fail → service **thử lại tối đa 3 lần** với `attemptNo` mới.
Bước 3–4 và 6–8 dùng **cùng một lần đọc** tập câu để so khớp và chấm, nên điểm luôn khớp với tập `expectedQuestionIds` mà SV đã thấy. Thay đổi của GV commit sau lần đọc này chỉ ảnh hưởng lượt nộp sau.

## Xem lại đáp án (UC06)
- SV: `GET /me/attempts/:attemptId` — chỉ lượt của chính mình; trả đủ `isCorrect` cho từng lựa chọn (2–8) + `selectedOptionId`.
- **Tập câu của một lượt** = câu có hiệu lực tại `submitted_at` (hoặc có trong `answers` của lượt, phòng lệch đồng hồ):
```sql
SELECT q.* FROM questions q JOIN attempts a ON a.exam_id = q.exam_id
WHERE a.id = $attemptId
  AND ( (q.created_at <= a.submitted_at AND (q.retired_at IS NULL OR q.retired_at > a.submitted_at))
        OR q.id IN (SELECT question_id FROM answers WHERE attempt_id = a.id) )
ORDER BY q.position, q.created_at;
```
  Nhờ câu đã phơi bày là bất biến, lượt cũ luôn hiển thị đúng câu/lựa chọn/đáp án SV đã thấy; câu bỏ trống vẫn hiện "Chưa trả lời".
- GV (owner): `GET /admin/exam-stats/attempts/:attemptId` — cùng cấu trúc [[api-admin-exam-stats]].
- Hiển thị: nhãn lựa chọn `A…H` theo `position`; đáp án đúng nền xanh (DCFCE7), lựa chọn sai của SV nền đỏ nhạt (FEE2E2), nhãn **Đúng / Sai / Chưa trả lời** — xem [[ui-screens-admin]] ADMIN·08.

## Màn "Kết quả kiểm tra của tôi"
Một dòng **mỗi bài kiểm tra** (không phải mỗi lượt): Khóa học · Bài kiểm tra · Lần làm (= số lượt) · Điểm (cao nhất) · Kết quả (Đạt/Chưa đạt theo điểm cao nhất) · Nộp lúc (lượt gần nhất) · **Xem lại** (→ lượt có điểm cao nhất). Xem [[api-exam-student]].

## Công thức dùng chung (đặt ở `backend/src/types/scoring.ts`)
```ts
export const computeScore = (correct: number, total: number): number =>
  total === 0 ? 0 : Math.round((correct / total) * 1000) / 100;
export const isPassed = (score: number, passScore: number): boolean => score >= passScore;
```
Backend là nơi **tính điểm thật**; hàm `computeScore/isPassed` nằm ở `backend/src/types/scoring.ts` (frontend có bản copy nếu cần hiển thị) — chỉ có **một** công thức.
