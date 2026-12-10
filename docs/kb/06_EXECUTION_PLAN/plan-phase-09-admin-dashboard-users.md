---
id: plan-phase-09-admin-dashboard-users
title: Phase 09 — Dashboard & Quản lý nhân sự (UC13, UC14)
type: plan
status: living
tags: [plan, admin, dashboard, users]
related: [plan-00-overview, workflow-solo-dev, plan-phase-05b-admin-ui-sync, plan-phase-09b-admin-students, concept-admin-users-dashboard, concept-student-management, api-admin-users-dashboard, adr-020-split-staff-students-reset-password, concept-roles-permissions, ui-screens-admin, plan-phase-11-remove-ai]
source: "UC13, UC14; UI A01, A06 (Nhân sự); cập nhật KB 2026-12-05"
updated: 2026-12-09
---
# Phase 09 — Dashboard & Nhân sự (UC13, UC14)

> **Trạng thái**: ✅ Hoàn thành & Tech Lead đã test. **Phụ thuộc**: P05b, P06. **FILE_MAPPING**: AD-02, AD-11, AD-18. Không thêm model DB.

**Đã làm**
- A01 Dashboard: 4 thẻ, biểu đồ cột "Tỷ lệ hoàn thành theo khóa học" (CSS thuần), hoạt động gần đây; `scope` ALL (Admin) / OWN (GV).
- A06 Nhân sự (`/admin/staff`, chỉ Admin): tìm, lọc vai trò, thêm nhân sự, đổi vai trò, khóa/mở khóa, **đặt lại mật khẩu tạm** (hiện một lần), cột *Khóa phụ trách*.
- Backend `modules/dashboard`, `staff`, `users`: `GET/POST /admin/staff`, `PATCH /admin/users/:id`, `POST …/reset-password` ([[api-admin-users-dashboard]]); component dùng chung `ResetPasswordDialog`, `TempPasswordModal`, `ConfirmDialog`, `AdminDialog`, `AdminPager`.

**Thay đổi ở P11**: thẻ thứ 4 "Lượt hỏi AI" → **"Lượt nộp bài kiểm tra"** ([[plan-phase-11-remove-ai]]).
