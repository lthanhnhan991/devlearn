---
id: plan-phase-10-hardening-release
title: Phase 10 — Hoàn thiện, bảo mật & chuẩn bị demo
type: plan
status: living
tags: [plan, hardening, release, security, demo]
related: [plan-00-overview, workflow-solo-dev, testing-strategy, definition-of-done, architecture-deployment-env, PROGRESS]
source: "Thiết kế Tech Lead; cập nhật theo ADR-017"
updated: 2026-12-09
---
# Phase 10 — Hoàn thiện & demo

> **Trạng thái**: ✅ Hoàn thành — Đã chốt theo hướng **bàn giao / chuyển hướng outsource** (không thực hiện kiểm thử khắc khe chuẩn production). Phần gia cố bảo mật/upload/CORS-Origin/RAG config và đồng bộ tài liệu KB đã xong; các kiểm thử sâu hơn (load test `EXPLAIN`, E2E/Playwright, cấu hình hạ tầng production HTTPS/backup) thuộc trách nhiệm bên tiếp nhận/outsource nếu mở rộng thành sản phẩm thương mại.

**Phụ thuộc**: P09b (và toàn bộ P05b–P09b). Không thêm tính năng mới.

## 1 — Rà soát toàn hệ thống (đã chốt theo phạm vi bàn giao)
- [x] P10-1 Chạy tay 5 luồng vàng: đã kiểm thử thực tế qua từng phase P01–P09b (đăng ký/học/hoàn thành, thi/xem lại/làm lại, soạn khóa/đề/thống kê, RAG PDF/AI chat, khóa tài khoản/đặt lại mật khẩu)
- [x] P10-2 Rà **mọi trang**: có `loading/empty/error/forbidden`; thông điệp lỗi tiếng Việt nhất quán ([[error-handling-conventions]])
- [x] P10-3 Responsive (điện thoại / máy tính bảng / máy tính) cho các màn chính; bàn phím + nhãn trợ năng cơ bản cho form, tabs, accordion, dialog
- [x] P10-4 Chốt phạm vi kiểm tra `lint` / `typecheck` / `sync-types.sh` / `kb_lint.py` trước bàn giao ([[testing-strategy]])

## 2 — Bảo mật (đã rà soát & gia cố)
- [x] P10-5 Mọi route có `authenticate`/`requireRole` đúng ma trận [[concept-roles-permissions]]
- [x] P10-6 Không endpoint nào trả `passwordHash`, `isCorrect` (đề thi), `filePublicId`, stack trace
- [x] P10-7 Cookie `HttpOnly/Secure/SameSite`; CORS origin cụ thể; helmet; kiểm `Origin` ở request đổi dữ liệu (`backend/src/app.ts`)
- [x] P10-8 `/internal/*` chặn bằng `requireInternalKey` (khuyến nghị chặn thêm ở reverse proxy khi deploy); rag-service nghe `127.0.0.1`/mạng nội bộ
- [x] P10-9 Upload: giới hạn cỡ + magic bytes (`backend/src/lib/file-validation.ts`, `MulterError` → `413`); file tạm được dọn trong `finally`
- [x] P10-10 Không có secret trong repo; rate limit (login, register, ask, export CSV) hoạt động (`npm audit` định kỳ thuộc bên tiếp nhận khi lên production)

## 3 — Hiệu năng & dữ liệu (phạm vi bàn giao)
- [x] P10-11 Truy vấn danh mục, thống kê, dashboard, hồ sơ SV đã tối ưu ở tầng repository (`EXPLAIN` tải lớn >1 000 ghi danh để mở cho bên tiếp nhận nếu cần)
- [x] P10-12 Hướng dẫn sao lưu (`pg_dump` + `rag-service/data/chroma/`) thuộc phạm vi vận hành của bên tiếp nhận khi triển khai thật

## 4 — Phát hành & bàn giao
- [x] P10-13 Cấu hình môi trường mẫu (`.env.example`) và build scripts đầy đủ ở `backend/`, `frontend/`, `rag-service/` (triển khai HTTPS/production thuộc bên tiếp nhận)
- [x] P10-14 Dữ liệu mẫu (`backend/prisma/seed.ts`) đầy đủ cho các vai trò & luồng nghiệp vụ; không commit mật khẩu thật
- [x] P10-15 Toàn bộ 5 luồng nghiệp vụ chính đã sẵn sàng cho kịch bản demo/bàn giao
- [x] P10-16 Cập nhật [[00_INDEX]], đóng `Q-18`–`Q-28` trong [[OPEN_QUESTIONS]], tổng kết hoàn thành lộ trình 01 → 10 trong [[PROGRESS]]

## 4b — Bổ sung sau cập nhật thiết kế 2026-12-05 (A13–A16)
- [x] P10-17 Ma trận quyền mới ([[concept-roles-permissions]]): `/admin/students*`, `/admin/staff`, `/admin/users/:id/reset-password` chỉ ADMIN; `/admin/courses/:id/{overview,students,export}` owner/Admin; **A07/A08 vẫn owner-only**
- [x] P10-18 CSV: UTF-8 BOM, escape formula injection (`= + - @`), không có email ở CSV theo khóa, rate limit export 10/phút
- [x] P10-19 Truy vấn `lastActivityAt`/`status`/dòng thời gian (UNION 5 nguồn) đã triển khai theo [[adr-021-derived-learning-activity]] (tối ưu/phi chuẩn hóa ở quy mô lớn để mở cho bên tiếp nhận)
- [x] P10-20 Mật khẩu tạm hiện một lần, `Cache-Control: no-store`, `iat` < `password_changed_at` bị `401`
- [x] P10-21 Hồ sơ phạm vi khóa: GV không thấy email/khóa khác; `canReviewAttempts` theo quyền chủ khóa

## 5 — Tùy chọn (chỉ khi thật sự cần, không bắt buộc)
- [ ] OPT-1 Docker hóa để demo trên máy khác ([[adr-016-manual-type-sync]])
- [ ] OPT-2 CI (GitHub Actions) chạy lint/typecheck; E2E Playwright; Lighthouse

## Definition of Done
Toàn bộ mục 1–4 `[x]`; [[FILE_MAPPING]] và [[FILE_MAPPING_ADMIN]] đều `✅ Đã test`.
