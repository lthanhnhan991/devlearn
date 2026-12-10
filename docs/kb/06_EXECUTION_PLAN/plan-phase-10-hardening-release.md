---
id: plan-phase-10-hardening-release
title: Phase 10 — Hoàn thiện, bảo mật & chuẩn bị demo
type: plan
status: living
tags: [plan, hardening, release, security, demo]
related: [plan-00-overview, workflow-solo-dev, testing-strategy, definition-of-done, architecture-deployment-env, PROGRESS, plan-phase-11-remove-ai]
source: "Thiết kế Tech Lead; cập nhật theo ADR-017"
updated: 2026-12-09
---
# Phase 10 — Hoàn thiện & bàn giao

> **Trạng thái**: ✅ Hoàn thành theo hướng **bàn giao/outsource** (không kiểm thử chuẩn production). Kiểm thử tải (`EXPLAIN` > 1 000 ghi danh), E2E tự động, `npm audit`, HTTPS/reverse proxy, sao lưu `pg_dump` thuộc bên tiếp nhận. **Phụ thuộc**: P09b.

| Nhóm | Đã chốt |
|---|---|
| Rà soát | Luồng chính đã test qua từng phase; mọi trang có `loading/empty/error/forbidden`, thông điệp lỗi tiếng Việt, responsive + trợ năng cơ bản; chốt `lint`/`typecheck`/`sync-types.sh`/`kb_lint.py` |
| Bảo mật | Mọi route có `authenticate`/`requireRole` đúng [[concept-roles-permissions]]; không trả `passwordHash`/`isCorrect` (đề thi)/`filePublicId`; cookie `HttpOnly/Secure/SameSite`, CORS cụ thể, helmet, kiểm `Origin`; upload giới hạn cỡ + magic bytes (`lib/file-validation.ts`, `MulterError` → `413`, dọn file tạm); rate limit (đăng nhập, đăng ký, export CSV) |
| Quyền A13–A16 | `/admin/students*`, `/admin/staff`, `reset-password` chỉ Admin; `/admin/courses/:id/{overview,students,export}` owner/Admin; A07/A08 owner-only; CSV UTF-8 BOM + chống formula injection; mật khẩu tạm một lần + `Cache-Control: no-store`; JWT cũ bị `401` sau đặt lại mật khẩu; hồ sơ phạm vi khóa không lộ email/khóa khác |
| Bàn giao | `.env.example`, seed đủ vai trò/luồng, cập nhật [[00_INDEX]], đóng Q-18…Q-28, tổng kết trong [[PROGRESS]] |
| Tùy chọn (không bắt buộc) | Docker hóa demo; CI lint/typecheck; E2E Playwright |

**Đã gỡ khỏi phạm vi ở [[plan-phase-11-remove-ai]]**: các hạng mục bảo mật/vận hành riêng cho `/internal/*`, `rag-service` (nghe `127.0.0.1`, `RAG_*`), rate limit hỏi AI, sao lưu ChromaDB và luồng demo "RAG PDF/AI chat".
