---
id: adr-019-tiered-student-result-visibility
title: ADR-019 — Phân tầng quyền xem kết quả học tập (tóm tắt theo SV mở cho Admin; thống kê bài & từng câu giữ owner-only)
type: decision
status: proposed
tags: [adr, authorization, statistics, students, privacy]
related: [adr-013-exam-stats-owner-only, concept-exam-statistics, concept-roles-permissions, concept-course-student-monitoring, concept-student-management, api-admin-course-students, api-admin-students, api-admin-exam-stats, OPEN_QUESTIONS]
source: "UI ADMIN 13, 14, 16 (chú thích F3.5); ADR-013; yêu cầu cập nhật KB 2026-12-05"
updated: 2026-12-05
---
# ADR-019 — Phân tầng quyền xem kết quả

## Bối cảnh
[[adr-013-exam-stats-owner-only]] quy định `/admin/exam-stats/*` **owner-only kể cả Admin**. Các mockup mới (A13, A14, A16) cho **Admin xem điểm theo từng sinh viên**: điểm kiểm tra TB, và ở A16 bảng *Kết quả bài kiểm tra* (số lần nộp, điểm cao nhất, Đạt/Chưa đạt). Chú thích A16 nhắc: "Xem từng câu của một bài làm chỉ dành cho giảng viên phụ trách khóa (F3.5)". Cần một quy tắc nhất quán cho cả hai.

## Quyết định
Chia dữ liệu kết quả thành **ba tầng**:
| Tầng | Dữ liệu | Màn / API | TEACHER | ADMIN |
|---|---|---|---|---|
| 1. Tóm tắt theo SV | tiến độ, điểm TB, số lần nộp, điểm cao nhất, Đạt/Chưa đạt | A13 (thẻ), A14, A15, A16, CSV; `/admin/courses/:id/*`, `/admin/students/*` | 👤 chỉ SV của khóa mình, **chỉ dữ liệu khóa đó** | 🌐 |
| 2. Thống kê theo bài | `enrolled/submitted/completionRate/averageScore` + bảng SV theo bài | A07, `/admin/exam-stats/exams/:id` | 👤 **strict** | 👤 **strict** (chỉ khi là chủ khóa) |
| 3. Từng câu | `AttemptReview` (đáp án đúng/sai) | A08, `/admin/exam-stats/attempts/:id` | 👤 strict | 👤 strict |
- ADR-013 **không đổi** cho tầng 2 và 3 (`assertCourseOwnerStrict`, test 403 vẫn bắt buộc).
- Tầng 1 dùng `assertCourseOwner` (Admin được qua) hoặc `requireRole('ADMIN')` (API `/admin/students*`).
- GV chỉ thấy hồ sơ SV **trong phạm vi khóa mình phụ trách** (`scope = COURSE`); không thấy email, các khóa khác, trạng thái tài khoản.
- A16 chỉ hiện link sang A08 khi `canReviewAttempts = true` (người gọi là chủ khóa của bài).

## Hệ quả
- (+) Khớp thiết kế mới; Admin giám sát được tiến độ/điểm mà không xem đề/đáp án từng câu.
- (−) **Điểm cao nhất theo SV theo bài** (tầng 1, A16) về thực chất trùng cột dữ liệu của bảng A07 (tầng 2): Admin có thể ghép lại bảng A07 bằng cách mở từng hồ sơ. Owner-only ở tầng 2 vì vậy là ranh giới về **màn hình tổng hợp theo bài và từng câu**, không phải bí mật tuyệt đối về điểm cao nhất. Nếu nhà trường cần ngăn hẳn, ẩn `examResults` khỏi Admin không phải chủ khóa (đổi một mapper, không đổi hợp đồng).
- (−) `Q-03` ("Admin có xem thống kê khóa không do mình sở hữu?") trả lời **một phần**: mức tóm tắt có, mức thống kê bài/từng câu không. Chờ Tech Lead xác nhận ở Q-18.
