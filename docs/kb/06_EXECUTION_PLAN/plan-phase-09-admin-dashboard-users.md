---
id: plan-phase-09-admin-dashboard-users
title: Phase 09 — Dashboard & Quản lý nhân sự (UC13, UC14)
type: plan
status: living
tags: [plan, admin, dashboard, users]
related: [plan-00-overview, workflow-solo-dev, plan-phase-05b-admin-ui-sync, plan-phase-09b-admin-students, concept-admin-users-dashboard, concept-student-management, api-admin-users-dashboard, adr-020-split-staff-students-reset-password, concept-roles-permissions, ui-screens-admin]
source: "UC13, UC14; UI A01, A06 (Nhân sự); cập nhật KB 2026-12-05"
updated: 2026-12-05
---
# Phase 09 — Dashboard & Nhân sự

> **Cập nhật 2026-12-05**: A06 đổi thành **"Nhân sự: Giảng viên và Quản trị viên"**; phần quản lý **sinh viên** (A15, A16) tách sang [[plan-phase-09b-admin-students]]. Nội dung cũ "Người dùng" (`/admin/users`, thêm cả sinh viên) được thay như dưới; các việc `P09-1…P09-8` giữ mã cũ, sửa nội dung; thêm `P09-9…`. Chưa có việc nào của P09 được làm.

**Phạm vi**: A01 Dashboard, **A06 Nhân sự**, đặt lại mật khẩu (dùng chung cho P09b), nhóm sidebar **NGƯỜI DÙNG**; rà `public/stats`. **Phụ thuộc**: P05b, P06, P08 (có dữ liệu để thống kê). **FILE_MAPPING**: AD-02, AD-11, AD-18. **Cỡ**: S→M. Không thêm model DB (cột `last_login_at`, `password_changed_at` đã có từ P05b).

## Việc cần làm
### DTO
- [ ] P09-1 `backend/src/types/dto/dashboard.ts`, `admin-user.ts`: `DashboardDto`, `AdminUserDto` (+ `lastLoginAt`), `AdminStaffRowDto`, `CreateStaffReq`, `UpdateUserReq`, `ResetPasswordResultDto` ([[api-admin-users-dashboard]]) → `./sync-types.sh`
### UI
- [ ] P09-2 A01: 4 `StatCard`, `BarChart` (CSS/SVG thuần — không thêm thư viện), `ActivityTable`
- [ ] P09-3 A06 `/admin/staff`: `StaffTable` (ô tìm **họ tên hoặc email**, select vai trò Tất cả/Teacher/Admin, cột Họ tên · Email · Vai trò (select) · **Khóa phụ trách** · Trạng thái (Hoạt động/Khóa) · **Lưu · Khóa/Mở khóa · Đặt lại mật khẩu**), nút **+ Thêm nhân sự**, `StaffFormModal` (G-20: Họ tên, Email, Mật khẩu tạm, Vai trò Teacher/Admin — **không** có MSSV), phân trang; cảnh báo khi hạ vai trò Teacher có `managedCourseCount > 0`; `AdminOnlyGuard`
- [ ] P09-4 `ResetPasswordDialog` (xác nhận) + `TempPasswordModal` (hiện mật khẩu tạm **một lần**, nút Sao chép, cảnh báo) — dùng lại ở P09b
- [ ] P09-5 Bật nhóm sidebar **NGƯỜI DÙNG › Nhân sự** (cờ `enabled` của P05b); *Sinh viên* bật ở P09b
### Gọi API (http)
- [ ] P09-6 `services/http/dashboard.http.ts`, `admin-staff.http.ts` (`listStaff`, `createStaff`, `updateUser`, `resetPassword`)
### Backend
- [ ] P09-7 `modules/staff` (list/create bcrypt) và `modules/users` (`PATCH /admin/users/:id`: `role`/`status`/`fullName`, `ROLE_CHANGE_NOT_ALLOWED`, `CANNOT_MODIFY_SELF`; `POST …/reset-password`: sinh mật khẩu tạm bằng `crypto.randomInt`, bcrypt 12, đặt `password_changed_at`, `Cache-Control: no-store`, redact log)
- [ ] P09-8 `modules/dashboard`: tổng hợp bằng `COUNT/GROUP BY` (không tải bản ghi về Node); `recentActivities` hợp nhất `completed_at` + `submitted_at`; phạm vi theo vai trò (ADMIN: tất cả; TEACHER: khóa của mình) ([[concept-admin-users-dashboard]])
- [ ] P09-9 Rà `GET /public/stats` dùng cùng định nghĩa `completionRate`
- [ ] P09-10 Thêm `ROLE_CHANGE_NOT_ALLOWED` vào mã lỗi chung (`types/errors`) và ánh xạ thông điệp tiếng Việt
### Cập nhật DB
- [ ] P09-11 Không đổi schema; `seed.ts` thêm nhân sự mẫu: `teacher3@edu.vn` (TEACHER, chưa phụ trách khóa), `teacher.locked@edu.vn` (TEACHER, `LOCKED`) cùng 1 tài khoản `LOCKED` phía SV; `last_login_at` đa dạng
- [ ] ▶️ Tech Lead chạy: `cd backend && npm run db:seed`

## Checklist test tay (Tech Lead)
- [ ] GV vào `/admin/staff` ⇒ 403/không thấy mục; Admin tạo GV → GV đăng nhập được → Admin khóa GV ⇒ GV bị chặn **ngay**
- [ ] Admin không tự khóa / tự hạ vai trò / tự đặt lại mật khẩu được (`CANNOT_MODIFY_SELF`)
- [ ] Đặt lại mật khẩu GV: hiện mật khẩu tạm một lần; GV đăng nhập bằng mật khẩu tạm; **phiên cũ của GV bị đăng xuất**
- [ ] Cột *Khóa phụ trách* đúng số khóa (`teacher_id`); Admin hiện "—"
- [ ] Gửi `role` cho tài khoản SV ⇒ `409 ROLE_CHANGE_NOT_ALLOWED`
- [ ] Dashboard: số liệu khớp seed; GV chỉ thấy khóa của mình; "Hoạt động gần đây" đúng thứ tự

## Rủi ro
Truy vấn tổng hợp chậm ở dữ liệu lớn ⇒ xem `EXPLAIN`; cache 30–60 s nếu cần. Mật khẩu tạm là bí mật: kiểm không xuất hiện trong log/response khác.
