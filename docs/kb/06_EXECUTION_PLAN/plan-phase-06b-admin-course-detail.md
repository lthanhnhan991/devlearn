---
id: plan-phase-06b-admin-course-detail
title: Phase 06b — Admin: Chi tiết khóa học & Sinh viên của khóa (A13, A14) + xuất bảng điểm CSV
type: plan
status: living
tags: [plan, admin, course, students, csv]
related: [plan-00-overview, workflow-solo-dev, plan-phase-05b-admin-ui-sync, plan-phase-06-exam-admin-stats, concept-course-student-monitoring, api-admin-course-students, api-admin-courses, adr-019-tiered-student-result-visibility, adr-021-derived-learning-activity, ui-screens-admin, FILE_MAPPING_ADMIN, database-seed-data, plan-phase-11-remove-ai]
source: "UI ADMIN 02, 13, 14; KB 2026-12-05"
updated: 2026-12-09
---
# Phase 06b — Admin: Chi tiết khóa & Sinh viên của khóa (A13, A14)

> **Trạng thái**: ✅ Hoàn thành & Tech Lead đã test. **Phụ thuộc**: P05b, P06. **FILE_MAPPING**: AD-14, AD-15. Không đổi schema.

**Đã làm**
- A13 Tổng quan: 4 thẻ, thông tin khóa, phân bố tiến độ, cấu trúc nội dung; header (Xem ở client, Soạn bài học, Sửa thông tin, Xuất bản/Gỡ xuất bản).
- A14 Sinh viên: tìm MSSV/họ tên, lọc 4 trạng thái học tập, phân trang, **xuất bảng điểm CSV** (UTF-8 BOM, chống formula injection, rate limit 10/phút).
- Backend `modules/course-students` (SQL gom tiến độ + điểm TB + `lastActivityAt` + `status`), `lib/csv.ts`; quyền `assertCourseOwner` (Admin được qua). Quy tắc: [[concept-course-student-monitoring]].
- Trang chi tiết khóa có **4 tab**: Tổng quan · Nội dung · Sinh viên · Bài kiểm tra.

**Ghi chú**: tab *Tài liệu AI* (thêm ở P08) và nguồn hỏi AI của `lastActivityAt` được gỡ ở [[plan-phase-11-remove-ai]].
