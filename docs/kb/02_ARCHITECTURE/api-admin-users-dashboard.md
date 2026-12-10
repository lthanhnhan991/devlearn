---
id: api-admin-users-dashboard
title: API — Admin: Người dùng & Dashboard
type: api
status: stable
tags: [api, admin, users, dashboard]
related: [api-contracts, api-admin-students, concept-admin-users-dashboard, concept-student-management, concept-roles-permissions, adr-020-split-staff-students-reset-password, plan-phase-09-admin-dashboard-users, plan-phase-09b-admin-students, adr-022-remove-ai-rag]
source: "UC13, UC14; UI A01, A06 (Nhân sự); bổ sung KB 2026-12-05"
updated: 2026-12-09
---
# API — Admin / Users & Dashboard

## Người dùng — 👑 chỉ ADMIN (cập nhật 2026-12-05: tách Nhân sự / Sinh viên)
> Thay đổi hợp đồng so với bản 2026-11-15 (P09 chưa triển khai nên chưa ảnh hưởng code): `GET/POST /admin/users` **bị thay** bằng `GET/POST /admin/staff` (màn A06 "Nhân sự"); danh sách/hồ sơ sinh viên nằm ở [[api-admin-students]] (A15/A16); `PATCH /admin/users/:userId` giữ lại làm điểm sửa chung; thêm `POST /admin/users/:userId/reset-password`. Lý do: [[adr-020-split-staff-students-reset-password]].

```ts
interface AdminUserDto { id: string; fullName: string; email: string; studentCode: string | null;
  role: Role; status: 'ACTIVE'|'LOCKED'; createdAt: ISODate; lastLoginAt: ISODate | null }          // + lastLoginAt
interface AdminStaffRowDto extends AdminUserDto { role: 'TEACHER'|'ADMIN'; managedCourseCount: number }   // "Khóa phụ trách"
interface CreateStaffReq   { fullName: string; email: string; password: string; role: 'TEACHER'|'ADMIN' }
interface ResetPasswordResultDto { userId: string; temporaryPassword: string }
```
### `GET /admin/staff`
Chỉ trả tài khoản `TEACHER`/`ADMIN`. Query: `q` (**họ tên hoặc email** chứa, không phân biệt hoa thường), `role=TEACHER|ADMIN`, `status=ACTIVE|LOCKED`, `page`, `pageSize` (mặc định 20). Sắp `createdAt` giảm dần.
```json
{ "data": [ { "id": "t-1", "fullName": "Nguyễn Văn A", "email": "teacher@edu.vn", "studentCode": null, "role": "TEACHER", "status": "ACTIVE",
              "createdAt": "…", "lastLoginAt": "…", "managedCourseCount": 3 } ],
  "meta": { "page": 1, "pageSize": 20, "total": 3, "totalPages": 1 } }
```
`managedCourseCount` = số `courses.teacher_id = user.id` (mọi trạng thái). UI hiển thị "—" khi `role = ADMIN` và bằng `0`.
### `POST /admin/staff`
```json
{ "fullName": "Trần Thị B", "email": "teacher3@edu.vn", "password": "Passw0rd!", "role": "TEACHER" }
```
`201 AdminStaffRowDto`. Mật khẩu tạm do Admin nhập (≥ 8, chữ + số). Lỗi `409 EMAIL_TAKEN`, `400`. **Không** tạo `STUDENT` (sinh viên tự đăng ký — Q-27).
### `PATCH /admin/users/:userId`
Tập con `{ role, status, fullName }` — A06: **Lưu** (đổi `role`), **Khóa/Mở khóa** (đổi `status`); A15/A16: Khóa/Mở khóa sinh viên.
```json
{ "role": "ADMIN" }        { "status": "LOCKED" }
```
`200 AdminUserDto`. Quy tắc:
- `role` chỉ nhận `TEACHER|ADMIN` và chỉ áp cho tài khoản **đang là nhân sự**; tài khoản `STUDENT` + body có `role` ⇒ `409 ROLE_CHANGE_NOT_ALLOWED`. `status`/`fullName` dùng được cho mọi vai trò.
- Sửa **chính mình** về `role`/`status` ⇒ `409 CANNOT_MODIFY_SELF` (đảm bảo luôn còn ≥ 1 Admin hoạt động).
- Hạ Teacher đang phụ trách khóa ⇒ cho phép; khóa vẫn thuộc `teacher_id` đó (UI cảnh báo khi `managedCourseCount > 0`).
- Khóa có hiệu lực ngay ([[concept-auth]]).
### `POST /admin/users/:userId/reset-password` 👑
Không body. Server sinh mật khẩu tạm 12 ký tự (`crypto.randomInt`, chữ + số, có ≥ 1 mỗi loại, loại ký tự dễ nhầm), băm bcrypt cost 12, đặt `password_changed_at = now()` (vô hiệu mọi JWT cấp trước đó — [[concept-auth]]).
```json
// 200
{ "data": { "userId": "u-1", "temporaryPassword": "k7Hq2mWx9Rta" } }
```
Header `Cache-Control: no-store`. Mật khẩu tạm **chỉ có trong phản hồi này**, không lưu, không ghi log (redact trong `pino`). Lỗi `404`, `409 CANNOT_MODIFY_SELF`. Áp dụng cho mọi vai trò; không thay đổi `status`. Quy trình UI: [[concept-student-management]].

## Dashboard — 🧑‍🏫 (ADMIN: toàn hệ thống; TEACHER: khóa của mình)
### `GET /admin/dashboard`
```json
{ "data": {
  "scope": "ALL",
  "summary": { "studentCount": 1240, "courseCount": 6, "completionRate": 61.5, "attemptCount": 3820 },
  "completionByCourse": [ { "courseId": "c-1", "title": "Nhập môn Python", "enrolledCount": 132, "completedCount": 80, "completionRate": 60.6 } ],
  "recentActivities": [ { "type": "COURSE_COMPLETED", "userEmail": "na@stu.edu.vn", "targetName": "Nhập môn Python", "occurredAt": "…" },
                        { "type": "EXAM_SUBMITTED",   "userEmail": "sv02@stu.edu.vn", "targetName": "Kiểm tra Module 1", "occurredAt": "…" } ]
} }
```
- `scope`: `"ALL"` (ADMIN) hoặc `"OWN"` (TEACHER).
- `recentActivities`: 10 dòng mới nhất, hợp nhất `enrollments.completed_at` và `attempts.submitted_at`; FE hiển thị "Hoàn thành khóa [tên]" / "Nộp bài kiểm tra [tên]" ([[concept-admin-users-dashboard]]).
- `completionByCourse`: tối đa 10 khóa (theo `enrolledCount` giảm dần) cho biểu đồ cột.
