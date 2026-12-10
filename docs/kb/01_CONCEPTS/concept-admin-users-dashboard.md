---
id: concept-admin-users-dashboard
title: Quản lý nhân sự & Dashboard (F5, UC13, UC14)
type: concept
status: stable
tags: [admin, users, dashboard, f5]
related: [concept-roles-permissions, concept-auth, concept-student-management, adr-020-split-staff-students-reset-password, api-admin-users-dashboard, concept-enrollment-progress, plan-phase-09-admin-dashboard-users, adr-022-remove-ai-rag]
source: "Đồ án UC13, UC14, §1.3.2; UI ADMIN 01, ADMIN 06 (Nhân sự), CLIENT 02"
updated: 2026-12-09
---
# Người dùng & Dashboard

## Quản lý người dùng (UC13) — chỉ `ADMIN` (cập nhật 2026-12-05)
Tách thành hai mục ở sidebar nhóm **NGƯỜI DÙNG** ([[adr-020-split-staff-students-reset-password]]): **Nhân sự** (A06, dưới đây) và **Sinh viên** (A15/A16 — [[concept-student-management]]).

### Nhân sự — Giảng viên & Quản trị viên (A06, `ADMIN · 06`)
- Màn `/admin/staff`, tiêu đề "Nhân sự: Giảng viên và Quản trị viên"; chỉ quản lý đội ngũ nội bộ. Chú thích UI: "Mục này chỉ quản lý đội ngũ nội bộ (Giảng viên, Quản trị viên). Sinh viên được quản lý ở mục Sinh viên. Chỉ Quản trị viên truy cập."
- Bảng: Họ tên · Email · Vai trò (select Teacher/Admin) · **Khóa phụ trách** (số khóa `teacher_id`; Admin không phụ trách ⇒ "—") · Trạng thái (Hoạt động / Khóa) · thao tác **Lưu · Khóa/Mở khóa · Đặt lại mật khẩu**. Ô tìm **họ tên hoặc email**; select lọc vai trò.
- **Thêm nhân sự** (modal G-20): `fullName`, `email`, mật khẩu tạm, `role` ∈ {TEACHER, ADMIN}. Admin **không** tạo sinh viên (sinh viên tự đăng ký).
- **Đổi vai trò** TEACHER ↔ ADMIN; **Khóa/Mở khóa**; **Đặt lại mật khẩu** (mật khẩu tạm hiện một lần — [[concept-student-management]]). Không có xóa người dùng (bảo toàn lịch sử).
- Chặn: Admin tự khóa / tự hạ vai trò / tự đặt lại mật khẩu (`409 CANNOT_MODIFY_SELF`); đổi vai trò tài khoản `STUDENT` ⇒ `409 ROLE_CHANGE_NOT_ALLOWED`. Hạ vai trò Teacher đang là chủ khóa ⇒ cho phép nhưng khóa vẫn thuộc `teacher_id` đó (chỉ chủ khóa và Admin sửa được; UI cảnh báo).
- Khóa tài khoản và đặt lại mật khẩu có hiệu lực **ngay** ([[concept-auth]]).

## Dashboard (UC14)
Phạm vi dữ liệu: **ADMIN = toàn hệ thống; TEACHER = chỉ khóa của mình** (quyết định ở [[delta-vs-thesis]] U-04).

| Thẻ | Định nghĩa |
|---|---|
| Sinh viên | số `users` role STUDENT (Teacher: số SV đã ghi danh khóa của mình) |
| Khóa học | số khóa (Teacher: khóa của mình) |
| Tỷ lệ hoàn thành | `enrollments.completed_at NOT NULL` ÷ tổng `enrollments` × 100 |
| Lượt nộp bài kiểm tra | số `attempts` (Teacher: lượt nộp của bài thuộc khóa mình) — thay "Lượt hỏi AI" từ P11 ([[adr-022-remove-ai-rag]]) |

- **Biểu đồ** "Tỷ lệ hoàn thành theo khóa học": mỗi khóa 1 cột = `completedEnrollments ÷ enrollments × 100`.
- **Hoạt động gần đây** (10 dòng): hợp nhất hai nguồn, sắp theo thời gian giảm dần — `enrollments.completed_at` ⇒ "Hoàn thành khóa [tên]" và `attempts.submitted_at` ⇒ "Nộp bài kiểm tra [tên]". **Không có bảng nhật ký riêng.**

## Số liệu công khai trang chủ (CLIENT·02)
`GET /public/stats` ⇒ `{ courseCount (PUBLISHED), studentCount, teacherCount, completionRate }`. Cache phía server 60 giây.

## Lưu ý hiệu năng
Các truy vấn tổng hợp dùng `COUNT/GROUP BY` có index (`enrollments(course_id)`, `attempts(exam_id)`); không tải toàn bộ bản ghi về Node để đếm.
