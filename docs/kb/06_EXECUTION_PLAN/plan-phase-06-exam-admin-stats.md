---
id: plan-phase-06-exam-admin-stats
title: Phase 06 — Admin: bài kiểm tra, câu hỏi & thống kê (UC10, UC12)
type: plan
status: living
tags: [plan, admin, exam, statistics]
related: [plan-00-overview, plan-phase-06b-admin-course-detail, adr-019-tiered-student-result-visibility, workflow-solo-dev, concept-exam-lifecycle, concept-exam-statistics, api-admin-exams, api-admin-exam-stats, adr-013-exam-stats-owner-only, ui-screens-admin, plan-phase-12-exam-v2, adr-023-exam-v2-soft-retire-history]
source: "UC10, UC12; UI A04, A07, A08"
updated: 2026-12-09
---
# Phase 06 — Admin: bài kiểm tra, câu hỏi & thống kê (UC10, UC12)

> **Trạng thái**: ✅ Hoàn thành & Tech Lead đã test (A04, A07, A08). **Phụ thuộc**: P04, P05. **FILE_MAPPING**: AD-07…AD-09. Không đổi schema.

**Đã làm**
- A04: danh sách bài + tạo bài, điều khiển `Nháp/Mở/Đóng`, form thời gian/điểm đạt, soạn câu hỏi (**4 lựa chọn A–D** — bản gốc), xóa có xác nhận; nút **Xem thống kê**.
- A07/A08: thống kê theo bài và xem chi tiết lượt làm, **owner-only** (`assertCourseOwnerStrict`, không ngoại lệ Admin — [[adr-013-exam-stats-owner-only]]); tổng hợp bằng `groupBy`.
- Backend `modules/exams` (admin) và `modules/exam-stats`; seed ~8 SV có câu bỏ trống.

**Quy tắc gốc đã được thay ở [[plan-phase-12-exam-v2]]**: đúng 4 lựa chọn → **2–8**; sửa/xóa câu chỉ khi `DRAFT` (`EXAM_NOT_EDITABLE`) → sửa/gỡ ở mọi trạng thái với lịch sử được giữ ([[adr-023-exam-v2-soft-retire-history]]). Quy tắc owner-only của A07/A08 **không đổi**.
