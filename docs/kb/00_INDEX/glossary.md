---
id: glossary
title: Thuật ngữ (Glossary)
type: index
status: stable
tags: [glossary, terms]
related: [00_INDEX, concept-project-overview, concept-rag-overview, workflow-solo-dev]
source: "Đồ án + KB"
updated: 2026-12-05
---
# Thuật ngữ

| Thuật ngữ | Nghĩa trong dự án |
|---|---|
| **CLIENT / ADMIN** | Hai khu vực giao diện: người học / giảng viên-quản trị |
| **Owner (chủ khóa)** | Người dùng có `courses.teacher_id` = chính họ |
| **Portal (cổng)** | Trang đăng nhập riêng cho CLIENT và ADMIN ([[adr-009-separate-admin-login-portal]]) |
| **Enrollment (ghi danh)** | SV đăng ký học một khóa ([[concept-enrollment-progress]]) |
| **Attempt (lượt làm)** | Một lần nộp bài kiểm tra; có `attempt_no` ([[concept-exam-scoring-attempts]]) |
| **Best score** | Điểm cao nhất trong các lượt; là điểm ghi nhận của SV |
| **Passed (Đạt)** | `bestScore >= passScore` |
| **Completion rate** | Tỷ lệ hoàn thành: tùy ngữ cảnh khóa/bài kiểm tra ([[concept-exam-statistics]], [[concept-admin-users-dashboard]]) |
| **RAG** | Retrieval-Augmented Generation: truy xuất đoạn tài liệu rồi sinh câu trả lời ([[concept-rag-overview]]) |
| **Ingestion (nạp)** | PDF → trích văn bản → chunk → embedding → vector ([[concept-rag-ingestion]]) |
| **Chunk** | Đoạn văn bản ~1000 ký tự được vector hóa |
| **Embedding** | Vector số biểu diễn ngữ nghĩa của đoạn/câu hỏi |
| **Top-k** | Số đoạn gần nhất được lấy làm ngữ cảnh |
| **Grounding** | Ép AI chỉ trả lời từ ngữ cảnh; sentinel `__NOT_FOUND__` |
| **Source (nguồn)** | `{tài liệu, trang, đoạn trích}` kèm câu trả lời |
| **Contract-first** | Sửa tài liệu API → `backend/src/types/` → `./sync-types.sh` → code ([[api-contracts]]) |
| **Shared types** | `backend/src/types/` (nguồn: Zod schema, kiểu DTO, nhãn, `computeScore`, `seed-ids`) + bản copy `frontend/src/types/` ([[adr-016-manual-type-sync]]) |
| **sync-types.sh** | Script `cp` chép types backend → frontend; `--check` kiểm lệch |
| **Solo Dev 3 bước** | UI & Wire API → Backend → Tech Lead tự test ([[workflow-solo-dev]], [[adr-017-solo-dev-workflow]]) |
| **Wire** | Gắn UI vào API thật qua `services/http/` (không mock) |
| **Topic (chủ đề)** | Danh mục phân loại khóa học, bảng `topics` (name, slug, color, icon, `is_active`, `display_order`); 1 chủ đề – nhiều khóa ([[concept-topics]], [[adr-018-dynamic-topics]]) |
| **Slug** | Mã URL duy nhất, bất biến của chủ đề (`lap-trinh`), dùng để lọc `?topic=` |
| **Atomic note** | Ghi chú một chủ đề, ≤ 300 dòng, liên kết chéo ([[agent-rules]]) |
| **ADR** | Architecture Decision Record — thư mục `03_DECISIONS` |
| **DoD** | Definition of Done ([[definition-of-done]]) |
| **Seed-ids** | UUID cố định dùng cho seed DB ([[database-seed-data]]) |
| **Nhân sự (Staff)** | Tài khoản `TEACHER`/`ADMIN`; quản lý ở A06 ([[concept-admin-users-dashboard]]) |
| **Hành động học tập** | Hoàn thành bài · nộp bài kiểm tra · hỏi AI; nền của "hoạt động gần nhất" ([[adr-021-derived-learning-activity]]) |
| **LearningStatus** | Hoàn thành · Đang học · Không hoạt động (> 14 ngày) · Chưa bắt đầu ([[concept-course-student-monitoring]]) |
| **Hồ sơ phạm vi khóa** | Hồ sơ SV chỉ gồm dữ liệu của một khóa, dành cho GV chủ khóa (`scope = COURSE`) ([[concept-student-management]]) |
| **Mật khẩu tạm** | Mật khẩu ngẫu nhiên server sinh khi Admin đặt lại; hiện một lần ([[adr-020-split-staff-students-reset-password]]) |
| **Tầng kết quả** | 1 tóm tắt theo SV · 2 thống kê theo bài · 3 từng câu ([[adr-019-tiered-student-result-visibility]]) |
