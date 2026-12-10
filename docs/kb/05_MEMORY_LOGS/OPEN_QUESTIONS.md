---
id: OPEN_QUESTIONS
title: OPEN_QUESTIONS — Câu hỏi cần người phụ trách xác nhận
type: log
status: living
tags: [questions, decisions, risks]
related: [adr-019-tiered-student-result-visibility, adr-020-split-staff-students-reset-password, adr-021-derived-learning-activity, plan-phase-05b-admin-ui-sync, delta-vs-thesis, PROGRESS, agent-rules, adr-010-unify-documents-into-ai-documents, adr-011-exam-retake-best-score, adr-013-exam-stats-owner-only, adr-022-remove-ai-rag, adr-023-exam-v2-soft-retire-history, plan-phase-11-remove-ai, plan-phase-12-exam-v2]
source: "Tổng hợp từ quá trình đọc Đồ án + UI"
updated: 2026-12-09
---
# Câu hỏi mở

Mỗi câu có **mặc định đang áp dụng** — Agent cứ làm theo mặc định cho đến khi có trả lời. Khi được trả lời: đổi `Trạng thái`, cập nhật tài liệu liên quan, ghi [[PROGRESS]].

| ID | Câu hỏi | Mặc định đang áp dụng | Ảnh hưởng nếu đổi | Tham chiếu | Trạng thái |
|---|---|---|---|---|---|
| Q-01 | Gộp `documents` vào `ai_documents`? | Gộp, thêm `lesson_id` | Schema + A03/A05 | [[adr-010-unify-documents-into-ai-documents]] | 🟡 mở |
| Q-02 | PDF của bài học có **tự động** thành nguồn cho AI? | Có (đúng §2.3.1.2 bước 4) | Upload bài PDF | [[concept-rag-ingestion]] | ⛔ hủy — AI/RAG bị gỡ ([[adr-022-remove-ai-rag]]) |
| Q-03 | Admin có xem được thống kê bài kiểm tra của khóa không do mình sở hữu? | Không (owner-only) | 1 hàm service + test | [[adr-013-exam-stats-owner-only]] | 🟡 mở — làm rõ một phần ở **Q-18** / ADR-019 |
| Q-04 | Làm lại bài kiểm tra: có giới hạn số lần? | Không giới hạn | cột `exams.max_attempts` | [[adr-011-exam-retake-best-score]] | 🟡 mở |
| Q-05 | Dashboard cho Giảng viên (phạm vi khóa của mình) có chấp nhận? | Có | `GET /admin/dashboard` scope | [[concept-admin-users-dashboard]] | 🟡 mở |
| Q-06 | `studentCode` (MSSV) bắt buộc khi đăng ký? Có kiểm định dạng theo trường? | Bắt buộc, 4–20 ký tự chữ-số | Form đăng ký, API | [[api-auth]] | 🟡 mở |
| Q-07 | Hoàn thành khóa có cần đậu bài kiểm tra cuối khóa? | Không, chỉ cần học hết bài đã xuất bản | công thức tiến độ | [[concept-enrollment-progress]] | 🟡 mở |
| Q-08 | Backend có cần ép hạn thời gian làm bài (server-side)? | Không (đồng hồ ở FE) | thêm bảng/cột `started_at` | [[concept-exam-lifecycle]] | 🟡 mở |
| Q-09 | Tài khoản Cloudinary có cho phát hành PDF công khai không? | Chưa rõ — **spike P00** | luồng RAG tải PDF | [[concept-file-storage]] | ✅ đóng — PDF bài học vẫn phát qua Cloudinary; không còn phụ thuộc RAG |
| Q-10 | Tên model Gemini (embedding + Flash) tại thời điểm triển khai & quota | điền env sau khi kiểm tra tài liệu Google | cấu hình RAG | [[adr-006-gemini-embedding-and-llm]] | ⛔ hủy — không còn dùng Gemini ([[adr-022-remove-ai-rag]]) |
| Q-11 | Có thêm cấp độ "Nâng cao" (UI chỉ có Nhập môn/Trung cấp)? | Có mã `ADVANCED` nhưng UI lọc ẩn nếu chưa có khóa | filter C03 | [[concept-course-structure]] | 🟡 mở |
| Q-12 | Các khoảng trống thiết kế G-01…G-16 — ai thiết kế bổ sung? | Dev dựng theo mô tả ở [[delta-vs-thesis]] §4, bám design system | Tech Lead chốt khi dùng thử | [[delta-vs-thesis]] | 🟡 mở |
| Q-13 | Phạm vi "không triển khai thực tế" trong Đồ án §1.3.1 vs mục tiêu code hiện tại | KB giả định **triển khai đầy đủ** | phạm vi báo cáo | [[delta-vs-thesis]] C-06 | 🟡 mở |
| Q-14 | PostgreSQL chạy bằng cách nào (cài trên máy hay Postgres đám mây)? | Đã dùng Postgres local cài trên máy | `DATABASE_URL`, test DB | [[architecture-deployment-env]] | ✅ đóng |
| Q-15 | `npx prisma init` (bản mới nhất) có sinh cấu trúc khác schema trong KB không (ví dụ `prisma.config.ts`)? | Đã xóa `prisma.config.ts`, dùng Prisma 6 classic (generator `prisma-client-js`) | Schema, scripts | [[database-prisma-schema]], [[adr-016-manual-type-sync]] | ✅ đóng |
| Q-16 | Quyền quản lý chủ đề: GV có được thêm/sửa/sắp xếp/bật-tắt chủ đề **dùng chung**? Ai được xóa? | GV + Admin quản lý; **xóa chỉ Admin** và chỉ khi không còn khóa dùng | `requireRole` ở `/admin/topics` | [[concept-topics]], [[api-admin-topics]] | 🟡 mở — mockup A12 đề xuất GV chỉ xem: xem **Q-19** |
| Q-17 | Chủ đề `is_active=false`: chỉ ẩn khỏi tile/bộ lọc hay ẩn luôn các khóa thuộc chủ đề? | Chỉ ẩn chủ đề; **khóa vẫn hiển thị** (không mất dữ liệu) | điều kiện `GET /courses`, đếm `courseCount` | [[concept-topics]], [[adr-018-dynamic-topics]] | 🟡 mở |
| Q-18 | Admin xem **tóm tắt kết quả theo SV** (điểm cao nhất, số lần nộp, Đạt/Chưa đạt) ở A14/A16/CSV dù không phải chủ khóa? (liên quan Q-03) | Có (tầng 1); thống kê theo bài A07 và từng câu A08 vẫn owner-only. Lưu ý A16 lộ điểm cao nhất theo bài ⇒ gần như tái tạo bảng A07 | mapper ẩn `examResults` với Admin không phải chủ | [[adr-019-tiered-student-result-visibility]], [[adr-013-exam-stats-owner-only]] | ✅ đóng |
| Q-19 | Chủ đề: GV **chỉ xem**, chỉ Admin thêm/sửa/sắp xếp/bật-tắt/xóa (mockup A12) thay vì Q-16? | Giữ ổn định quyền quản lý chủ đề đã test ở P04 (không bẻ gãy luồng hiện tại) | `requireRole` ở `/admin/topics`, UI A09 | [[plan-phase-05b-admin-ui-sync]] Khối B, [[concept-topics]] | ✅ đóng |
| Q-20 | Slug chủ đề có sửa được khi **sửa** (drawer A10 có cảnh báo "đổi slug làm đổi liên kết cũ")? | Không — giữ bất biến (ADR-018) | `PATCH /admin/topics` nhận `slug`; link `?topic=` cũ gãy | [[adr-018-dynamic-topics]] | ✅ đóng |
| Q-21 | Xóa chủ đề đang dùng bằng "chuyển các khóa sang chủ đề khác rồi xóa" (A11)? | Không — giữ `409 TOPIC_IN_USE`, UI gợi ý **Ẩn chủ đề** | thêm tham số + test | [[api-admin-topics]] | ✅ đóng |
| Q-22 | Form chủ đề dạng drawer: thêm "Thứ tự hiển thị" (số), mô tả ≤ 300 ký tự; **không thấy** Màu/Icon trong ảnh (bị cắt?) | Drawer gọn khớp mockup A10 nhưng giữ đủ trường/trạng thái bắt buộc | UI A09/A10; validate mô tả | [[ui-screens-admin]] | ✅ đóng |
| Q-23 | "Hoạt động" = hành động học tập, **không** tính đăng nhập; ngưỡng *Không hoạt động* 14 ngày; KPI A15 30 ngày; xem bài chưa hoàn thành không được tính | Như vậy | hằng số `INACTIVE_DAYS`/`ACTIVE_WINDOW_DAYS` | [[adr-021-derived-learning-activity]] | ✅ đóng |
| Q-24 | Đặt lại mật khẩu: mật khẩu tạm hiện một lần, không email, **không buộc đổi** (chưa có màn đổi mật khẩu), phiên cũ bị vô hiệu | Như vậy | thêm `must_change_password` + màn đổi mật khẩu CLIENT/ADMIN | [[adr-020-split-staff-students-reset-password]] | ✅ đóng |
| Q-25 | Sidebar: Admin **không** có *Thống kê bài kiểm tra* (suy từ mockup); Admin chủ khóa vào A07 qua A04/A13 | Như mockup | cấu hình sidebar | [[ui-screens-admin]] | ✅ đóng |
| Q-26 | GV xem hồ sơ SV **phạm vi khóa** (ẩn email/tài khoản/khóa khác); CSV bảng điểm theo khóa gồm cột từng bài, không email, theo bộ lọc | Như vậy | mapper, cột CSV | [[concept-student-management]], [[concept-course-student-monitoring]] | ✅ đóng |
| Q-27 | Tách API `/admin/staff` + `/admin/students…`, bỏ `GET/POST /admin/users`; Admin không tạo sinh viên; không đổi vai trò từ/sang STUDENT | Như vậy | hợp đồng P09 | [[adr-020-split-staff-students-reset-password]] | ✅ đóng |
| Q-28 | Trạng thái *module* (A13) suy ra từ bài học đã xuất bản, không thêm cột `modules.is_published` | Suy ra | thêm cột + UI A03 | [[concept-course-student-monitoring]] | ✅ đóng |
| Q-29 | Mỗi câu hỏi có **đúng 1** đáp án đúng hay cho nhiều đáp án đúng? | Đúng 1 (giữ cách chấm theo `answers.option_id`) | cách chấm, schema `Answer` | [[adr-023-exam-v2-soft-retire-history]] | ✅ đóng |
| Q-30 | Giữ tối đa 1 bài/module và 1 bài cuối khóa/khóa? | Giữ; ép bằng chỉ mục unique từng phần ở DB (`409 EXAM_DUPLICATE`) | migration `p12_exam_v2` | [[adr-023-exam-v2-soft-retire-history]] | ✅ đóng |
| Q-31 | Bảo toàn lịch sử khi sửa/gỡ câu hỏi: gỡ mềm hay snapshot JSON? | **Gỡ mềm** (`retired_at`, câu đã phơi bày bất biến; không đổi FK `answers`, không backfill, không tính lại điểm) | schema `Question`, A08/C09 | [[adr-023-exam-v2-soft-retire-history]] | ✅ đóng |
| Q-32 | Thay chỉ số AI: A01, A16, dòng thời gian, `lastActivityAt`? | A01 → "Lượt nộp bài kiểm tra"; A16 → "Bài kiểm tra đã làm"; bỏ `AI_QUESTION`; `lastActivityAt` còn 2 nguồn | DTO, dashboard, students, course-students | [[adr-022-remove-ai-rag]], [[adr-021-derived-learning-activity]] | ✅ đóng |
| Q-33 | Dọn DB: migration tiến hay reset/squash? | Migration tiến `p11_remove_ai`; kiểm `ai_documents.lesson_id IS NULL`; sao lưu `ai_documents`, `ai_messages` trước khi drop | DB dev hiện có | [[plan-phase-11-remove-ai]] | ✅ đóng |
| Q-34 | File KB về AI: xóa hay bia mộ? | Bia mộ (`status: cancelled`), 5 ADR → `superseded`; thêm ADR-022/023 | `kb_lint`, liên kết `PROGRESS` | [[adr-022-remove-ai-rag]] | ✅ đóng |
| Q-35 | Import JSON câu hỏi: dạng payload & giới hạn? | `{ "questions": [...] }`, `mode=append\|replace`, `dryRun`, tối đa 200 câu / 1 MB, bảng mã lỗi chi tiết | API A04 | [[api-admin-exams]] | ✅ đóng |
