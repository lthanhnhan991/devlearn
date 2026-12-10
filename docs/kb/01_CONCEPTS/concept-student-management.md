---
id: concept-student-management
title: Quản lý sinh viên (A15) & Hồ sơ học tập (A16) — Admin
type: concept
status: proposed
tags: [admin, students, profile, reset-password, lock]
related: [concept-course-student-monitoring, concept-admin-users-dashboard, concept-roles-permissions, concept-auth, adr-019-tiered-student-result-visibility, adr-020-split-staff-students-reset-password, adr-021-derived-learning-activity, api-admin-students, api-admin-users-dashboard, ui-screens-admin, plan-phase-09b-admin-students, OPEN_QUESTIONS, adr-022-remove-ai-rag]
source: "UI ADMIN 15, 16 (+ 14 'Xem hồ sơ'); bổ sung KB 2026-12-05"
updated: 2026-12-09
---
# Quản lý sinh viên (A15) & Hồ sơ (A16)

Sidebar nhóm **NGƯỜI DÙNG** (chỉ ADMIN): *Sinh viên* (`/admin/students`) và *Nhân sự* (`/admin/staff`, xem [[concept-admin-users-dashboard]]). Hợp đồng API: [[api-admin-students]].

## A15 · Quản lý sinh viên — chỉ ADMIN (`ADMIN · 15`)
- Sinh viên **tự đăng ký** ở CLIENT (UC01); Admin **không tạo** sinh viên ⇒ không có nút "+ Thêm" (Q-27).
- **4 thẻ KPI** (toàn hệ thống, không phụ thuộc bộ lọc): 
  | Thẻ | Định nghĩa |
  |---|---|
  | Tổng sinh viên | số `users` role `STUDENT` (mọi trạng thái) |
  | Hoạt động 30 ngày qua | số SV có ≥ 1 **hành động học tập** trong 30 ngày: hoàn thành bài · nộp bài kiểm tra ([[adr-021-derived-learning-activity]]); **không** tính đăng nhập |
  | Chưa đăng ký khóa nào | số SV không có dòng `enrollments` |
  | Tài khoản bị khóa | số SV `status = LOCKED` |
- **Bộ lọc**: ô tìm *họ tên, MSSV hoặc email* · select *khóa học* (chỉ SV đã đăng ký khóa đó) · select *trạng thái tài khoản* (Hoạt động / Bị khóa).
- **Cột**: MSSV · Họ tên · Email · Khóa đã đăng ký (số) · Tiến độ trung bình (thanh + %, trung bình `progressPercent` mọi ghi danh; "—" nếu chưa đăng ký) · Đăng nhập gần nhất (`users.last_login_at`, "—" nếu chưa từng) · Tài khoản (chip Hoạt động / **Bị khóa**) · Thao tác **Xem hồ sơ · Khóa/Mở khóa · Đặt lại mật khẩu**. Phân trang 20.
- **Xuất danh sách (CSV)**: cùng quy ước CSV ở [[concept-course-student-monitoring]] §5; cột MSSV · Họ tên · Email · Số khóa · Tiến độ TB · Đăng nhập gần nhất · Trạng thái tài khoản · Ngày tạo; áp dụng bộ lọc đang chọn.
- Chân trang (chép đúng): "Sinh viên tự đăng ký tài khoản ở khu vực client; Quản trị viên quản lý tại đây. Chỉ Quản trị viên truy cập mục này."

## A16 · Hồ sơ & thống kê học tập (`ADMIN · 16`)
Route `/admin/students/[studentId]` (`?courseId=` tùy chọn). Breadcrumb *Quản trị › Người dùng › Sinh viên › <Họ tên>*.
- **Header**: avatar chữ cái đầu · họ tên · chip trạng thái · "MSSV … · email" · "Tạo tài khoản … · Đăng nhập gần nhất …" · nút **Đặt lại mật khẩu** · **Khóa tài khoản** (đổi thành *Mở khóa tài khoản*).
- **5 thẻ**: Khóa đã đăng ký · Khóa đã hoàn thành · Bài học đã hoàn thành · Điểm kiểm tra TB (`n/10`, trung bình điểm cao nhất mỗi bài đã nộp) · **Bài kiểm tra đã làm** (số bài có ≥ 1 lượt nộp; thay "Lượt hỏi Trợ lý AI" từ P11).
- **Khóa học đã đăng ký**: Khóa · Ngày đăng ký · Tiến độ · Bài hoàn thành `x/y` · Hoạt động gần nhất · Trạng thái (`LearningStatus` — [[concept-course-student-monitoring]] §2). Hàng khóa trùng `?courseId=` được tô nhẹ.
- **Kết quả bài kiểm tra**: Khóa · Bài kiểm tra · Số lần nộp · Điểm cao nhất · Kết quả (Đạt/Chưa đạt) · Nộp lần cuối. Chú thích (chép đúng): "Xem từng câu của một bài làm chỉ dành cho giảng viên phụ trách khóa (F3.5)." Chỉ **chủ khóa** thấy thêm link **Xem chi tiết** → A08 (`canReviewAttempts`).
- **Hoạt động học tập gần đây** (dòng thời gian, 20 mục mới nhất): *Hoàn thành bài [tên] · [khóa]* · *Nộp bài kiểm tra [tên] · n/10* · *Đăng ký khóa [tên]* · (bổ sung) *Hoàn thành khóa [tên]*. Dựng bằng UNION từ các bảng sẵn có — **không có bảng nhật ký** ([[adr-021-derived-learning-activity]]).

## Phạm vi theo vai trò (hồ sơ)
| | TEACHER (chủ khóa) | ADMIN |
|---|---|---|
| Đường vào | A14 "Xem hồ sơ" (`?courseId=` bắt buộc) | A15 hoặc A14 |
| API | `GET /admin/courses/:courseId/students/:studentId` | `GET /admin/students/:studentId` |
| Dữ liệu | **chỉ khóa đó** (ghi danh, kết quả bài của khóa, hoạt động trong khóa); `scope = COURSE` | toàn bộ; `scope = ALL` |
| Thông tin tài khoản | ẩn email, ngày tạo, đăng nhập gần nhất, trạng thái | đầy đủ |
| Hành động tài khoản | không có | Khóa/Mở khóa, Đặt lại mật khẩu |
Một DTO `StudentProfileDto` dùng chung hai API; trường không thuộc phạm vi trả `null` ([[adr-019-tiered-student-result-visibility]]).

## Khóa / Mở khóa
`PATCH /admin/users/:userId { status }` (dùng chung với Nhân sự). Có hiệu lực **ngay** ([[concept-auth]]). Khóa → `ConfirmDialog`; Mở khóa không cần xác nhận. Không có xóa người dùng (bảo toàn lịch sử).

## Đặt lại mật khẩu (dùng cho cả SV và Nhân sự)
1. Bấm **Đặt lại mật khẩu** → `ConfirmDialog` "Đặt lại mật khẩu cho <tên>? Mật khẩu cũ sẽ không dùng được nữa và mọi phiên đang đăng nhập bị đăng xuất."
2. `POST /admin/users/:userId/reset-password` → server sinh **mật khẩu tạm** ngẫu nhiên (12 ký tự chữ + số), băm bcrypt, đặt `password_changed_at = now()`.
3. Modal kết quả hiển thị mật khẩu tạm **một lần duy nhất** + nút **Sao chép** + cảnh báo "Hãy gửi cho người dùng qua kênh an toàn; đóng cửa sổ này sẽ không xem lại được". Không gửi email (hệ thống chưa có SMTP).
4. Chưa có chức năng đổi mật khẩu cho người dùng ⇒ **không** buộc đổi ở lần đăng nhập đầu (Q-24). Admin không đặt lại mật khẩu của chính mình (`409 CANNOT_MODIFY_SELF`).
5. Không ghi mật khẩu tạm vào log; phản hồi `Cache-Control: no-store`.
