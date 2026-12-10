---
id: plan-phase-09b-admin-students
title: Phase 09b — Admin: Quản lý sinh viên & Hồ sơ học tập (A15, A16) + hồ sơ phạm vi khóa
type: plan
status: living
tags: [plan, admin, students, profile, csv, reset-password]
related: [plan-00-overview, workflow-solo-dev, plan-phase-09-admin-dashboard-users, plan-phase-06b-admin-course-detail, concept-student-management, api-admin-students, api-admin-users-dashboard, adr-019-tiered-student-result-visibility, adr-020-split-staff-students-reset-password, ui-screens-admin, FILE_MAPPING_ADMIN, database-seed-data, plan-phase-11-remove-ai]
source: "UI ADMIN 14 (Xem hồ sơ), 15, 16; KB 2026-12-05"
updated: 2026-12-09
---
# Phase 09b — Admin: Quản lý sinh viên & Hồ sơ (A15, A16)

> **Trạng thái**: ✅ Hoàn thành & Tech Lead đã test. **Phụ thuộc**: P09, P06b. **FILE_MAPPING**: AD-16, AD-17. Không đổi schema.

**Đã làm**
- A15 `/admin/students` (chỉ Admin): 4 thẻ KPI, lọc (tìm/khóa/trạng thái), khóa–mở khóa, đặt lại mật khẩu, **xuất CSV**.
- A16 `/admin/students/[studentId]`: hồ sơ, thống kê, khóa đã đăng ký, kết quả bài kiểm tra, dòng thời gian; `scope` **ALL** (Admin) / **COURSE** (GV chủ khóa, ẩn email/tài khoản).
- Backend `modules/students`: `summary`, `list`, `export`, `profile`, hồ sơ phạm vi khóa; `canReviewAttempts` theo quyền chủ khóa. Quy tắc: [[concept-student-management]], [[adr-019-tiered-student-result-visibility]].

**Thay đổi ở P11**: thẻ "Lượt hỏi Trợ lý AI" → **"Bài kiểm tra đã làm"**; bỏ `AI_QUESTION` khỏi dòng thời gian; KPI "Hoạt động 30 ngày" và `lastActivityAt` còn 2 nguồn ([[plan-phase-11-remove-ai]]).
