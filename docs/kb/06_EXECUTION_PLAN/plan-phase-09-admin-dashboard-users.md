---
id: plan-phase-09-admin-dashboard-users
title: Phase 09 — Dashboard & Quản lý nhân sự (UC13, UC14)
type: plan
status: living
tags: [plan, admin, dashboard, users]
related: [plan-00-overview, workflow-solo-dev, plan-phase-05b-admin-ui-sync, plan-phase-09b-admin-students, concept-admin-users-dashboard, concept-student-management, api-admin-users-dashboard, adr-020-split-staff-students-reset-password, concept-roles-permissions, ui-screens-admin]
source: "UC13, UC14; UI A01, A06 (Nhân sự); cập nhật KB 2026-12-05"
updated: 2026-12-07
---
# Phase 09 — Dashboard & Nhân sự

> **Trạng thái**: ✅ **Hoàn thành & Tech Lead đã kiểm thử trên trình duyệt (2026-12-07)** — Backend (`/admin/dashboard`, `/admin/staff`, `/admin/users/:userId`, `/admin/users/:userId/reset-password`, seed nhân sự mẫu, `tsc --noEmit`, `./sync-types.sh`) và Frontend A01 + A06 đã chạy ổn. Phần quản lý **sinh viên** (A15, A16) nằm ở [[plan-phase-09b-admin-students]], chưa làm.

> **Cập nhật 2026-12-05**: A06 đổi thành **"Nhân sự: Giảng viên và Quản trị viên"**; phần quản lý **sinh viên** (A15, A16) tách sang [[plan-phase-09b-admin-students]]. Nội dung cũ "Người dùng" (`/admin/users`, thêm cả sinh viên) được thay như dưới; các việc `P09-1…P09-8` giữ mã cũ, sửa nội dung; thêm `P09-9…`.

**Phạm vi**: A01 Dashboard, **A06 Nhân sự**, đặt lại mật khẩu (dùng chung cho P09b), nhóm sidebar **NGƯỜI DÙNG**; rà `public/stats`. **Phụ thuộc**: P05b, P06, P08 (có dữ liệu để thống kê). **FILE_MAPPING**: AD-02, AD-11, AD-18. **Cỡ**: S→M. Không thêm model DB (cột `last_login_at`, `password_changed_at` đã có từ P05b).

## Việc cần làm
### DTO
- [x] P09-1 `backend/src/types/dto/dashboard.ts`, `admin-user.ts`: `DashboardDto`, `AdminUserDto` (+ `lastLoginAt`), `AdminStaffRowDto`, `CreateStaffReq`, `UpdateUserReq`, `ResetPasswordResultDto` ([[api-admin-users-dashboard]]) → `./sync-types.sh` *(kèm `constants.ts`: `STAFF_ROLES`, `USER_STATUSES`; export `emailSchema`/`passwordSchema` từ `dto/auth.ts` để dùng lại)*
### UI
- [x] P09-2 A01: 4 `StatCard`, `BarChart` (CSS/SVG thuần — không thêm thư viện), `ActivityTable` *(biểu đồ là `CompletionBarChart`, CSS thuần với biến `--bar`; thêm chip "Phạm vi dữ liệu" theo `scope`)*
- [x] P09-3 A06 `/admin/staff`: `StaffTable` (ô tìm **họ tên hoặc email**, select vai trò Tất cả/Teacher/Admin, cột Họ tên · Email · Vai trò (select) · **Khóa phụ trách** · Trạng thái (Hoạt động/Khóa) · **Lưu · Khóa/Mở khóa · Đặt lại mật khẩu**), nút **+ Thêm nhân sự**, `StaffFormModal` (G-20: Họ tên, Email, Mật khẩu tạm, Vai trò Teacher/Admin — **không** có MSSV), phân trang; cảnh báo khi hạ vai trò Teacher có `managedCourseCount > 0`; `AdminOnlyGuard` *(hộp thoại thêm là `StaffFormDialog`; có thêm lọc trạng thái, "Sửa tên" nội tuyến; bộ lọc và trang nằm trên URL)*
- [x] P09-4 `ResetPasswordDialog` (xác nhận) + `TempPasswordModal` (hiện mật khẩu tạm **một lần**, nút Sao chép, cảnh báo) — dùng lại ở P09b
- [x] P09-5 Bật nhóm sidebar **NGƯỜI DÙNG › Nhân sự** (cờ `enabled` của P05b); *Sinh viên* bật ở P09b
### Gọi API (http)
- [x] P09-6 `services/http/dashboard.http.ts`, `admin-staff.http.ts` (`listStaff`, `createStaff`, `updateUser`, `resetPassword`) *(tên export có tiền tố `Admin`: `listAdminStaff`, `createAdminStaff`, `updateAdminUser`, `resetAdminUserPassword`; object `adminStaffService` giữ tên gọn)*
### Backend
- [x] P09-7 `modules/staff` (list/create bcrypt) và `modules/users` (`PATCH /admin/users/:id`: `role`/`status`/`fullName`, `ROLE_CHANGE_NOT_ALLOWED`, `CANNOT_MODIFY_SELF`; `POST …/reset-password`: sinh mật khẩu tạm bằng `crypto.randomInt`, bcrypt 12, đặt `password_changed_at`, `Cache-Control: no-store`, redact log)
- [x] P09-8 `modules/dashboard`: tổng hợp bằng `COUNT/GROUP BY` (không tải bản ghi về Node); `recentActivities` hợp nhất `completed_at` + `submitted_at`; phạm vi theo vai trò (ADMIN: tất cả; TEACHER: khóa của mình) ([[concept-admin-users-dashboard]])
- [x] P09-9 Rà `GET /public/stats` dùng cùng định nghĩa `completionRate` *(hàm chung `lib/completion-rate.ts`)*
- [x] P09-10 Thêm `ROLE_CHANGE_NOT_ALLOWED` vào mã lỗi chung (`types/errors`) và ánh xạ thông điệp tiếng Việt *(thêm cả `CANNOT_MODIFY_SELF`; thông điệp tiếng Việt ở backend và `features/admin/staff-errors.ts` phía FE)*
### Cập nhật DB
- [x] P09-11 Không đổi schema; `seed.ts` thêm nhân sự mẫu: `teacher3@edu.vn` (TEACHER, chưa phụ trách khóa), `teacher.locked@edu.vn` (TEACHER, `LOCKED`) cùng 1 tài khoản `LOCKED` phía SV; `last_login_at` đa dạng
- [x] ▶️ Tech Lead chạy: `cd backend && npm run db:seed`

## Checklist test tay (Tech Lead)
- [x] GV vào `/admin/staff` ⇒ 403/không thấy mục; Admin tạo GV → GV đăng nhập được → Admin khóa GV ⇒ GV bị chặn **ngay**
- [x] Admin không tự khóa / tự hạ vai trò / tự đặt lại mật khẩu được (`CANNOT_MODIFY_SELF`)
- [x] Đặt lại mật khẩu GV: hiện mật khẩu tạm một lần; GV đăng nhập bằng mật khẩu tạm; **phiên cũ của GV bị đăng xuất**
- [x] Cột *Khóa phụ trách* đúng số khóa (`teacher_id`); Admin hiện "—"
- [x] Gửi `role` cho tài khoản SV ⇒ `409 ROLE_CHANGE_NOT_ALLOWED`
- [x] Dashboard: số liệu khớp seed; GV chỉ thấy khóa của mình; "Hoạt động gần đây" đúng thứ tự

## Điểm phát sinh thực tế (đã chốt)
- **Phân quyền & đổi tài khoản**: `staff`/`users` chỉ ADMIN; `dashboard` cho TEACHER (`scope=OWN`) và ADMIN (`scope=ALL`). Tự đổi `role`/`status` hoặc tự đặt lại mật khẩu ⇒ `409 CANNOT_MODIFY_SELF` (tự sửa `fullName` vẫn được); gửi `role` cho tài khoản SV ⇒ `409 ROLE_CHANGE_NOT_ALLOWED`. Id sai định dạng hoặc không tồn tại ⇒ `404`; email trùng ⇒ `409 EMAIL_TAKEN`. Khóa tài khoản và đổi mật khẩu có hiệu lực ngay nhờ `authenticate` (kiểm DB mỗi request, so `iat` với `password_changed_at`).
- **Mật khẩu tạm**: 12 ký tự, chữ + số, loại ký tự dễ nhầm (`I l O 0 1`), sinh ở `lib/temp-password.ts`; không lưu, không log; phản hồi `Cache-Control: no-store`. Phía FE chỉ nằm trong state của `ResetPasswordDialog`; `TempPasswordModal` không đóng bằng Esc hoặc bấm nền.
- **Dashboard**: `courseCount` tính **mọi trạng thái** khóa (kể cả bản nháp), khác `/public/stats` chỉ đếm PUBLISHED; TEACHER: `studentCount` là số SV **khác nhau** đã ghi danh khóa của mình; biểu đồ lấy tối đa 10 khóa theo số ghi danh giảm dần, dùng `LEFT JOIN` nên khóa chưa có ghi danh vẫn hiện 0% (cuối danh sách); `recentActivities` lấy 10 dòng mới nhất sau khi hợp nhất hai nguồn.
- **Cảnh báo "hạ vai trò"** (A06): hiểu là cảnh báo khi một Teacher có `managedCourseCount > 0` được đổi sang vai trò khác; khóa học vẫn thuộc người đó, chỉ họ và Admin chỉnh sửa được.
- **Seed**: `teacher3@edu.vn` và `teacher.locked@edu.vn` (id `…0006`, `…0007` trong `seed-ids.ts`); `last_login_at` chỉ điền khi còn `null` để không ghi đè lần đăng nhập thật (`teacher3` để trống = chưa từng đăng nhập).
- **Nhãn trạng thái tài khoản** (Hoạt động/Khóa) chưa có trong `LABELS` đồng bộ nên đặt tạm ở `features/admin/staff-labels.ts`; A15/A16 dùng "Bị khóa" (G-24), cần thống nhất ở P09b.
- **Component dùng chung cho P09b**: `ResetPasswordDialog`, `TempPasswordModal`, `ConfirmDialog`, `AdminDialog`, `AdminPager`, hook `useStaffList` (mẫu), `getAdminUserErrorMessage`, `updateAdminUser` (khóa/mở khóa SV dùng chung `PATCH /admin/users/:id`).
- **Còn theo dõi**: hai Admin có thể khóa nhau cùng lúc (race hiếm; `CANNOT_MODIFY_SELF` chỉ bảo vệ từng người); hộp thoại chưa có focus trap; Q-24 (buộc đổi mật khẩu sau khi đặt lại) vẫn mở.

## Rủi ro
Truy vấn tổng hợp chậm ở dữ liệu lớn ⇒ xem `EXPLAIN`; cache 30–60 s nếu cần. Mật khẩu tạm là bí mật: kiểm không xuất hiện trong log/response khác.
