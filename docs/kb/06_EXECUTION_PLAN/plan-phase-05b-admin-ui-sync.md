---
id: plan-phase-05b-admin-ui-sync
title: Phase 05b — Đồng bộ nền tảng Admin theo mockup mới (sidebar theo vai trò, migration hoạt động người dùng, chủ đề A09–A12)
type: plan
status: living
tags: [plan, admin, sidebar, migration, topics, auth]
related: [plan-00-overview, workflow-solo-dev, ui-screens-admin, concept-roles-permissions, database-migration-user-activity, adr-020-split-staff-students-reset-password, adr-021-derived-learning-activity, concept-auth, api-admin-topics, concept-topics, adr-018-dynamic-topics, OPEN_QUESTIONS, FILE_MAPPING_ADMIN]
source: "UI ADMIN 02, 09–12 + sidebar mới; KB 2026-12-05"
updated: 2026-12-05
---
# Phase 05b — Đồng bộ nền tảng Admin

> **Trạng thái**: ✅ **Khối A đã hoàn thành & kiểm thử xong (Tech Lead xác nhận)** — Đã chạy migration `p05b_user_activity`, cập nhật `last_login_at`/`password_changed_at`, sidebar theo vai trò và nút **Chi tiết** A02 → `/admin/courses/[courseId]`. **Khối B (chủ đề A10–A12)** giữ nguyên trạng thái chờ triển khai theo quyết định `Q-19`–`Q-22`.

**Phạm vi**: (A) hạ tầng dùng chung: hằng số/nhãn, migration `p05b_user_activity`, ghi `last_login_at`, vô hiệu phiên theo `password_changed_at`, sidebar & điều hướng theo vai trò; (B) căn lại màn **Chủ đề** (A09–A12) theo thiết kế mới — **chỉ làm sau khi Tech Lead xác nhận Q-19…Q-22**. **Phụ thuộc**: P04, P05. **FILE_MAPPING**: AD-12 (sửa), AD-13 (sửa), AD-19. Không đổi hành vi của P00–P05 đã test, trừ Khối B.

## Khối A — Làm ngay
### DTO / hằng số
- [x] P05b-1 `backend/src/types/constants.ts`: `INACTIVE_DAYS = 14`, `ACTIVE_WINDOW_DAYS = 30`; `types/labels.ts`: `LearningStatus` (COMPLETED "Hoàn thành" · IN_PROGRESS "Đang học" · INACTIVE "Không hoạt động" · NOT_STARTED "Chưa bắt đầu") → `./sync-types.sh` ([[concept-course-student-monitoring]] §2)
### DB
- [x] P05b-2 `schema.prisma` model `User`: thêm `lastLoginAt`, `passwordChangedAt`, `@@index([role])` ([[database-migration-user-activity]])
- [x] ▶️ Tech Lead chạy: `cd backend && npm run prisma:migrate -- --name p05b_user_activity`
### Backend
- [x] P05b-3 `modules/auth`: đăng nhập thành công (**cả** `/auth/login` và `/auth/admin/login`) ⇒ cập nhật `last_login_at = now()`; lỗi ghi không chặn đăng nhập ([[concept-auth]])
- [x] P05b-4 `authenticate`: chọn thêm `passwordChangedAt`; nếu có và `payload.iat < floor(passwordChangedAt/1000)` ⇒ `401 UNAUTHENTICATED`. Hiện chưa có luồng đặt `password_changed_at` (đến P09) nên chưa đổi hành vi
### UI
- [x] P05b-5 Tách cấu hình sidebar thành dữ liệu theo vai trò (`features/admin/nav.ts`) đúng [[ui-screens-admin]] "Sidebar theo vai trò" (G-21). Mỗi mục có cờ `enabled` — **chỉ bật khi trang đích đã có** (tránh link chết): `Thống kê bài kiểm tra` (P06, chỉ TEACHER), `Sinh viên`/`Nhân sự` (P09/P09b, chỉ ADMIN)
- [x] P05b-6 A02 `CourseTable`: thêm link **Chi tiết** trước **Sửa · Xóa** (→ `/admin/courses/[courseId]`); kèm route khung sẵn sàng cho P06b ([[concept-course-student-monitoring]])
- [x] P05b-7 Cập nhật `AdminOnlyGuard` dùng cho nhóm NGƯỜI DÙNG (không đổi hành vi cũ)

## Khối B — Chủ đề (A09–A12) — ⚠️ chờ xác nhận Q-19…Q-22
Hiện A09 đã triển khai & test theo KB cũ (GV + Admin quản lý; modal; slug bất biến; xóa khi `courseCount = 0`). Mockup mới lệch ở bốn điểm (chi tiết ở [[OPEN_QUESTIONS]]). **Không đổi code cho tới khi Tech Lead chốt.**
- [ ] P05b-B1 (Q-19, mặc định **theo thiết kế**) GV **chỉ xem** chủ đề: BE `requireRole('ADMIN')` cho `POST/PATCH/PUT order/DELETE /admin/topics…`, giữ `GET` cho TEACHER+ADMIN; FE ẩn nút Thêm/Sửa/Xóa và vô hiệu công tắc cho TEACHER, hiện banner "Chỉ Quản trị viên được thêm, sửa, xóa hoặc bật/tắt chủ đề." (A12). Cập nhật test 403 cho TEACHER
- [ ] P05b-B2 (Q-22) Thay `TopicFormModal` bằng **drawer** "Thêm/Sửa chủ đề" (A10): Tên · Slug (**khóa khi sửa** nếu Q-20 giữ mặc định; có nút *Tạo lại từ tên* khi thêm) · Mô tả (≤ 300 ký tự, đếm ký tự) · Thứ tự hiển thị (số; trùng ⇒ đẩy các chủ đề sau xuống — FE tính `orderedIds` rồi `PUT /admin/topics/order`) · công tắc *Hiển thị ở CLIENT* · "Khóa học đang gắn: n"
- [ ] P05b-B3 (A11) Hộp thoại **Ẩn chủ đề đang có khóa** (xác nhận, nêu "n khóa học vẫn giữ chủ đề này"); hộp thoại **Xóa chủ đề đang dùng**: mặc định (Q-21 giữ) chỉ thông báo "Không thể xóa chủ đề đang dùng" + nút **Ẩn chủ đề**; nếu Q-21 được duyệt thêm lựa chọn *Chuyển các khóa sang chủ đề khác rồi xóa* (xem Q-21 để biết API)
- [ ] P05b-B4 Panel **Xem trước bộ lọc ở CLIENT** bên phải bảng (A09) và dòng "Đang ẩn: …"

## Checklist test tay (Tech Lead)
- [x] Đăng nhập CLIENT và ADMIN ⇒ `users.last_login_at` được ghi; đăng nhập sai không ghi
- [x] Sidebar TEACHER vs ADMIN đúng bảng; không có link chết (mục chưa có trang bị ẩn)
- [x] Hồi quy: toàn bộ luồng P01–P05 vẫn chạy (migration chỉ thêm cột nullable)
- [ ] (Khối B — chờ triển khai) TEACHER gọi `POST /admin/topics` ⇒ 403; TEACHER mở A09 thấy chế độ chỉ xem; ADMIN đầy đủ thao tác

## Rủi ro
Khối B đổi hành vi đã test của P04 ⇒ làm sau khi chốt Q-19…Q-22 và chạy lại checklist A09 của [[plan-phase-04-admin-content]].
