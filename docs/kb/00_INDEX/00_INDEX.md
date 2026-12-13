---
id: 00_INDEX
title: 00_INDEX — Bản đồ Knowledge Base DevLearn (đọc file này đầu tiên)
type: index
status: living
tags: [index, map, start-here]
related: [concept-course-student-monitoring, concept-student-management, agent-rules, delta-vs-thesis, glossary, plan-00-overview, concept-project-overview, system-overview, api-contracts]
source: "KB DevLearn"
updated: 2026-12-13
---
# 00_INDEX — DevLearn Knowledge Base

**DevLearn** = nền tảng học tập & quản lý khóa học phát triển phần mềm (Khoa CNTT, ĐH Công nghệ Sài Gòn): Next.js + Express + PostgreSQL/Prisma (AI/RAG đã bỏ — [[adr-022-remove-ai-rag]]). Hai khu vực: **CLIENT** (sinh viên, 9 màn) và **ADMIN** (giảng viên/quản trị, 17 màn A00–A16).

> **Kiến trúc tài liệu**: thư mục phẳng theo chủ đề · ghi chú nguyên tử (≤ 300 dòng/file) · liên kết chéo `[[id]]` · frontmatter YAML. Kiểm tra bằng `python docs/kb/tools/kb_lint.py`.

## 1. Bắt đầu (mọi người, mọi Agent)
1. Đọc [[agent-rules]] — luật làm việc & cách ghi log.
2. Đọc [[delta-vs-thesis]] — nơi KB **khác** Đồ án (mâu thuẫn, giả định, khoảng trống UI). *KB thắng Đồ án.*
3. Xem [[PROGRESS]] — đang ở đâu; [[plan-00-overview]] — làm gì tiếp.
4. Tra thuật ngữ ở [[glossary]].

## 2. Đọc theo nhiệm vụ
| Bạn đang… | Đọc theo thứ tự |
|---|---|
| Dựng **UI một màn** | `plan-phase-XX` → [[ui-screens-client]] / [[ui-screens-admin]] → [[ui-design-system]] → [[architecture-frontend]] → [[coding-standards-frontend]] → [[workflow-solo-dev]] |
| Gọi API từ UI (`services/http`) | `api-*` của tính năng → [[api-contracts]] → [[error-handling-conventions]] → [[FILE_MAPPING]] |
| Viết **Backend** | `concept-*` → `api-*` → [[architecture-backend-layers]] → [[database-erd]] → [[coding-standards-backend]] → [[testing-strategy]] |
| Sửa **DB** | [[database-erd]] → [[database-prisma-schema]] → [[database-prisma-schema-exam-ai]] → [[delta-vs-thesis]] (mục D) |
| Làm **gỡ AI** (P11) | [[adr-022-remove-ai-rag]] → [[plan-phase-11-remove-ai]] → [[database-seed-data]] |
| Làm **Bài kiểm tra v2** (P12) | [[adr-023-exam-v2-soft-retire-history]] → [[plan-phase-12-exam-v2]] → [[concept-exam-lifecycle]] → [[concept-exam-scoring-attempts]] → [[api-admin-exams]] → [[api-exam-student]] → [[database-prisma-schema-exam-ai]] |
| Hiểu **quyền** | [[concept-roles-permissions]] → [[concept-auth]] → [[adr-013-exam-stats-owner-only]] → [[adr-019-tiered-student-result-visibility]] |
| Làm **Chi tiết khóa / SV của khóa** (A13–A14) | [[plan-phase-06b-admin-course-detail]] → [[concept-course-student-monitoring]] → [[api-admin-course-students]] → [[ui-screens-admin]] |
| Làm **Nhân sự / Sinh viên** (A06, A15–A16) | [[plan-phase-09-admin-dashboard-users]] / [[plan-phase-09b-admin-students]] → [[concept-student-management]] → [[api-admin-students]] → [[api-admin-users-dashboard]] |
| Hiểu **vì sao** | thư mục `03_DECISIONS` (ADR-001…023; 022–023 mới nhất; 003/005/006/010/012 `superseded`) |
| Kiểm **xong chưa** | [[definition-of-done]] → [[FILE_MAPPING]] / [[FILE_MAPPING_ADMIN]] |

## 3. Sự thật nhanh (đừng đoán — đã chốt)
| Chủ đề | Giá trị |
|---|---|
| Vai trò | `STUDENT`, `TEACHER`, `ADMIN` — hai cổng đăng nhập ([[adr-009-separate-admin-login-portal]]) |
| Auth | JWT trong cookie httpOnly `devlearn_token` ([[adr-008-jwt-httponly-cookie]]) |
| API | `/api/v1`, envelope `{data,meta}` / `{error:{code,message}}` ([[api-contracts]]) |
| Chấm điểm | `score = round(đúng/tổng×10, 2)`; Đạt ⇔ `bestScore ≥ passScore`; làm lại không giới hạn ([[concept-exam-scoring-attempts]]) |
| Upload | video ≤ 100 MB, PDF ≤ 10 MB (Cloudinary) ([[concept-file-storage]]) |
| Thống kê bài kiểm tra | **owner-only** ([[adr-013-exam-stats-owner-only]]); tóm tắt điểm theo SV mở cho Admin ([[adr-019-tiered-student-result-visibility]], đang `proposed`) |
| Hoạt động / trạng thái học tập | suy ra từ bảng sẵn có; `Không hoạt động` = > 14 ngày; không có bảng nhật ký ([[adr-021-derived-learning-activity]], [[concept-course-student-monitoring]]) |
| Người dùng (Admin) | **Nhân sự** `/admin/staff` + **Sinh viên** `/admin/students`; đặt lại mật khẩu = mật khẩu tạm hiện một lần ([[adr-020-split-staff-students-reset-password]]) |
| Trạng thái dự án | **P00–P12 ✅ Hoàn thành & Đã test** — P11 (gỡ AI/RAG) và P12 (Bài kiểm tra v2) đã được Tech Lead nghiệm thu ngày 2026-12-13 ([[plan-00-overview]], [[PROGRESS]]) |
| Chủ đề khóa học | Bảng `topics` **động** (1 chủ đề – nhiều khóa); lọc bằng `slug`; ẩn = `is_active=false` nhưng khóa vẫn hiển thị ([[concept-topics]], [[adr-018-dynamic-topics]]) |
| Quy trình | UI & Wire API → Backend → Tech Lead tự test; **không mock**; Agent không chạy lint/typecheck/test, không in code ra chat ([[workflow-solo-dev]], [[agent-rules]]) |
| Cấu trúc repo | `backend/` · `frontend/` · `docs/` — **chỉ npm, không monorepo, không Docker** ([[adr-016-manual-type-sync]], [[architecture-repo-structure]]) |
| Kiểu dùng chung | nguồn `backend/src/types/` → `./sync-types.sh` → bản copy `frontend/src/types/` (không sửa tay) ([[agent-rules]] §2b) |
| Cấm | `any`, `@ts-ignore`, hex tự do, Prisma ngoài repository ([[coding-standards]]) |

## 4. Bản đồ tệp (tự sinh — chạy `python docs/kb/tools/build_index.py` sau khi đổi KB)
<!-- AUTO:START -->
### `00_INDEX/` — Bản đồ & đọc trước
- [[delta-vs-thesis]] — Lệch so với Đồ án — mâu thuẫn, bổ sung schema, giả định, khoảng trống UI
- [[glossary]] — Thuật ngữ (Glossary)

### `01_CONCEPTS/` — Khái niệm nghiệp vụ
- [[concept-admin-users-dashboard]] — Quản lý nhân sự & Dashboard (F5, UC13, UC14)
- [[concept-auth]] — Xác thực (Auth) — đăng ký, đăng nhập, phiên
- [[concept-course-structure]] — Cấu trúc khóa học (Course → Module → Lesson)
- [[concept-course-student-monitoring]] — Theo dõi sinh viên theo khóa — Chi tiết khóa (A13), SV đã đăng ký (A14) & định nghĩa chỉ số học tập
- [[concept-enrollment-progress]] — Ghi danh & Tiến độ học tập
- [[concept-exam-lifecycle]] — Vòng đời bài kiểm tra trắc nghiệm
- [[concept-exam-scoring-attempts]] — Chấm điểm tự động & Lượt làm bài (Attempts)
- [[concept-exam-statistics]] — Thống kê bài kiểm tra (F3.5, UC12)
- [[concept-file-storage]] — Lưu trữ file (Cloudinary) & Giới hạn upload
- [[concept-project-overview]] — Tổng quan dự án DevLearn
- [[concept-roles-permissions]] — Vai trò & Ma trận phân quyền (RBAC)
- [[concept-student-management]] — Quản lý sinh viên (A15) & Hồ sơ học tập (A16) — Admin
- [[concept-topics]] — Chủ đề khóa học động (topics)
- ⛔ Đã hủy (bia mộ, ADR-022): [[concept-rag-ingestion]] · [[concept-rag-overview]] · [[concept-rag-query]]

### `02_ARCHITECTURE/` — Kiến trúc · CSDL · API · UI
- [[api-admin-content]] — API — Admin: Module, bài học, upload
- [[api-admin-course-students]] — API — Admin: Chi tiết khóa & Sinh viên của khóa (A13, A14, xuất bảng điểm CSV)
- [[api-admin-courses]] — API — Admin: Quản lý khóa học
- [[api-admin-exam-stats]] — API — Admin: Thống kê bài kiểm tra (owner-only)
- [[api-admin-exams]] — API — Admin: Bài kiểm tra & câu hỏi
- [[api-admin-students]] — API — Admin: Quản lý sinh viên & Hồ sơ học tập (A15, A16)
- [[api-admin-topics]] — API — Admin: Quản lý chủ đề (topics)
- [[api-admin-users-dashboard]] — API — Admin: Người dùng & Dashboard
- [[api-auth]] — API — Auth (đăng ký, đăng nhập, phiên)
- [[api-catalog]] — API — Danh mục khóa học công khai & Ghi danh
- [[api-contracts]] — API Contracts — Quy ước chung, mã lỗi, DTO dùng chung, chỉ mục endpoint
- [[api-exam-student]] — API — Làm bài kiểm tra & Kết quả (phía SV)
- [[api-learning]] — API — Học tập, tiến độ, Khóa học của tôi
- [[architecture-backend-layers]] — Backend — Kiến trúc phân lớp (Express)
- [[architecture-deployment-env]] — Chạy cục bộ (không Docker) & Biến môi trường
- [[architecture-frontend]] — Frontend — Next.js App Router, state, guard, services
- [[architecture-repo-structure]] — Cấu trúc thư mục dự án (3 dự án độc lập) & quy ước
- [[database-erd]] — Database — ERD, ràng buộc, chỉ mục
- [[database-migration-topics]] — Migration `p02b_topics` — chuyển courses.topic (mã) sang topics + topic_id
- [[database-migration-user-activity]] — Migration `p05b_user_activity` — users.last_login_at, users.password_changed_at, chỉ mục role
- [[database-prisma-schema-exam-ai]] — Prisma schema (2/2) — bài kiểm tra, câu hỏi, lượt làm
- [[database-prisma-schema]] — Prisma schema (1/2) — enum, người dùng, khóa học, tiến độ
- [[database-seed-data]] — Dữ liệu seed & ID cố định (nguồn dữ liệu mẫu duy nhất)
- [[system-overview]] — Kiến trúc tổng thể — luồng đi của 3 dịch vụ
- [[ui-design-system]] — Design system — màu, kiểu chữ, component (rút từ file thiết kế)
- [[ui-screens-admin]] — Đặc tả màn hình ADMIN (A00–A16)
- [[ui-screens-client]] — Đặc tả màn hình CLIENT (C01–C09)
- ⛔ Đã hủy (bia mộ, ADR-022): [[api-admin-ai-docs]] · [[api-ai-chat]] · [[api-internal-rag]] · [[architecture-rag-service]]

### `03_DECISIONS/` — Quyết định kỹ thuật (ADR)
- [[adr-001-nextjs-app-router]] — ADR-001 — Next.js (App Router) + TypeScript + Tailwind cho Frontend
- [[adr-002-express-layered-backend]] — ADR-002 — Express + TypeScript, kiến trúc phân lớp
- [[adr-003-fastapi-separate-rag-service]] — ADR-003 — Dịch vụ RAG riêng bằng Python/FastAPI
- [[adr-004-postgres-prisma]] — ADR-004 — PostgreSQL + Prisma
- [[adr-005-chromadb-embedded]] — ADR-005 — ChromaDB nhúng trong dịch vụ RAG
- [[adr-006-gemini-embedding-and-llm]] — ADR-006 — Gemini cho embedding và sinh câu trả lời
- [[adr-007-cloudinary-storage]] — ADR-007 — Cloudinary lưu video & PDF
- [[adr-008-jwt-httponly-cookie]] — ADR-008 — JWT lưu ở cookie httpOnly
- [[adr-009-separate-admin-login-portal]] — ADR-009 — Hai cổng đăng nhập: CLIENT và ADMIN
- [[adr-010-unify-documents-into-ai-documents]] — ADR-010 — Gộp bảng documents vào ai_documents
- [[adr-011-exam-retake-best-score]] — ADR-011 — Làm lại bài kiểm tra, ghi nhận điểm cao nhất
- [[adr-012-rag-async-ingest-callback]] — ADR-012 — Nạp tài liệu bất đồng bộ + callback
- [[adr-013-exam-stats-owner-only]] — ADR-013 — Thống kê bài kiểm tra chỉ dành cho chủ khóa
- [[adr-014-monorepo-shared-contracts]] — ADR-014 — Monorepo pnpm + package contracts dùng chung (ĐÃ BỊ THAY THẾ bởi ADR-016)
- [[adr-016-manual-type-sync]] — ADR-016 — Đơn giản hóa: npm + 3 thư mục độc lập + đồng bộ types thủ công
- [[adr-017-solo-dev-workflow]] — ADR-017 — Solo Dev: bỏ mock, bỏ Review, Agent không tự test
- [[adr-018-dynamic-topics]] — ADR-018 — Chủ đề động (bảng `topics`) thay cho chủ đề cố định
- [[adr-019-tiered-student-result-visibility]] — ADR-019 — Phân tầng quyền xem kết quả học tập (tóm tắt theo SV mở cho Admin; thống kê bài & từng câu giữ owner-only)
- [[adr-020-split-staff-students-reset-password]] — ADR-020 — Tách quản trị người dùng thành Nhân sự và Sinh viên; đặt lại mật khẩu bằng mật khẩu tạm
- [[adr-021-derived-learning-activity]] — ADR-021 — "Hoạt động" học tập suy ra từ bảng sẵn có (không có bảng nhật ký); chỉ thêm users.last_login_at
- [[adr-022-remove-ai-rag]] — ADR-022 — Gỡ hoàn toàn AI/RAG khỏi sản phẩm
- [[adr-023-exam-v2-soft-retire-history]] — ADR-023 — Bài kiểm tra v2: 2–8 lựa chọn, sửa/gỡ câu hỏi bằng gỡ mềm (giữ lịch sử), import JSON, ràng buộc module_id ở DB

### `04_RULES_WORKFLOWS/` — Luật & quy trình
- [[agent-rules]] — Luật làm việc cho AI Agent (Solo Dev)
- [[coding-standards-backend]] — Luật code Backend (Express, Prisma, zod)
- [[coding-standards-frontend]] — Luật code Frontend (Next.js, Tailwind, services/http)
- [[coding-standards]] — Luật code chung (TypeScript strict, không any, Tailwind…)
- [[definition-of-done]] — Definition of Done (Solo Dev)
- [[error-handling-conventions]] — Quy ước xử lý lỗi (BE ↔ FE)
- [[git-workflow]] — Quy trình Git & Commit (Solo Dev)
- [[testing-strategy]] — Chiến lược kiểm thử (Tech Lead tự test)
- [[workflow-solo-dev]] — Quy trình Solo Dev — 3 bước (UI & Wire → Backend → Tech Lead test)
- ⛔ Đã hủy (bia mộ, ADR-022): [[coding-standards-rag-python]]

### `05_MEMORY_LOGS/` — Bộ nhớ làm việc
- [[FILE_MAPPING]] — FILE_MAPPING — Tính năng → UI → API → Backend (CLIENT + hạ tầng)
- [[FILE_MAPPING_ADMIN]] — FILE_MAPPING — ADMIN (Giảng viên/Quản trị)
- [[OPEN_QUESTIONS]] — OPEN_QUESTIONS — Câu hỏi cần người phụ trách xác nhận
- [[PROGRESS]] — PROGRESS — Nhật ký làm việc & bảng tiến độ phase

### `06_EXECUTION_PLAN/` — Kế hoạch thực thi
- [[plan-00-overview]] — Kế hoạch thực thi — Tổng quan, phụ thuộc, làn song song
- [[plan-phase-00-foundation]] — Phase 00 — Nền móng (npm, 3 dự án độc lập) & spike rủi ro
- [[plan-phase-01-auth]] — Phase 01 — Xác thực & phân quyền (UC01, UC02) — ĐÃ HOÀN THÀNH
- [[plan-phase-02-course-catalog]] — Phase 02 — Danh mục khóa học & ghi danh (UC03)
- [[plan-phase-03-learning-progress]] — Phase 03 — Học tập & theo dõi tiến độ (UC04)
- [[plan-phase-04-admin-content]] — Phase 04 — Admin: quản lý khóa học, chủ đề & soạn bài + upload (UC08, UC09)
- [[plan-phase-05-exam-student]] — Phase 05 — Làm bài kiểm tra & Kết quả (SV) (UC05, UC06, UC16)
- [[plan-phase-05b-admin-ui-sync]] — Phase 05b — Đồng bộ nền tảng Admin theo mockup mới (sidebar theo vai trò, migration hoạt động người dùng, chủ đề A09–A12)
- [[plan-phase-06-exam-admin-stats]] — Phase 06 — Admin: bài kiểm tra, câu hỏi & thống kê (UC10, UC12)
- [[plan-phase-06b-admin-course-detail]] — Phase 06b — Admin: Chi tiết khóa học & Sinh viên của khóa (A13, A14) + xuất bảng điểm CSV
- [[plan-phase-09-admin-dashboard-users]] — Phase 09 — Dashboard & Quản lý nhân sự (UC13, UC14)
- [[plan-phase-09b-admin-students]] — Phase 09b — Admin: Quản lý sinh viên & Hồ sơ học tập (A15, A16) + hồ sơ phạm vi khóa
- [[plan-phase-10-hardening-release]] — Phase 10 — Hoàn thiện, bảo mật & chuẩn bị demo
- [[plan-phase-11-remove-ai]] — Phase 11 — Gỡ hoàn toàn AI/RAG (code, DB, UI, vận hành)
- [[plan-phase-12-exam-v2]] — Phase 12 — Bài kiểm tra v2 (2–8 lựa chọn, sửa/gỡ giữ lịch sử, import JSON, ràng buộc module_id)
- ⛔ Đã hủy (bia mộ, ADR-022): [[plan-phase-07-rag-service]] · [[plan-phase-08-ai-chat-and-docs]]
<!-- AUTO:END -->

## 5. Nguồn gốc
Tổng hợp từ: Đồ án chuyên ngành (Chương 1–3), 27 ảnh thiết kế UI (`docs/design`: CLIENT 10 + ADMIN 17), 10 sơ đồ drawio + use case tổng quát (`Tai_lieu_so_do`).
