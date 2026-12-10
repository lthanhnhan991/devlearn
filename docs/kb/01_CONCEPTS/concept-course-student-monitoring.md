---
id: concept-course-student-monitoring
title: Theo dõi sinh viên theo khóa — Chi tiết khóa (A13), SV đã đăng ký (A14) & định nghĩa chỉ số học tập
type: concept
status: proposed
tags: [admin, course, students, progress, activity, csv]
related: [concept-enrollment-progress, concept-roles-permissions, concept-exam-statistics, concept-student-management, adr-013-exam-stats-owner-only, adr-019-tiered-student-result-visibility, adr-021-derived-learning-activity, api-admin-course-students, api-admin-courses, ui-screens-admin, plan-phase-06b-admin-course-detail, OPEN_QUESTIONS, adr-022-remove-ai-rag]
source: "UI ADMIN 02 (nút Chi tiết), 13, 14; Đồ án UC08, UC12; bổ sung KB 2026-12-05"
updated: 2026-12-09
---
# Theo dõi sinh viên theo khóa (A13 · A14)

Từ **A02** bấm **Chi tiết** → trang chi tiết khóa `/admin/courses/[courseId]` gồm header + **4 tab**: *Tổng quan* (A13) · *Nội dung* · *Sinh viên ([n])* (A14) · *Bài kiểm tra* (tab *Tài liệu AI* đã bỏ ở P11). Hợp đồng API: [[api-admin-course-students]].

## 1. Quyền
- **TEACHER 👤** chỉ vào khóa mình phụ trách; **ADMIN 🌐** vào mọi khóa. Dùng `assertCourseOwner` (**cho phép Admin**) — *khác* thống kê bài kiểm tra A07/A08 vốn dùng `assertCourseOwnerStrict` ([[adr-013-exam-stats-owner-only]]).
- Điểm trên A13/A14 là **tóm tắt theo sinh viên** (tầng 1 — [[adr-019-tiered-student-result-visibility]]). Xem **từng câu** vẫn chỉ chủ khóa (A08).
- Không phải chủ ⇒ `403 FORBIDDEN` ⇒ `ErrorState` "Bạn không phụ trách khóa học này".

## 2. Định nghĩa chỉ số (dùng chung A13–A16, Dashboard)
| Chỉ số | Định nghĩa |
|---|---|
| `totalLessonCount` | số bài `is_published = true` của khóa |
| `completedLessonCount` | số `lesson_progress` của SV trên các bài đó |
| `progressPercent` | `round(completed ÷ total × 100)`; khóa 0 bài xuất bản ⇒ `0` ([[concept-enrollment-progress]]) |
| `lastActivityAt` (theo khóa) | `MAX` của: `lesson_progress.completed_at` (bài thuộc khóa), `attempts.submitted_at` (bài kiểm tra thuộc khóa) — **2 nguồn** ([[adr-021-derived-learning-activity]], [[adr-022-remove-ai-rag]]). **Không** tính ngày đăng ký, đăng nhập hay xem bài chưa hoàn thành. `null` ⇒ UI "—" |
| `averageExamScore` (SV × khóa) | trung bình **điểm cao nhất** của từng bài kiểm tra của khóa mà SV đã nộp ≥ 1 lượt; `null` nếu chưa nộp ([[concept-exam-scoring-attempts]]) |
| Hằng số | `INACTIVE_DAYS = 14` (trạng thái), `ACTIVE_WINDOW_DAYS = 30` (KPI A15) — ở `backend/src/types/constants.ts` ([[adr-021-derived-learning-activity]]) |

### Trạng thái học tập của một ghi danh (`LearningStatus`)
Xét theo thứ tự, gặp điều kiện đầu tiên thì dừng:
| # | Mã | Nhãn | Điều kiện |
|---|---|---|---|
| 1 | `COMPLETED` | Hoàn thành | `enrollments.completed_at IS NOT NULL` |
| 2 | `NOT_STARTED` | Chưa bắt đầu | `lastActivityAt IS NULL` |
| 3 | `INACTIVE` | Không hoạt động | `now − lastActivityAt > 14 ngày` |
| 4 | `IN_PROGRESS` | Đang học | còn lại |
Khớp ghi chú UI: "Không hoạt động = không có hoạt động trong 14 ngày". SV đã hoàn thành không bao giờ là `INACTIVE`.

## 3. A13 · Tổng quan (`ADMIN · 13`)
- **Header**: tên khóa + chip trạng thái; badge chủ đề & cấp độ; "GV: <tên> · <n> giờ · tạo <ngày>" (`n = totalDurationMinutes ÷ 60`, 1 chữ số thập phân). Nút: **Xem ở client** (→ `/courses/:id`, vô hiệu khi `DRAFT`) · **Soạn bài học** (→ `/admin/lessons?courseId=`) · **Sửa thông tin** (mở `CourseFormModal`, G-02) · **Gỡ xuất bản / Xuất bản** (nút viền đỏ khi đang xuất bản; `ConfirmDialog`; dùng `PATCH /admin/courses/:id/status`, lỗi `COURSE_NOT_READY` hiện inline).
- **4 thẻ**: *Sinh viên đã đăng ký* = số `enrollments` · *Tiến độ trung bình* = trung bình `progressPercent` mọi ghi danh (làm tròn nguyên; `0` nếu chưa ai) · *Đã hoàn thành khóa* = số `completed_at NOT NULL` · *Điểm kiểm tra trung bình* = trung bình điểm cao nhất của **mọi cặp (SV, bài kiểm tra)** trong khóa (`null` ⇒ "—"; nhất quán U-08).
- **Thông tin khóa học**: Mô tả · Chủ đề · Cấp độ · Thời lượng · Giảng viên · Ngày tạo · Trạng thái.
- **Phân bố tiến độ** (4 thanh, giá trị = số SV; độ dài thanh = số SV ÷ `enrolledCount`): *Chưa bắt đầu* (`progress = 0`) · *1–49%* · *50–99%* · *100%*. Xếp theo `progressPercent`, **không** theo `LearningStatus`.
- **Cấu trúc nội dung**: bảng Module · Bài học · Bài kiểm tra · Trạng thái (+ hàng "Kiểm tra cuối khóa" nếu có) và nút **Soạn bài học**. Bảng `modules` **không có** cột trạng thái ⇒ trạng thái module **suy ra**: `PUBLISHED` nếu có ≥ 1 bài đã xuất bản, ngược lại `DRAFT` (Q-28).
- Tab *Nội dung* · *Bài kiểm tra* chưa có mockup ⇒ xem G-18…G-20 ở [[delta-vs-thesis]]: dạng xem gọn tái dùng API sẵn có + nút sang A03/A04.

## 4. A14 · Sinh viên đã đăng ký (`ADMIN · 14`)
- Thanh công cụ: ô tìm **MSSV hoặc họ tên** · select trạng thái (Tất cả / Hoàn thành / Đang học / Không hoạt động / Chưa bắt đầu) · nút **Xuất bảng điểm (CSV)**.
- Cột: MSSV · Họ tên · Ngày đăng ký · Tiến độ (thanh + %) · Bài hoàn thành `x/y` · Điểm kiểm tra TB `n/10` (hoặc "—") · Hoạt động gần nhất (hoặc "—") · Trạng thái (chip) · **Xem hồ sơ**. Chân bảng: "Hiển thị 1–20 / [n] sinh viên" + `Pagination` (20 dòng/trang).
- Nhãn tab "Sinh viên ([n])" dùng `enrollmentCount` của khóa.
- **Xem hồ sơ** → `/admin/students/[studentId]?courseId=<id>` ([[concept-student-management]]): TEACHER thấy hồ sơ **phạm vi khóa này**; ADMIN thấy hồ sơ đầy đủ. Ẩn nút cho tới khi P09b xong.
- Chân trang (chép đúng): "Giảng viên chỉ thấy sinh viên của khóa mình phụ trách. "Xem hồ sơ" mở phần học tập của sinh viên trong khóa này. Không hoạt động = không có hoạt động trong 14 ngày."

## 5. Xuất bảng điểm CSV (quy ước)
- Mã hóa UTF-8 **có BOM** (Excel đọc đúng tiếng Việt), dấu phẩy, CRLF; tên file `bang-diem_<slug-khóa>_<YYYYMMDD>.csv`.
- Cột: MSSV · Họ tên · Ngày đăng ký · Tiến độ (%) · Bài hoàn thành · Tổng số bài · Điểm TB · Hoạt động gần nhất · Trạng thái · **một cột cho mỗi bài kiểm tra** `OPEN/CLOSED` (điểm cao nhất, trống nếu chưa nộp). Không có email (tối thiểu hóa dữ liệu).
- Xuất **mọi dòng** (bỏ phân trang) nhưng **áp dụng `q` và `status` đang chọn**. Ô bắt đầu bằng `= + - @` được thêm `'` phía trước (chống formula injection).
- Ngày giờ trong CSV: ISO-8601 UTC (UI hiển thị theo múi giờ trình duyệt).

## 6. Truy vấn (gợi ý — repository, `$queryRaw` tham số hóa)
Một truy vấn gom theo `(enrollment)` bằng CTE: `lesson_done` (join `lesson_progress → lessons(is_published) → modules`), `exam_best` (`MAX(score)` theo `exam_id, student_id` rồi `AVG`), `last_act` (UNION ALL 2 nguồn → `MAX`). Trạng thái tính bằng `CASE` theo bảng §2 để lọc/phân trang trong SQL. Chỉ mục sẵn có đủ: `enrollments(course_id)`, `attempts(exam_id)`, `(student_id)`, `lessons(module_id, position)`.
