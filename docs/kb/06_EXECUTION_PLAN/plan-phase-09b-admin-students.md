---
id: plan-phase-09b-admin-students
title: Phase 09b — Admin: Quản lý sinh viên & Hồ sơ học tập (A15, A16) + hồ sơ phạm vi khóa
type: plan
status: living
tags: [plan, admin, students, profile, csv, reset-password]
related: [plan-00-overview, workflow-solo-dev, plan-phase-09-admin-dashboard-users, plan-phase-06b-admin-course-detail, plan-phase-08-ai-chat-and-docs, concept-student-management, api-admin-students, api-admin-users-dashboard, adr-019-tiered-student-result-visibility, adr-020-split-staff-students-reset-password, ui-screens-admin, FILE_MAPPING_ADMIN, database-seed-data]
source: "UI ADMIN 14 (Xem hồ sơ), 15, 16; KB 2026-12-05"
updated: 2026-12-09
---
# Phase 09b — Admin: Students

> **Trạng thái**: ✅ Hoàn thành 100% — Tech Lead đã kiểm thử thực tế thành công (A15 Quản lý SV, A16 Hồ sơ & Thống kê học tập `scope` ALL/COURSE, khóa/mở khóa, đặt lại mật khẩu tạm, xuất CSV). **Phụ thuộc**: P09 (khóa/mở khóa, đặt lại mật khẩu, nhóm sidebar), P06b (định nghĩa `LearningStatus`, CSV), P08 (có `ai_messages` để thẻ "Lượt hỏi AI" và dòng thời gian có dữ liệu). **FILE_MAPPING**: AD-16, AD-17. **Cỡ**: M. **Không đổi schema** (cột `last_login_at` đã có từ P05b).

## Việc cần làm
### DTO
- [x] P09b-1 `backend/src/types/dto/admin-student.ts`: `AdminStudentRowDto`, `AdminStudentSummaryDto`, `StudentProfileDto`, `ActivityType` ([[api-admin-students]]) → `./sync-types.sh`
### UI
- [x] P09b-2 A15 `/admin/students`: 4 `StatCard`, bộ lọc (tìm, khóa học từ `GET /admin/courses`, trạng thái), `StudentTable` (thanh tiến độ TB, Đăng nhập gần nhất, chip Hoạt động/**Bị khóa**), hành động *Xem hồ sơ · Khóa/Mở khóa · Đặt lại mật khẩu*, nút **Xuất danh sách (CSV)**, `Pagination`; `AdminOnlyGuard`
- [x] P09b-3 A16 `/admin/students/[studentId]`: header + 2 nút, 5 `StatCard`, bảng *Khóa học đã đăng ký*, bảng *Kết quả bài kiểm tra* (link A08 chỉ khi `canReviewAttempts`), `ActivityTimeline`; tô hàng theo `?courseId=`; phạm vi `COURSE` (TEACHER) ẩn email/ngày tạo/đăng nhập/trạng thái và hai nút hành động
- [x] P09b-4 Bật link **Xem hồ sơ** ở A14 (P06b): ADMIN → `/admin/students/[id]?courseId=`; TEACHER → cùng route nhưng gọi API phạm vi khóa
- [x] P09b-5 Tái dùng `ResetPasswordDialog` + `TempPasswordModal` đã làm ở P09 (hiện một lần, nút Sao chép)
### Gọi API (http)
- [x] P09b-6 `services/http/admin-student.http.ts` (+ `downloadCsv`); chọn API theo vai trò/`scope`
### Backend
- [x] P09b-7 `modules/students/`: `summary` (4 `COUNT` trong một truy vấn), `list` (lọc `q/courseId/status`, tính `enrolledCourseCount`, `averageProgress` bằng `GROUP BY`), `export` (cursor), `profile` (`scope ALL`)
- [x] P09b-8 Hồ sơ phạm vi khóa: `GET /admin/courses/:courseId/students/:studentId` (`assertCourseOwner`; 404 nếu chưa ghi danh); mapper chung cho hai phạm vi; `canReviewAttempts` = người gọi là chủ khóa của bài (strict)
- [x] P09b-9 `recentActivities`: UNION ALL 5 nguồn, `LIMIT 20` ([[adr-021-derived-learning-activity]]); **không** trả `isCorrect`
### Cập nhật DB
- [x] P09b-10 Không đổi schema; `seed.ts`: SV `locked`, SV chưa đăng ký khóa nào, SV có `last_login_at` đa dạng (có `NULL`), hoạt động trong/ngoài 30 ngày (mốc tương đối so với `now`)
- [x] ▶️ Tech Lead chạy: `cd backend && npm run db:seed`

## Checklist test tay (Tech Lead)
- [x] GV vào `/admin/students` ⇒ 403/không thấy mục; GV gọi `GET /admin/students/:id` ⇒ 403
- [x] 4 thẻ KPI khớp seed; "Hoạt động 30 ngày" chỉ đếm hành động học tập (đăng nhập không làm tăng)
- [x] Lọc theo khóa / trạng thái / tìm theo họ tên-MSSV-email; CSV khớp bộ lọc
- [x] Khóa SV ⇒ SV bị chặn **ngay** (kể cả đang đăng nhập); Mở khóa đăng nhập lại được
- [x] Đặt lại mật khẩu ⇒ hiện mật khẩu tạm một lần; đăng nhập bằng mật khẩu tạm được; **phiên cũ của SV bị đăng xuất**; không có mật khẩu trong log; Admin không đặt lại của chính mình (409)
- [x] Hồ sơ phạm vi khóa (GV chủ khóa): chỉ dữ liệu khóa đó, không email; GV khác ⇒ 403; link A08 chỉ hiện với chủ khóa
- [x] Hồ sơ Admin: `examResults` không lộ đáp án từng câu

## Rủi ro
UNION nhiều bảng cho dòng thời gian/`MAX` hoạt động ⇒ kiểm `EXPLAIN`; nếu chậm cân nhắc phi chuẩn hóa ([[adr-021-derived-learning-activity]]).
