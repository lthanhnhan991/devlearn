---
id: delta-vs-thesis
title: Lệch so với Đồ án — mâu thuẫn, bổ sung schema, giả định, khoảng trống UI
type: index
status: living
tags: [delta, conflicts, assumptions, ui-gaps]
related: [adr-019-tiered-student-result-visibility, adr-020-split-staff-students-reset-password, adr-021-derived-learning-activity, adr-018-dynamic-topics, concept-topics, 00_INDEX, OPEN_QUESTIONS, database-erd, ui-screens-client, ui-screens-admin, adr-010-unify-documents-into-ai-documents, adr-011-exam-retake-best-score, adr-013-exam-stats-owner-only, adr-022-remove-ai-rag, adr-023-exam-v2-soft-retire-history]
source: "Đối chiếu Đồ án (3 chương) × 27 ảnh thiết kế UI × 10 sơ đồ drawio; cập nhật 2026-12-05"
updated: 2026-12-09
---
# Lệch so với Đồ án

> **2026-12-09 — phạm vi đã thu hẹp ([[adr-022-remove-ai-rag]], [[adr-023-exam-v2-soft-retire-history]])**: toàn bộ AI/RAG bị bỏ (F4, UC07, UC11, UC15) và Bài kiểm tra nâng cấp lên 2–8 lựa chọn. Các mục C-02, D-02, D-04, U-10 (rate limit AI), U-11 (RAG), U-20 (nguồn "hỏi AI"), G-05, G-20 (tab *Tài liệu AI*) trong file này là **lịch sử** và không còn hiệu lực. Không sửa thêm file này (đóng băng).

**Đọc file này trước khi code.** Khi KB ≠ Đồ án, **KB thắng** (đã giải quyết có chủ đích). Câu hỏi cần người xác nhận: [[OPEN_QUESTIONS]].

## 1. Mâu thuẫn trong tài liệu nguồn (C)
| ID | Mâu thuẫn | Giải quyết |
|---|---|---|
| C-01 | §2.3.1.4: "mỗi SV chỉ nộp một lần" ↔ UC05 + schema `attempt_no` + UI "Lần làm": cho làm lại | Làm lại không giới hạn; "một lần" = mỗi lượt ([[adr-011-exam-retake-best-score]]) |
| C-02 | Mức vật lý có cả `documents` và `ai_documents` (cùng vai trò) | Gộp vào `ai_documents` ([[adr-010-unify-documents-into-ai-documents]]) |
| C-03 | Admin "kế thừa" quyền GV ↔ thống kê "chỉ GV phụ trách" + ghi chú UI A07 | Thống kê owner-only ([[adr-013-exam-stats-owner-only]]) |
| C-04 | UC04: nội dung ô "Tiền điều kiện" và "Hậu điều kiện" bị đảo | Dùng: Tiền ĐK = đã đăng nhập (SV) + đã ghi danh; Hậu ĐK = tiến độ được cập nhật |
| C-05 | §1.3.1 vừa đưa "tổ chức và quản lý bài kiểm tra trực tuyến" vào phạm vi, vừa loại "tổ chức thi trắc nghiệm trực tuyến" | Hiểu loại trừ = **thi có giám sát/chống gian lận**; trắc nghiệm tự chấm vẫn trong phạm vi |
| C-06 | §1.3.1: "không bao gồm lập trình triển khai thực tế" ↔ mục tiêu hiện tại là code | KB giả định triển khai đầy đủ ([[OPEN_QUESTIONS]] Q-13) |
| C-07 | UI A02 để "SQL cơ bản" là *Bản nháp* nhưng C08 SV đang học 70% khóa đó | Chỉ là dữ liệu minh họa; seed dùng PUBLISHED ([[database-seed-data]]) |
| C-08 | Sidebar ADMIN khác nhau giữa các màn (một số có "Thống kê bài kiểm tra", một số không) | Một sidebar thống nhất ([[ui-screens-admin]]) |
| C-09 | KB trước coi chủ đề là 4 mã cố định (`courses.topic`) ↔ Đồ án bản `_1` §3.1 có bảng `topics` + `courses.topic_id` | Theo Đồ án: **bảng `topics` động** ([[adr-018-dynamic-topics]]) |
| C-10 | A06 cũ "Người dùng" (cả SV, thêm SV có MSSV) ↔ mockup mới "Nhân sự" + A15/A16 "Sinh viên" | Tách `/admin/staff` và `/admin/students…`; Admin không tạo SV ([[adr-020-split-staff-students-reset-password]]) |
| C-11 | ADR-013 owner-only ↔ A14/A16 cho Admin xem điểm theo SV | Phân tầng quyền ([[adr-019-tiered-student-result-visibility]]) — chờ Q-18 |
| C-12 | Q-16/U-18 (GV quản lý chủ đề) ↔ mockup A12 (GV chỉ xem) | Q-19 — đề xuất theo thiết kế; chưa đổi code |
| C-13 | ADR-018/U-19 slug bất biến ↔ drawer A10 cho sửa slug | Q-20 — mặc định giữ bất biến |
| C-14 | KB: xóa chủ đề đang dùng ⇒ `409 TOPIC_IN_USE` ↔ A11 "chuyển khóa sang chủ đề khác rồi xóa" | Q-21 — mặc định giữ 409 |
| C-15 | Sidebar Teacher (có *Thống kê bài kiểm tra*) ↔ sidebar Admin mới (không có; thêm nhóm NGƯỜI DÙNG) | Sidebar theo vai trò ([[ui-screens-admin]]; Q-25) |
| C-16 | A13 hiển thị trạng thái *module* (Đã xuất bản/Bản nháp) nhưng bảng `modules` không có cột này | Suy ra từ bài học đã xuất bản (U-25, Q-28) |

## 2. Bổ sung schema so với Đồ án (D)
| ID | Thay đổi | Lý do |
|---|---|---|
| D-01 | `lessons.duration_seconds` | Thẻ khóa/chi tiết hiển thị "[n] giờ" nhưng Đồ án không có nguồn thời lượng |
| D-02 | `lessons.file_public_id`, `ai_documents.file_public_id` | Cần để xóa file Cloudinary |
| D-03 | `options.position` (0–3) | Giữ thứ tự A–D ổn định (UUID không có thứ tự) |
| D-04 | `ai_documents.lesson_id` (unique), `.error_message` | Gộp `documents`; hiển thị lý do lỗi |
| D-05 | `ai_messages.sources` (jsonb) | Hiển thị lại "Nguồn: tài liệu, trang" khi tải lịch sử |
| D-06 | CHECK + unique từng phần (`options_one_correct_per_question`) | Toàn vẹn dữ liệu đề thi |
| D-07 | `users.student_code` unique | MSSV hiển thị ở thống kê, tránh trùng |
| D-08 | `level` lưu **mã** (VarChar) | Đồng bộ nhãn ở một nơi (`labels.ts`); **chủ đề không còn là mã** — xem D-09/D-10 |
| D-09 | `topics.color`, `topics.icon` | Metadata hiển thị (màu thẻ/tile, icon); Đồ án chỉ có `name, slug, description, is_active, display_order` |
| D-10 | `topics.name` unique; `slug` varchar(100) unique; CHECK `color` dạng `#RRGGBB`; FK `courses.topic_id` **Restrict** | Chống trùng và chống mất dữ liệu khi xóa chủ đề |

| D-11 | `users.last_login_at` (nullable) | "Đăng nhập gần nhất" ở A06/A15/A16 ([[database-migration-user-activity]]) |
| D-12 | `users.password_changed_at` (nullable) | Vô hiệu JWT cũ sau khi Admin đặt lại mật khẩu |
| D-13 | `INDEX users(role)` | Lọc nhân sự/sinh viên |

## 3. Giả định khi Đồ án không nêu (U)
| ID | Giả định |
|---|---|
| U-01 | Cấp độ: mã `BEGINNER/INTERMEDIATE/ADVANCED`. Chủ đề **không còn mã cố định** (bảng `topics`, ADR-018); 4 chủ đề đầu là dữ liệu seed |
| U-02 | Đăng ký SV yêu cầu `studentCode` |
| U-03 | Tài khoản GV/Admin do Admin tạo (không đăng ký công khai) |
| U-04 | Dashboard hiển thị cả cho GV, phạm vi khóa của mình |
| U-05 | Tối đa 1 bài kiểm tra/module và 1 bài cuối khóa/khóa (kiểm ở service) |
| U-06 | Hoàn thành khóa = học hết bài đã xuất bản; không cần đậu kiểm tra |
| U-07 | Đồng hồ thi chạy ở FE; backend không ép hạn |
| U-08 | `averageScore` = trung bình điểm cao nhất mỗi SV |
| U-09 | Xuất bản khóa cần ≥ 1 bài đã xuất bản; chỉ xóa khóa chưa có ghi danh |
| U-10 | Rate limit: login 10/15′, register 5/giờ, AI 10/phút |
| U-11 | RAG: chunk 1000/150, top-k 5, ngưỡng 0.35 (chỉnh bằng env) |
| U-12 | SV thấy bài `OPEN`/`CLOSED`, không thấy `DRAFT`; `CLOSED` chỉ xem kết quả |
| U-13 | `passScore` mặc định 5.00 (thang 10) |
| U-14 | Câu bỏ trống không có bản ghi `answers` |
| U-15 | Mật khẩu ≥ 8 ký tự, có chữ + số; bcrypt cost 12 |
| U-16 | Câu hỏi: đúng 4 lựa chọn, đúng 1 đáp án đúng (UC10) |
| U-17 | Chủ đề `is_active=false`: chỉ ẩn khỏi tile/bộ lọc; **khóa thuộc chủ đề đó vẫn hiển thị** (Q-17) |
| U-18 | Quản lý chủ đề: GV + Admin thêm/sửa/sắp xếp/bật-tắt; **xóa chỉ Admin** và chỉ khi không còn khóa nào dùng (Q-16) |
| U-19 | `slug` chủ đề bất biến sau khi tạo; tile Trang chủ chỉ hiện chủ đề có khóa `PUBLISHED`, tối đa 8 |
| U-20 | "Hoạt động" = hành động học tập (hoàn thành bài, nộp bài kiểm tra, hỏi AI); không tính đăng nhập/ngày đăng ký ([[adr-021-derived-learning-activity]]) |
| U-21 | `Không hoạt động` = hành động cuối > 14 ngày (`INACTIVE_DAYS`); `Chưa bắt đầu` = chưa có hành động nào; `Hoàn thành` ưu tiên cao nhất |
| U-22 | KPI A15 "Hoạt động 30 ngày qua" dùng cùng định nghĩa hành động, cửa sổ 30 ngày |
| U-23 | Điểm TB của khóa (A13) = trung bình điểm cao nhất của mọi cặp (SV, bài); điểm TB của SV (A14/A16) = trung bình điểm cao nhất mỗi bài đã nộp |
| U-24 | Đặt lại mật khẩu = mật khẩu tạm sinh ngẫu nhiên hiện một lần; không email; không buộc đổi; vô hiệu phiên cũ |
| U-25 | Trạng thái module suy ra: `PUBLISHED` nếu ≥ 1 bài đã xuất bản |
| U-26 | CSV: UTF-8 BOM, áp dụng bộ lọc đang chọn, một cột mỗi bài kiểm tra (chỉ ở bảng điểm theo khóa), chống formula injection, không email ở CSV theo khóa |
| U-27 | GV chỉ xem hồ sơ SV **phạm vi khóa mình** (ẩn email, tài khoản, khóa khác) |
| U-28 | Admin không tạo sinh viên; SV tự đăng ký |

## 4. Khoảng trống thiết kế UI (G)
Dev dựng theo mô tả dưới, bám [[ui-design-system]]; Tech Lead chốt khi dùng thử ở phase tương ứng.
| ID | Màn | Thiếu | Đề xuất |
|---|---|---|---|
| G-01 | C01 | Form **Đăng ký** | Họ tên, MSSV, Email, Mật khẩu, Nhập lại mật khẩu; cùng thẻ, tab *Đăng ký* |
| G-02 | A02 | Form tạo/sửa khóa | Modal: Tên, Mô tả, Chủ đề (select từ `GET /admin/topics`), Cấp độ (select) |
| G-03 | A03 | Quản lý **module** | Nút "+ Thêm module", đổi tên inline, xóa (xác nhận), kéo-thả thứ tự |
| G-04 | A04 | Tạo bài kiểm tra + **trạng thái** | Nút "+ Tạo bài kiểm tra" (chọn module/cuối khóa); `ExamStatusControl` Nháp/Mở/Đóng |
| G-05 | A03/A04/A05 | Chọn **khóa** làm ngữ cảnh | Select khóa ở đầu trang, đồng bộ `?courseId=` |
| G-06 | A06 | Form thêm người dùng | Modal: Họ tên, Email, Mật khẩu tạm, Vai trò, MSSV (nếu SV) |
| G-07 | C09 | Trang xem lại đáp án của SV | `/my-results/[attemptId]` tái dùng `AttemptReview` |
| G-08 | C04/C05/C06 | Chỗ vào **bài kiểm tra** | Hàng "Kiểm tra Module N" cuối mỗi module ở accordion & sidebar học |
| G-09 | C04 | Nội dung tab **Tổng quan** | Hiển thị `description` + thông tin GV |
| G-10 | Tất cả | Trạng thái loading/empty/error/forbidden | Skeleton / `EmptyState` / `ErrorState` ([[architecture-frontend]]) |
| G-11 | A02, A05, A06, A07 | Phân trang | Component `Pagination` |
| G-12 | A01–A08 | Sidebar thống nhất | Xem C-08 |
| G-13 | A02 | Công tắc Xuất bản/Bản nháp | Hành động trong hàng hoặc trong modal sửa |
| G-14 | A02–A06 | Xác nhận xóa | `ConfirmDialog` |
| G-15 | CLIENT | Menu avatar (đăng xuất, kết quả) | Dropdown từ avatar "NA" |
| G-16 | C05 | Trình xem **PDF** | `<iframe>`/viewer; cảnh báo nếu không tải được |
| G-17 | A09 (mới) | Màn **Quản lý chủ đề** chưa có thiết kế | Bảng + modal như mô tả ở [[ui-screens-admin]] A09; thêm mục "Chủ đề" ở sidebar |
| G-18 | A13 tab *Nội dung* | Chưa có thiết kế | Cấu trúc chỉ đọc (tái dùng `/structure`) + nút Soạn bài học |
| G-19 | A06/A15/A16 | Modal kết quả đặt lại mật khẩu | `TempPasswordModal`: mật khẩu tạm một lần + Sao chép + cảnh báo |
| G-20 | A06 / A13 tab *Bài kiểm tra*, *Tài liệu AI* | Modal thêm nhân sự; nội dung hai tab | Modal: Họ tên, Email, Mật khẩu tạm, Vai trò Teacher/Admin; hai tab = danh sách gọn + link sang A04/A05 |
| G-21 | A01–A16 | Sidebar khác nhau theo vai trò | Cấu hình theo vai trò ([[ui-screens-admin]]) |
| G-22 | A13–A16 | Trạng thái loading/empty/error/forbidden | Như G-10 |
| G-23 | A13 | *Xem ở client* khi khóa `DRAFT` | Vô hiệu + tooltip "Khóa chưa xuất bản" |
| G-24 | A06 vs A15/A16 | Nhãn "Khóa" vs "Bị khóa" cho `LOCKED` | Theo từng mockup; thống nhất nhãn khi Tech Lead chốt |
| G-25 | A16 | Link xem chi tiết bài làm cho chủ khóa | Cột/link **Xem chi tiết** → A08 khi `canReviewAttempts` |
