---
id: plan-00-overview
title: Kế hoạch thực thi — Tổng quan, phụ thuộc, làn song song
type: plan
status: living
tags: [plan, roadmap, phases, dependencies]
related: [workflow-solo-dev, plan-phase-11-remove-ai, plan-phase-12-exam-v2, adr-022-remove-ai-rag, adr-023-exam-v2-soft-retire-history, adr-018-dynamic-topics, adr-019-tiered-student-result-visibility, adr-020-split-staff-students-reset-password, adr-021-derived-learning-activity, PROGRESS, OPEN_QUESTIONS]
source: "Rút gọn 2026-12-09 (ADR-022, ADR-023)"
updated: 2026-12-13
---

# Kế hoạch thực thi — Tổng quan

Dự án chia theo **lát cắt dọc nghiệp vụ**; mỗi phase chạy 3 bước của [[workflow-solo-dev]]: **1. UI & Wire API → 2. Backend (+DB) → 3. Tech Lead tự test**. Nhật ký chi tiết: [[PROGRESS]].

## Trạng thái tại 2026-12-13
**P00 → P12 ✅ đã hoàn thành & Tech Lead đã test.** Tech Lead đã rút gọn phạm vi để kịp hạn nên có **hai phase thay đổi** là gỡ AI/RAG (P11) và nâng cấp Bài kiểm tra (P12); cả hai đã được nghiệm thu ngày 2026-12-13. Plan P00–P05 **đóng băng**; P05b–P10 giữ bản tóm tắt.

| Phase | Nội dung | Trạng thái |
|---|---|---|
| [[plan-phase-00-foundation]] | Nền móng & spike | ✅ |
| [[plan-phase-01-auth]] | Xác thực & phân quyền (C01, A00) | ✅ |
| [[plan-phase-02-course-catalog]] | Danh mục & ghi danh, chủ đề động (C02–C04) | ✅ |
| [[plan-phase-03-learning-progress]] | Học tập & tiến độ (C05, C08) | ✅ |
| [[plan-phase-04-admin-content]] | Admin: khóa học, chủ đề, soạn bài + upload (A02, A03, A09) | ✅ |
| [[plan-phase-05-exam-student]] | SV làm bài & kết quả (C06, C09) | ✅ |
| [[plan-phase-05b-admin-ui-sync]] | Sidebar theo vai trò, migration hoạt động người dùng, chủ đề A10–A12 | ✅ |
| [[plan-phase-06-exam-admin-stats]] | Admin: bài kiểm tra & thống kê (A04, A07, A08) | ✅ |
| [[plan-phase-06b-admin-course-detail]] | Chi tiết khóa & SV của khóa, CSV (A13, A14) | ✅ |
| ~~[[plan-phase-07-rag-service]]~~ | ~~Dịch vụ RAG~~ | ⛔ Hủy (đã làm, bị gỡ ở P11) |
| ~~[[plan-phase-08-ai-chat-and-docs]]~~ | ~~Tài liệu AI + Chat AI~~ | ⛔ Hủy (đã làm, bị gỡ ở P11) |
| [[plan-phase-09-admin-dashboard-users]] | Dashboard & Nhân sự (A01, A06) | ✅ |
| [[plan-phase-09b-admin-students]] | Quản lý sinh viên & Hồ sơ (A15, A16) | ✅ |
| [[plan-phase-10-hardening-release]] | Hoàn thiện, bảo mật, bàn giao | ✅ |
| **[[plan-phase-11-remove-ai]]** | **Gỡ AI/RAG** (code, DB, UI, vận hành) — migration `p11_remove_ai` | ✅ Hoàn thành & Đã test |
| **[[plan-phase-12-exam-v2]]** | **Bài kiểm tra v2** (2–8 lựa chọn, sửa/gỡ giữ lịch sử, import JSON, ràng buộc `module_id`) — migration `p12_exam_v2` | ✅ Hoàn thành & Đã test |

## Thứ tự đã thực hiện
1. **P11** trước (nhánh `chore/remove-ai`): thu hẹp bề mặt, bỏ phụ thuộc Python/Gemini — ✅.
2. **P12** sau (migration tuần tự sau `p11_remove_ai`) — ✅.
3. Hoàn tất: `kb_lint.py`, rà lệnh `rg` ở P11, cập nhật [[PROGRESS]]/[[FILE_MAPPING]] — ✅ theo xác nhận của Tech Lead (2026-12-13).

Quyết định nền tảng: [[adr-022-remove-ai-rag]], [[adr-023-exam-v2-soft-retire-history]]. Câu hỏi đã chốt: Q-29…Q-35 ở [[OPEN_QUESTIONS]].
