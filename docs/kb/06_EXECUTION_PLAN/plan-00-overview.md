---
id: plan-00-overview
title: Kế hoạch thực thi — Tổng quan, phụ thuộc, làn song song
type: plan
status: living
tags: [plan, roadmap, phases, dependencies]
related: [adr-018-dynamic-topics, plan-phase-05b-admin-ui-sync, plan-phase-06b-admin-course-detail, plan-phase-09b-admin-students, adr-019-tiered-student-result-visibility, adr-020-split-staff-students-reset-password, adr-021-derived-learning-activity, PROGRESS, workflow-solo-dev, adr-017-solo-dev-workflow, agent-rules, plan-phase-00-foundation, plan-phase-10-hardening-release]
source: "Phân tích khối lượng: 27 ảnh thiết kế (CLIENT 10 + ADMIN 17), ~80 endpoint, 1 dịch vụ RAG; cập nhật 2026-12-05"
updated: 2026-12-05
---
# Kế hoạch thực thi

## Cách chia
Dự án chia theo **lát cắt dọc nghiệp vụ** (mỗi phase = một nhóm màn + API + BE), không chia theo tầng. Mỗi phase chạy 3 bước của [[workflow-solo-dev]]: **1. Code UI & Wire API → 2. Code Backend (+DB) → 3. Tech Lead tự test**. RAG (Python) là làn riêng, độc lập UI.

### Trạng thái tại 2026-12-05
**P00 → P05 ✅ đã hoàn thành & Tech Lead đã test.** Việc còn lại: **P05b → P06 → P06b → P07 → P08 → P09 → P09b → P10** (P07 chạy song song được). Đợt cập nhật này chỉ **bổ sung** theo mockup mới (ADMIN·02, 06, 13–16; ghi nhận lệch ở A09–A12) — không đổi phạm vi P00–P05. Tiền tố `b` nghĩa là phase **chèn thêm** (như P02b), giữ nguyên mã phase cũ để không gãy liên kết/lịch sử.

| Phase | Tên | Màn | Endpoint (số) | Cỡ |
|---|---|---|---|---|
| [[plan-phase-00-foundation]] | Nền móng & spike rủi ro | — | health | M |
| [[plan-phase-01-auth]] | Xác thực & phân quyền | C01, A00 | 5 | S |
| [[plan-phase-02-course-catalog]] | Danh mục & ghi danh (+ P02b: chủ đề động) | C02, C03, C04 | 5 | M |
| [[plan-phase-03-learning-progress]] | Học tập & tiến độ | C05, C08 | 5 | M |
| [[plan-phase-04-admin-content]] | Admin: khóa học, chủ đề & soạn bài + upload | A02, A03, A09 | 22 | L |
| [[plan-phase-05-exam-student]] | Làm bài & kết quả (SV) | C06, C09 | 5 | M |
| [[plan-phase-05b-admin-ui-sync]] | **Đồng bộ nền tảng Admin** (sidebar theo vai trò, migration `last_login_at`/`password_changed_at`; chủ đề A09–A12 *có điều kiện*) | A02 (nút Chi tiết), A09–A12 | 0 (+ sửa 5 topics nếu Q-19) | S |
| [[plan-phase-06-exam-admin-stats]] | Admin: bài kiểm tra & thống kê | A04, A07, A08 | 13 | L |
| [[plan-phase-06b-admin-course-detail]] | **Chi tiết khóa & SV của khóa** + xuất bảng điểm CSV | A13, A14 | 3 | M |
| [[plan-phase-07-rag-service]] | Dịch vụ RAG (Python) | — | 5 nội bộ | L |
| [[plan-phase-08-ai-chat-and-docs]] | Tài liệu AI + Chat AI | A05, C07 | 7 + callback | L |
| [[plan-phase-09-admin-dashboard-users]] | Dashboard & **Nhân sự** (+ đặt lại mật khẩu) | A01, A06 | 5 | S→M |
| [[plan-phase-09b-admin-students]] | **Quản lý sinh viên & Hồ sơ** (+ hồ sơ phạm vi khóa) | A15, A16 | 5 | M |
| [[plan-phase-10-hardening-release]] | Hoàn thiện, bảo mật, demo | — | — | M |

**Chủ đề động ([[adr-018-dynamic-topics]], 2026-11-21)**: DB + `GET /topics` + chỉnh Client làm ở **P02b** (mục `P02-T`); CRUD chủ đề ở **P04** (màn A09). Tổng endpoint công khai: 60 → 66.

**Mockup mới (2026-12-05)**: P06b +3 (`overview`, `students`, `students/export`) · P09: `GET/POST /admin/staff`, `PATCH /admin/users/:id`, `POST …/reset-password` thay `GET/POST/PATCH /admin/users` (ròng +1) · P09b +5 (`students/summary|list|export|:id` + hồ sơ phạm vi khóa). Tổng ≈ **66 → 75**. Chi tiết: [[api-contracts]] §4.

Cỡ: S ≈ 1–2 ngày · M ≈ 3–5 ngày · L ≈ 5–8 ngày (một dev, tham khảo, hiệu chỉnh sau Phase 01).

## Đồ thị phụ thuộc
```mermaid
flowchart LR
  P00 --> P01 --> P02 --> P03
  P02 --> P04
  P03 --> P05
  P04 --> P05
  P05 --> P05b --> P06
  P04 --> P06
  P06 --> P06b
  P05b --> P06b
  P00 --> P07
  P04 --> P08
  P07 --> P08
  P06b --> P09
  P08 --> P09
  P09 --> P09b
  P06b --> P09b
  P08 --> P09b
  P09b --> P10
```

P07 (RAG) không có UI nên có thể làm xen kẽ khi cần.

## Cột mốc demo
| M | Sau phase | Có thể trình diễn |
|---|---|---|
| M1 | P03 | SV đăng ký → duyệt → học → tiến độ (GV tạo bằng seed) |
| M2 | P06 | GV soạn khóa + đề; SV thi; GV xem thống kê |
| M2b | P06b | Admin/GV xem Chi tiết khóa: tổng quan, SV đã đăng ký, xuất bảng điểm CSV |
| M3 | P08 | Tải PDF → hỏi AI có nguồn |
| M3b | P09b | Admin: Nhân sự, Sinh viên, hồ sơ học tập, đặt lại mật khẩu |
| M4 | P10 | Toàn hệ thống + demo script |

## Quy ước ID tác vụ
`P<phase>-<số>` (ví dụ `P02-5`) theo thứ tự làm trong từng file plan.

## Quy tắc chung mọi phase
1. Agent chỉ code + cập nhật log; **Tech Lead tự test** (bước 3) và đặt ✅ Đã test ([[agent-rules]], [[testing-strategy]]).
2. Hợp đồng đổi ⇒ cập nhật tài liệu + `backend/src/types/` + chạy `./sync-types.sh` **trước** ([[adr-016-manual-type-sync]]).
3. Hết phase: cập nhật [[PROGRESS]], FILE_MAPPING ([[FILE_MAPPING]], [[FILE_MAPPING_ADMIN]]).
4. Rủi ro/nợ kỹ thuật ghi ở PROGRESS; câu hỏi ghi [[OPEN_QUESTIONS]].

## Thứ tự quay lại triển khai (khuyến nghị)
| # | Phase | Điều kiện/ghi chú |
|---|---|---|
| 1 | **P05b** Khối A | Làm ngay; migration `p05b_user_activity` do Tech Lead chạy |
| 1′ | P05b Khối B (chủ đề) | **Chỉ sau khi Tech Lead xác nhận Q-19…Q-22** |
| 2 | **P06** | Không đổi; owner-only giữ nguyên |
| 3 | **P06b** | Sau P06 |
| 4 | **P07** (RAG) | Có thể song song bất cứ lúc nào sau P00 |
| 5 | **P08** | Sau P04, P07 |
| 6 | **P09** | Sau P06b, P08 |
| 7 | **P09b** | Sau P09 (cần `ai_messages` từ P08 để có dữ liệu) |
| 8 | **P10** | Cuối cùng; rà thêm mục 4b |
Tech Lead nên trả lời các câu hỏi mở **Q-18…Q-28** ([[OPEN_QUESTIONS]]) trước P05b-B, P06b và P09 để tránh làm lại.
