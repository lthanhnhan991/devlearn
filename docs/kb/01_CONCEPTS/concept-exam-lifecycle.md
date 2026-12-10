---
id: concept-exam-lifecycle
title: Vòng đời bài kiểm tra trắc nghiệm
type: concept
status: stable
tags: [exam, question, f3]
related: [adr-023-exam-v2-soft-retire-history, plan-phase-12-exam-v2, concept-exam-scoring-attempts, concept-exam-statistics, api-admin-exams, api-exam-student, plan-phase-06-exam-admin-stats]
source: "Đồ án §2.3.1.4, UC05, UC10; UI ADMIN 04, CLIENT 06"
updated: 2026-12-09
---
# Vòng đời bài kiểm tra

## Loại bài kiểm tra
| Loại | `exams.module_id` | Nhãn UI |
|---|---|---|
| Kiểm tra Module | = id module | "Kiểm tra Module N" |
| Kiểm tra cuối khóa | `NULL` | "Kiểm tra cuối khóa" |

Ràng buộc (từ P12, [[adr-023-exam-v2-soft-retire-history]]): tối đa **1 bài/module** và **1 bài cuối khóa/khóa**, ép bằng **chỉ mục unique từng phần ở DB** (`exams_one_per_module`, `exams_one_final_per_course`); vi phạm ⇒ `409 EXAM_DUPLICATE`. Service vẫn kiểm module thuộc đúng khóa.

## Trạng thái
```
        publish (≥1 câu hỏi)            close
DRAFT ───────────────────────► OPEN ───────────► CLOSED
  ▲                              │  ▲                │
  └──── chỉ khi 0 lượt làm ──────┘  └──── reopen ────┘
```
| Trạng thái | Nhãn UI | SV thấy? | SV làm bài? | GV sửa câu hỏi? |
|---|---|---|---|---|
| `DRAFT` | Nháp | ❌ | ❌ | ✅ |
| `OPEN` | Đang mở | ✅ | ✅ | ✅ (từ P12, giữ lịch sử) |
| `CLOSED` | Đã đóng | ✅ (xem kết quả) | ❌ (`403 EXAM_NOT_OPEN`) | ✅ (từ P12) |

- `DRAFT → OPEN` cần ≥ 1 câu hỏi hợp lệ (`409 EXAM_EMPTY`).
- `OPEN → DRAFT` chỉ khi **chưa có lượt làm** (`409 EXAM_HAS_ATTEMPTS`).
- Sửa/gỡ **câu hỏi & lựa chọn** cho phép ở **mọi trạng thái** (P12) — cơ chế giữ lịch sử ở mục *Sửa/gỡ câu hỏi* bên dưới; **không còn** `EXAM_NOT_EDITABLE`. Gỡ câu cuối cùng của bài `OPEN` ⇒ `409 EXAM_EMPTY`. Sửa `title`, `durationMinutes`, `passScore` vẫn được (`passScore` đổi ảnh hưởng nhãn Đạt/Chưa đạt tính lúc đọc).
- Xóa bài kiểm tra có lượt làm → `409 EXAM_HAS_ATTEMPTS`.

## Câu hỏi (UC10)
- Mỗi câu: `content` (1–2000 ký tự) + **2–8 lựa chọn** (A–H), mỗi lựa chọn 1–1000 ký tự, **không trùng nội dung** trong cùng câu (không phân biệt hoa thường), **đúng 1** lựa chọn đúng. (Trước P12: đúng 4 lựa chọn A–D.)
- Thiếu nội dung/chưa chọn đáp án đúng → `400 VALIDATION_ERROR`, **không lưu**.
- Xóa câu hỏi cần xác nhận ở UI (modal).
- Thứ tự câu theo `questions.position` (chỉ câu đang hoạt động); thứ tự A–H theo `options.position` (0–7) — xem [[delta-vs-thesis]] D-03.
- Không xáo trộn câu/đáp án (giữ đơn giản; có thể mở rộng sau).

## Sửa/gỡ câu hỏi & bảo toàn lịch sử (P12, [[adr-023-exam-v2-soft-retire-history]])
Câu hỏi có `created_at` và `retired_at` (`NULL` = đang dùng). Câu **đã phơi bày** = tồn tại lượt nộp (`attempts.submitted_at ≥ question.created_at`) — kể cả lượt bỏ trống câu đó.
| Thao tác | Chưa phơi bày | Đã phơi bày |
|---|---|---|
| Thêm | chèn mới, đặt cuối | như vậy (chỉ ảnh hưởng lượt nộp sau) |
| Sửa nội dung/lựa chọn | `UPDATE` tại chỗ trong transaction (thay lựa chọn) — **chỉ khi bài không `OPEN`**; bài `OPEN` luôn như cột bên phải | gỡ bản cũ (`retired_at = now`) + chèn **bản mới** cùng `position`; trả `replacedQuestionId` |
| Gỡ | xóa cứng | gỡ mềm (`retired_at = now`); `outcome = RETIRED` |
| Sắp xếp | đổi `position` câu đang hoạt động | như vậy (thứ tự hiển thị lịch sử có thể đổi — chấp nhận) |
- Điểm đã lưu (`score`, `correct_count`, `total_questions`) **không bao giờ tính lại**; thống kê A07 và điểm cao nhất không đổi.
- Lượt xem lại dùng tập câu có hiệu lực tại `submitted_at` ([[concept-exam-scoring-attempts]]).
- UI A04 cảnh báo khi bài đã có lượt làm và xác nhận khi gỡ (câu đã phơi bày: "vẫn hiện trong lịch sử các lượt đã làm").
- **Bài `OPEN` ⇒ sửa luôn tạo bản mới (đổi id), kể cả câu chưa phơi bày**: SV có thể đang làm dở mà chưa có lượt nộp nào nên "chưa phơi bày" không đủ. Đổi id để cơ chế `expectedQuestionIds` luôn phát hiện được thay đổi. Thêm câu mới hoặc gỡ câu cũ cũng làm tập ID đang hoạt động đổi ⇒ SV nộp sẽ nhận `409 EXAM_CONTENT_CHANGED`.

## Nhập câu hỏi từ JSON (P12)
Một thao tác hàng loạt `append|replace`, tất cả-hoặc-không, tối đa 200 câu / 1 MB, có `dryRun`; chi tiết payload và bảng mã lỗi ở [[api-admin-exams]]. `replace` xử lý toàn bộ câu đang hoạt động theo bảng trên.

## Thuộc tính
| Trường | Quy tắc |
|---|---|
| `title` | 1–200 ký tự |
| `durationMinutes` | số nguyên 1–300 |
| `passScore` | 0–10, 2 chữ số thập phân; mặc định `5.00` |

## Phía SV
1. Màn học/chi tiết khóa hiển thị bài kiểm tra (nếu `OPEN|CLOSED`) cuối mỗi module / cuối khóa.
2. Điều kiện làm: đã ghi danh + `OPEN` ([[concept-roles-permissions]]).
3. Màn làm bài: header "Kiểm tra Module 1" + đồng hồ **Còn lại mm:ss**; lưới số câu (1..N, câu hiện tại tô xanh); radio A–H (2–8 lựa chọn); nút **Câu trước**, **Nộp bài**.
4. Hết giờ → FE tự gọi nộp với các đáp án đã chọn. Đồng hồ chạy ở FE; **backend không áp thời hạn cứng** (chống gian lận nâng cao ngoài phạm vi) — ghi nhận ở [[delta-vs-thesis]] U-07.
5. Đáp án đúng **không bao giờ** có trong response lấy đề ([[api-exam-student]]).
6. **`expectedQuestionIds`**: khi tải đề, FE giữ tập ID câu đang hoạt động; khi nộp bài gửi kèm. Backend so khớp với tập hiện tại; **lệch (GV thêm / sửa / gỡ câu) ⇒ `409 EXAM_CONTENT_CHANGED`, không chấm điểm.** FE tải lại đề, **giữ nguyên mọi đáp án ở các câu còn hợp lệ** (câu còn id **và** lựa chọn đã chọn vẫn thuộc câu), đánh dấu các câu mới/đã thay đổi và thông báo SV làm bổ sung trước khi nộp lại; **không** đặt lại đồng hồ.
7. Nếu `409` xảy ra khi **hết giờ** (FE tự nộp): FE tải lại đề, giữ đáp án, rồi **tự nộp lại** với `expectedQuestionIds` mới (tối đa 2 lần); câu mới/đã thay đổi tính là chưa trả lời.

Chấm điểm & lượt làm: [[concept-exam-scoring-attempts]].
