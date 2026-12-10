---
id: adr-023-exam-v2-soft-retire-history
title: ADR-023 — Bài kiểm tra v2: 2–8 lựa chọn, sửa/gỡ câu hỏi bằng gỡ mềm (giữ lịch sử), import JSON, ràng buộc module_id ở DB
type: decision
status: accepted
tags: [adr, exam, question, history, import]
related: [plan-phase-12-exam-v2, concept-exam-lifecycle, concept-exam-scoring-attempts, concept-exam-statistics, adr-011-exam-retake-best-score, adr-013-exam-stats-owner-only, api-admin-exams, api-exam-student, database-prisma-schema-exam-ai, OPEN_QUESTIONS]
source: "Quyết định của Tech Lead 2026-12-09 (Q-29…Q-31, Q-35)"
updated: 2026-12-09
---
# ADR-023 — Bài kiểm tra v2

## Bối cảnh
P05/P06 chốt: đúng 4 lựa chọn A–D; sửa/xóa câu hỏi chỉ khi bài `DRAFT` (`EXAM_NOT_EDITABLE`) và `DRAFT` chỉ khi chưa có lượt làm; ràng buộc `module_id` chỉ kiểm ở service. Cần cho phép giáo viên sửa đề **cả khi đã có SV thi**, không làm hỏng lịch sử, và nhập đề hàng loạt.

## Quyết định
1. **`module_id`** (Q-30): `NULL` = bài cuối khóa, tối đa **1/khóa**; có `module_id` = bài của module, tối đa **1/module**. Ép bằng hai chỉ mục unique từng phần; lỗi `P2002` → `409 EXAM_DUPLICATE`. Service vẫn kiểm module thuộc đúng khóa.
2. **Số lựa chọn 2–8** (Q-29): kiểm ở zod/DTO, service và UI; `options.position` 0–7 (CHECK + unique `(question_id, position)`). Mỗi câu **đúng 1** đáp án đúng.
3. **Gỡ mềm** (Q-31, phương án A): thêm `questions.created_at`, `questions.retired_at`. Câu **đã phơi bày** (có lượt nộp từ lúc câu được tạo) là **bất biến**: sửa ⇒ gỡ bản cũ + tạo bản mới; gỡ ⇒ `retired_at`. Câu chưa phơi bày: sửa tại chỗ / xóa cứng — **trừ khi bài đang `OPEN`: sửa luôn tạo bản mới (đổi id)**, vì SV có thể đang làm dở mà chưa có lượt nộp nào (xem mục 5). Áp dụng ở **mọi** trạng thái bài; bỏ `EXAM_NOT_EDITABLE`. Không đổi FK `answers`, không backfill (`created_at = epoch` cho dữ liệu cũ), **không tính lại điểm đã lưu**.
4. **Xem lại lượt** dùng tập câu có hiệu lực tại `submitted_at` (hợp với các câu có trong `answers` của lượt).
5. **Nộp bài** (`expectedQuestionIds`): payload bắt buộc kèm `expectedQuestionIds` (tập ID câu đang hoạt động lúc SV vào làm bài). Backend so **tập** với câu đang hoạt động (`retired_at IS NULL`); **lệch vì thêm mới, sửa hoặc gỡ** ⇒ `409 EXAM_CONTENT_CHANGED`, không chấm, không ghi lượt. Sau khi tập khớp, `optionId` không thuộc câu ⇒ cũng `409`. FE tải lại đề, giữ đáp án còn hợp lệ, đánh dấu câu mới/đã đổi, không đặt lại đồng hồ; nếu `409` xảy ra lúc hết giờ thì tự nộp lại (tối đa 2 lần). *(Bản trước chỉ bắt được sửa/gỡ; thêm câu mới cuối đề bị chấm thiếu oan.)*
6. **Import JSON** (Q-35): `POST /admin/exams/:id/questions/import?mode=append|replace&dryRun=`, body `{ "questions": [...] }`, tối đa 200 câu / 1 MB, tất cả-hoặc-không, bảng mã lỗi chi tiết ([[api-admin-exams]]).

## Phương án đã cân nhắc
Snapshot JSON trên `attempts` (phải backfill, đổi FK, viết lại A08/C09) — để dành nếu sau này cần xóa cứng câu hỏi. Cho nhiều đáp án đúng — ngoài phạm vi (đổi cách chấm).

## Hệ quả
- (+) Sửa đề tự do mà lịch sử, điểm, thống kê A07 không đổi; ít đụng dữ liệu cũ.
- (−) Thứ tự hiển thị của lượt cũ có thể đổi nếu GV sắp xếp lại (chấp nhận, ghi chú ở UI).
- (−) SV đang làm dở sẽ gặp `EXAM_CONTENT_CHANGED` khi GV thêm/sửa/gỡ câu lúc bài `OPEN` và phải nộp lại; bù lại **không bao giờ bị chấm thiếu oan**.
- (−) Bài `OPEN` sinh thêm các bản câu hỏi đã gỡ mềm dù chưa ai thi (vô hại: không có `answers` tham chiếu, không nằm trong cửa sổ hiệu lực của lượt nào).
