---
id: plan-phase-05b-admin-ui-sync
title: Phase 05b — Đồng bộ nền tảng Admin theo mockup mới (sidebar theo vai trò, migration hoạt động người dùng, chủ đề A09–A12)
type: plan
status: living
tags: [plan, admin, sidebar, migration, topics, auth]
related: [plan-00-overview, workflow-solo-dev, ui-screens-admin, concept-roles-permissions, database-migration-user-activity, adr-020-split-staff-students-reset-password, adr-021-derived-learning-activity, concept-auth, api-admin-topics, concept-topics, adr-018-dynamic-topics, OPEN_QUESTIONS, FILE_MAPPING_ADMIN]
source: "UI ADMIN 02, 09–12 + sidebar mới; KB 2026-12-05"
updated: 2026-12-09
---
# Phase 05b — Đồng bộ nền tảng Admin

> **Trạng thái**: ✅ Hoàn thành & Tech Lead đã test. Chi tiết thực hiện: [[PROGRESS]], [[FILE_MAPPING_ADMIN]] (AD-12, AD-13, AD-19).

**Đã làm**
- Hằng số/nhãn dùng chung (`INACTIVE_DAYS=14`, `ACTIVE_WINDOW_DAYS=30`, `LearningStatus`); migration `p05b_user_activity` ([[database-migration-user-activity]]): `users.last_login_at`, `users.password_changed_at`, chỉ mục `users(role)`.
- Backend: ghi `last_login_at` khi đăng nhập thành công; `authenticate` vô hiệu JWT có `iat` < `password_changed_at` ([[concept-auth]]).
- UI: sidebar cấu hình theo vai trò ([[ui-screens-admin]]), nút **Chi tiết** ở A02 → A13.
- Chủ đề A09–A12 (drawer) theo Q-19…Q-22: **GV vẫn quản lý chủ đề**, slug bất biến, giữ `409 TOPIC_IN_USE`, drawer gọn khớp mockup.

**Ghi chú**: nhóm sidebar "TRỢ LÝ AI" từng thêm ở P08 được gỡ ở [[plan-phase-11-remove-ai]].
