---
id: adr-022-remove-ai-rag
title: ADR-022 — Gỡ hoàn toàn AI/RAG khỏi sản phẩm
type: decision
status: accepted
tags: [adr, scope, ai, rag, removal]
related: [plan-phase-11-remove-ai, plan-phase-12-exam-v2, adr-003-fastapi-separate-rag-service, adr-005-chromadb-embedded, adr-006-gemini-embedding-and-llm, adr-010-unify-documents-into-ai-documents, adr-012-rag-async-ingest-callback, adr-021-derived-learning-activity, concept-project-overview, delta-vs-thesis, OPEN_QUESTIONS, PROGRESS]
source: "Quyết định của Tech Lead 2026-12-09 (rút gọn phạm vi để kịp hạn; Q-33, Q-34)"
updated: 2026-12-09
---
# ADR-022 — Gỡ AI/RAG

## Bối cảnh
P07 (dịch vụ RAG), P08 (Tài liệu AI + Chat AI) đã **làm xong và test xong** (2026-12-06/07). Do hạn chót và hướng bàn giao, Tech Lead quyết định **thu hẹp phạm vi**: bỏ toàn bộ tính năng AI, dồn nguồn lực cho nghiệp vụ Bài kiểm tra.

## Quyết định
1. **Gỡ**: UC07 (Trợ lý AI), UC11 (quản lý tài liệu AI), UC15 (nạp RAG tự động khi tải PDF) và nhóm chức năng F4.
2. **Gỡ code & dữ liệu**: `rag-service/`, `modules/ai-chat|ai-documents|internal`, `lib/rag-client.ts`, job quét treo, cổng `IngestDispatcher/VectorCleaner`, màn A05 + C07 + tab *Tài liệu AI* của A13, biến `RAG_*`/`GEMINI_*`/`BACKEND_CALLBACK_BASE_URL`, bảng `ai_documents` + `ai_messages` + enum `DocStatus` (migration dọn dẹp tiến — Q-33, **không** reset DB).
3. **Giữ**: Cloudinary; **bài học PDF vẫn là tài liệu đọc** (chỉ bỏ nhánh nạp RAG); mọi tính năng ngoài AI.
4. **Thay chỉ số** (Q-32): A01 "Lượt hỏi AI" → **Lượt nộp bài kiểm tra**; A16 "Lượt hỏi Trợ lý AI" → **Bài kiểm tra đã làm**; bỏ `AI_QUESTION` khỏi dòng thời gian; `lastActivityAt` còn **2 nguồn** (hoàn thành bài, nộp bài) — cập nhật [[adr-021-derived-learning-activity]].
5. **KB** (Q-34): 10 file thuần AI thành **bia mộ** (`status: cancelled`); ADR-003/005/006/010/012 → `superseded`. Nhật ký P07/P08 trong [[PROGRESS]] **giữ nguyên** (đó là lịch sử đã xảy ra).

## Phương án đã cân nhắc
| Phương án | Vì sao không chọn |
|---|---|
| Tắt bằng cờ cấu hình, giữ code | Vẫn phải bảo trì 3 dịch vụ, phụ thuộc Gemini/Chroma, trái mục tiêu tinh gọn |
| Giữ chỉ đọc tài liệu AI | Vẫn cần bảng và màn hình; không còn giá trị khi bỏ chat |
| Reset/squash migration | Mất dữ liệu dev; trái luật "không sửa migration đã áp dụng" |

## Hệ quả
- (+) Hệ thống còn 2 tiến trình (backend, frontend); bỏ phụ thuộc Python, ChromaDB, khóa Gemini, quota; bớt bề mặt lỗi/bảo mật.
- (−) **Mất dữ liệu**: lịch sử `ai_messages` và bản ghi `ai_documents` (sao lưu trước khi drop). Tệp tài liệu AI tải riêng (không gắn bài học) trên Cloudinary thành mồ côi — dọn thủ công.
- (−) Đồ án/báo cáo nhắc F4/UC07/UC11/UC15 cần chú thích "ngoài phạm vi bản cuối" ([[delta-vs-thesis]]).
- (−) Một số mockup (ADMIN·05, CLIENT·07) và chữ quảng bá "trợ lý AI" ở CLIENT·01 bị hủy/sửa.
- Spike Gemini (Q-09/Q-10) **đóng** vì không còn dùng.
