---
id: OPEN_QUESTIONS
title: OPEN_QUESTIONS — Câu hỏi cần người phụ trách xác nhận
type: log
status: living
tags: [questions, decisions, risks]
related: [adr-019-tiered-student-result-visibility, adr-020-split-staff-students-reset-password, adr-021-derived-learning-activity, plan-phase-05b-admin-ui-sync, delta-vs-thesis, PROGRESS, agent-rules, adr-010-unify-documents-into-ai-documents, adr-011-exam-retake-best-score, adr-013-exam-stats-owner-only]
source: "Tổng hợp từ quá trình đọc Đồ án + UI"
updated: 2026-12-05
---
# Câu hỏi mở

Mỗi câu có **mặc định đang áp dụng** — Agent cứ làm theo mặc định cho đến khi có trả lời. Khi được trả lời: đổi `Trạng thái`, cập nhật tài liệu liên quan, ghi [[PROGRESS]].

| ID | Câu hỏi | Mặc định đang áp dụng | Ảnh hưởng nếu đổi | Tham chiếu | Trạng thái |
|---|---|---|---|---|---|
| Q-01 | Gộp `documents` vào `ai_documents`? | Gộp, thêm `lesson_id` | Schema + A03/A05 | [[adr-010-unify-documents-into-ai-documents]] | 🟡 mở |
| Q-02 | PDF của bài học có **tự động** thành nguồn cho AI? | Có (đúng §2.3.1.2 bước 4) | Upload bài PDF | [[concept-rag-ingestion]] | 🟡 mở |
| Q-03 | Admin có xem được thống kê bài kiểm tra của khóa không do mình sở hữu? | Không (owner-only) | 1 hàm service + test | [[adr-013-exam-stats-owner-only]] | 🟡 mở — làm rõ một phần ở **Q-18** / ADR-019 |
| Q-04 | Làm lại bài kiểm tra: có giới hạn số lần? | Không giới hạn | cột `exams.max_attempts` | [[adr-011-exam-retake-best-score]] | 🟡 mở |
| Q-05 | Dashboard cho Giảng viên (phạm vi khóa của mình) có chấp nhận? | Có | `GET /admin/dashboard` scope | [[concept-admin-users-dashboard]] | 🟡 mở |
| Q-06 | `studentCode` (MSSV) bắt buộc khi đăng ký? Có kiểm định dạng theo trường? | Bắt buộc, 4–20 ký tự chữ-số | Form đăng ký, API | [[api-auth]] | 🟡 mở |
| Q-07 | Hoàn thành khóa có cần đậu bài kiểm tra cuối khóa? | Không, chỉ cần học hết bài đã xuất bản | công thức tiến độ | [[concept-enrollment-progress]] | 🟡 mở |
| Q-08 | Backend có cần ép hạn thời gian làm bài (server-side)? | Không (đồng hồ ở FE) | thêm bảng/cột `started_at` | [[concept-exam-lifecycle]] | 🟡 mở |
| Q-09 | Tài khoản Cloudinary có cho phát hành PDF công khai không? | Chưa rõ — **spike P00** | luồng RAG tải PDF | [[concept-file-storage]] | 🟡 mở |
| Q-10 | Tên model Gemini (embedding + Flash) tại thời điểm triển khai & quota | điền env sau khi kiểm tra tài liệu Google | cấu hình RAG | [[adr-006-gemini-embedding-and-llm]] | 🟡 mở |
| Q-11 | Có thêm cấp độ "Nâng cao" (UI chỉ có Nhập môn/Trung cấp)? | Có mã `ADVANCED` nhưng UI lọc ẩn nếu chưa có khóa | filter C03 | [[concept-course-structure]] | 🟡 mở |
| Q-12 | Các khoảng trống thiết kế G-01…G-16 — ai thiết kế bổ sung? | Dev dựng theo mô tả ở [[delta-vs-thesis]] §4, bám design system | Tech Lead chốt khi dùng thử | [[delta-vs-thesis]] | 🟡 mở |
| Q-13 | Phạm vi "không triển khai thực tế" trong Đồ án §1.3.1 vs mục tiêu code hiện tại | KB giả định **triển khai đầy đủ** | phạm vi báo cáo | [[delta-vs-thesis]] C-06 | 🟡 mở |
| Q-14 | PostgreSQL chạy bằng cách nào (cài trên máy hay Postgres đám mây)? | Đã dùng Postgres local cài trên máy | `DATABASE_URL`, test DB | [[architecture-deployment-env]] | ✅ đóng |
| Q-15 | `npx prisma init` (bản mới nhất) có sinh cấu trúc khác schema trong KB không (ví dụ `prisma.config.ts`)? | Đã xóa `prisma.config.ts`, dùng Prisma 6 classic (generator `prisma-client-js`) | Schema, scripts | [[database-prisma-schema]], [[adr-016-manual-type-sync]] | ✅ đóng |
| Q-16 | Quyền quản lý chủ đề: GV có được thêm/sửa/sắp xếp/bật-tắt chủ đề **dùng chung**? Ai được xóa? | GV + Admin quản lý; **xóa chỉ Admin** và chỉ khi không còn khóa dùng | `requireRole` ở `/admin/topics` | [[concept-topics]], [[api-admin-topics]] | 🟡 mở — mockup A12 đề xuất GV chỉ xem: xem **Q-19** |
| Q-17 | Chủ đề `is_active=false`: chỉ ẩn khỏi tile/bộ lọc hay ẩn luôn các khóa thuộc chủ đề? | Chỉ ẩn chủ đề; **khóa vẫn hiển thị** (không mất dữ liệu) | điều kiện `GET /courses`, đếm `courseCount` | [[concept-topics]], [[adr-018-dynamic-topics]] | 🟡 mở |
| Q-18 | Admin xem **tóm tắt kết quả theo SV** (điểm cao nhất, số lần nộp, Đạt/Chưa đạt) ở A14/A16/CSV dù không phải chủ khóa? (liên quan Q-03) | Có (tầng 1); thống kê theo bài A07 và từng câu A08 vẫn owner-only. Lưu ý A16 lộ điểm cao nhất theo bài ⇒ gần như tái tạo bảng A07 | mapper ẩn `examResults` với Admin không phải chủ | [[adr-019-tiered-student-result-visibility]], [[adr-013-exam-stats-owner-only]] | 🟡 mở |
| Q-19 | Chủ đề: GV **chỉ xem**, chỉ Admin thêm/sửa/sắp xếp/bật-tắt/xóa (mockup A12) thay vì Q-16? | Theo thiết kế (GV chỉ xem) — **chưa đổi code P04 cho tới khi xác nhận** | `requireRole` ở `/admin/topics`, UI A09, test 403 | [[plan-phase-05b-admin-ui-sync]] Khối B, [[concept-topics]] | 🟡 mở |
| Q-20 | Slug chủ đề có sửa được khi **sửa** (drawer A10 có cảnh báo "đổi slug làm đổi liên kết cũ")? | Không — giữ bất biến (ADR-018) | `PATCH /admin/topics` nhận `slug`; link `?topic=` cũ gãy | [[adr-018-dynamic-topics]] | 🟡 mở |
| Q-21 | Xóa chủ đề đang dùng bằng "chuyển các khóa sang chủ đề khác rồi xóa" (A11)? | Không — giữ `409 TOPIC_IN_USE`, UI gợi ý **Ẩn chủ đề**. Nếu duyệt: `DELETE /admin/topics/:id?reassignTo=<topicId>` (chủ đề đích đang hoạt động, một transaction, `409 TOPIC_INACTIVE` nếu đích ẩn) | thêm tham số + test | [[api-admin-topics]] | 🟡 mở |
| Q-22 | Form chủ đề dạng drawer: thêm "Thứ tự hiển thị" (số), mô tả ≤ 300 ký tự; **không thấy** Màu/Icon trong ảnh (bị cắt?) | Drawer; giữ Màu/Icon tùy chọn; mô tả ≤ 300; thứ tự dùng `PUT /order` | UI A09/A10; validate mô tả | [[ui-screens-admin]] | 🟡 mở |
| Q-23 | "Hoạt động" = hành động học tập, **không** tính đăng nhập; ngưỡng *Không hoạt động* 14 ngày; KPI A15 30 ngày; xem bài chưa hoàn thành không được tính | Như vậy | hằng số `INACTIVE_DAYS`/`ACTIVE_WINDOW_DAYS`; có thể cần ghi nhận "xem bài" | [[adr-021-derived-learning-activity]] | 🟡 mở |
| Q-24 | Đặt lại mật khẩu: mật khẩu tạm hiện một lần, không email, **không buộc đổi** (chưa có màn đổi mật khẩu), phiên cũ bị vô hiệu | Như vậy | thêm `must_change_password` + màn đổi mật khẩu CLIENT/ADMIN | [[adr-020-split-staff-students-reset-password]] | 🟡 mở |
| Q-25 | Sidebar: Admin **không** có *Thống kê bài kiểm tra* (suy từ mockup); Admin chủ khóa vào A07 qua A04/A13 | Như mockup | cấu hình sidebar | [[ui-screens-admin]] | 🟡 mở |
| Q-26 | GV xem hồ sơ SV **phạm vi khóa** (ẩn email/tài khoản/khóa khác); CSV bảng điểm theo khóa gồm cột từng bài, không email, theo bộ lọc | Như vậy | mapper, cột CSV | [[concept-student-management]], [[concept-course-student-monitoring]] | 🟡 mở |
| Q-27 | Tách API `/admin/staff` + `/admin/students…`, bỏ `GET/POST /admin/users`; Admin không tạo sinh viên; không đổi vai trò từ/sang STUDENT | Như vậy | hợp đồng P09 | [[adr-020-split-staff-students-reset-password]] | 🟡 mở |
| Q-28 | Trạng thái *module* (A13) suy ra từ bài học đã xuất bản, không thêm cột `modules.is_published` | Suy ra | thêm cột + UI A03 | [[concept-course-student-monitoring]] | 🟡 mở |
