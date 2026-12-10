---
id: adr-021-derived-learning-activity
title: ADR-021 — "Hoạt động" học tập suy ra từ bảng sẵn có (không có bảng nhật ký); chỉ thêm users.last_login_at
type: decision
status: proposed
tags: [adr, activity, students, performance]
related: [concept-course-student-monitoring, concept-student-management, concept-admin-users-dashboard, database-migration-user-activity, database-erd, api-admin-course-students, api-admin-students, plan-phase-10-hardening-release, OPEN_QUESTIONS, adr-022-remove-ai-rag]
source: "UI ADMIN 14 ('không hoạt động = 14 ngày'), 15 ('Hoạt động 30 ngày qua'), 16 (dòng thời gian); KB 2026-12-05"
updated: 2026-12-09
---
# ADR-021 — Hoạt động học tập suy ra, không lưu sự kiện

## Bối cảnh
A14 cần "Hoạt động gần nhất" và trạng thái *Không hoạt động* (14 ngày); A15 cần KPI "Hoạt động 30 ngày qua" và "Đăng nhập gần nhất"; A16 cần dòng thời gian. KB đã chốt Dashboard **không có bảng nhật ký riêng** ([[concept-admin-users-dashboard]]).

## Quyết định
1. **Hành động học tập** = hoàn thành bài (`lesson_progress.completed_at`), nộp bài kiểm tra (`attempts.submitted_at`). `lastActivityAt` = `MAX` của **hai nguồn** (cập nhật 2026-12-09: bỏ nguồn "hỏi AI" khi gỡ AI — [[adr-022-remove-ai-rag]]). **Không** tính ngày đăng ký, đăng nhập, xem bài chưa hoàn thành.
2. Dòng thời gian A16 = UNION của hai nguồn trên + `enrollments.enrolled_at` ("Đăng ký khóa") + `enrollments.completed_at` ("Hoàn thành khóa"), `ORDER BY occurred_at DESC LIMIT 20`.
3. **Đăng nhập** là dữ liệu riêng: thêm cột `users.last_login_at` (ghi mỗi lần đăng nhập thành công, cả hai cổng).
4. Ngưỡng ở `backend/src/types/constants.ts`: `INACTIVE_DAYS = 14`, `ACTIVE_WINDOW_DAYS = 30` (FE dùng chung cho chú thích).
5. Không cache; truy vấn tổng hợp trong SQL; `EXPLAIN` ở P10.

## Phương án đã cân nhắc
| Phương án | Vì sao không chọn |
|---|---|
| Bảng sự kiện `activity_events` | Ghi thêm ở mọi thao tác, cần backfill, thêm migration lớn; trái quyết định "không bảng nhật ký" |
| `users.last_activity_at` / `enrollments.last_activity_at` cập nhật mỗi thao tác | Ghi thừa trên đường nóng; vẫn cần UNION cho dòng thời gian |
| Tính đăng nhập là hoạt động | Đăng nhập không gắn khóa học; không phản ánh việc học |

## Hệ quả
- (+) Không thêm bảng; dữ liệu cũ dùng được ngay; một nguồn sự thật.
- (−) Xem bài chưa bấm hoàn thành **không** được ghi nhận ⇒ SV chỉ xem video có thể bị coi là *Không hoạt động*. Chấp nhận ở quy mô hiện tại (Q-23).
- (−) UNION trên 3–5 bảng có thể chậm khi dữ liệu lớn ⇒ rà `EXPLAIN` ở P10, cân nhắc cột phi chuẩn hóa sau.
