---
id: plan-phase-06b-admin-course-detail
title: Phase 06b — Admin: Chi tiết khóa học & Sinh viên của khóa (A13, A14) + xuất bảng điểm CSV
type: plan
status: living
tags: [plan, admin, course, students, csv]
related: [plan-00-overview, workflow-solo-dev, plan-phase-05b-admin-ui-sync, plan-phase-06-exam-admin-stats, concept-course-student-monitoring, api-admin-course-students, api-admin-courses, adr-019-tiered-student-result-visibility, adr-021-derived-learning-activity, ui-screens-admin, FILE_MAPPING_ADMIN, database-seed-data]
source: "UI ADMIN 02, 13, 14; KB 2026-12-05"
updated: 2026-12-06
---
# Phase 06b — Admin: Course detail & Students

> **Trạng thái**: ✅ **Hoàn thành thực tế (Tech Lead đã test xong)** — Đã hoàn tất UI (`A13`, `A14` + tabs), API, Backend phân tầng (`course-students`, `lib/csv.ts`), đồng bộ `COURSE_STATUSES`/`CourseStatus`, `db:seed`, `typecheck` sạch cả 2 phía và kiểm thử tay toàn diện.

**Phạm vi**: A13 Tổng quan, A14 Sinh viên + xuất CSV, các tab phụ. **Phụ thuộc**: P05b, P06. **FILE_MAPPING**: AD-14, AD-15. **Cỡ**: M. **Không đổi schema.** Chưa làm: link *Xem hồ sơ* (đến P09b) và nội dung tab *Tài liệu AI* đầy đủ (đến P08).

## Việc cần làm
### DTO
- [x] P06b-1 `backend/src/types/dto/admin-course-detail.ts`: `LearningStatus`, `AdminCourseOverviewDto`, `CourseStudentRowDto`, query schema (`q`, `status`, `page`, `pageSize`, `sort`) ([[api-admin-course-students]]) → `./sync-types.sh`
### UI
- [x] P06b-2 `CourseDetailShell` (header + `Tabs`; route `/admin/courses/[courseId]` + `/students`, `/content`, `/exams`, `/ai-documents`): nút Xem ở client (vô hiệu khi `DRAFT`), Soạn bài học, Sửa thông tin (tái dùng `CourseFormModal`), Xuất bản/Gỡ xuất bản (`ConfirmDialog`)
- [x] P06b-3 A13 Tổng quan: 4 `StatCard`, khung *Thông tin khóa học*, `ProgressDistribution` (4 thanh), bảng *Cấu trúc nội dung* (+ hàng cuối khóa)
- [x] P06b-4 A14 Sinh viên: ô tìm MSSV/họ tên (debounce, đồng bộ URL `?q=&status=&page=`), select trạng thái, `StudentProgressTable` (thanh tiến độ, `StatusChip` theo `LearningStatus`), `Pagination`, nút **Xuất bảng điểm (CSV)**, chú thích chân trang; cột *Xem hồ sơ* ẩn cho tới P09b
- [x] P06b-5 Tab *Nội dung* (cấu trúc chỉ đọc + nút Soạn bài học), *Bài kiểm tra* (danh sách + link A04; link A07 chỉ hiện khi người xem là chủ khóa), *Tài liệu AI* (link A05; danh sách đầy đủ ở P08) — G-18…G-20
- [x] P06b-6 Trạng thái `loading/empty/error/forbidden` cho mọi tab (`403` ⇒ "Bạn không phụ trách khóa học này")
### Gọi API (http)
- [x] P06b-7 `services/http/admin-course-detail.http.ts`; helper `lib/download.ts` (fetch → blob → anchor, đọc `Content-Disposition`, hiển thị lỗi JSON nếu có)
### Backend
- [x] P06b-8 `modules/course-students/` (route/controller/service/repository): `overview`, `students` (CTE gom tiến độ + điểm TB + `lastActivityAt` + `status` trong SQL, `$queryRaw` tham số hóa), `students/export`; `assertCourseOwner` (**Admin được**)
- [x] P06b-9 `lib/csv.ts`: BOM UTF-8, CRLF, escape `"`, chống formula injection (`= + - @` ⇒ thêm `'`), cột một-bài-một-cột ([[concept-course-student-monitoring]] §5)
- [x] P06b-10 Rate limit `export` 10/phút/người dùng
### Cập nhật DB
- [x] P06b-11 Không đổi schema; `seed.ts`: bổ sung dữ liệu để đủ 4 trạng thái ở khóa Python (dùng **mốc tương đối so với `now`** để trạng thái không hỏng theo thời gian): `COMPLETED`, `IN_PROGRESS`, `INACTIVE` (hành động cuối 20 ngày trước), `NOT_STARTED` (đã ghi danh, chưa có hành động)
- [x] ▶️ Tech Lead chạy: `cd backend && npm run db:seed`

## Checklist test tay (Tech Lead)
- [x] GV chủ khóa vào Chi tiết ⇒ thấy A13/A14; **GV khác ⇒ 403**; **Admin (không phải chủ) ⇒ xem được A13/A14** (khác A07 vốn 403)
- [x] Số liệu 4 thẻ & phân bố tiến độ khớp seed (tổng 4 ô = số SV đã đăng ký)
- [x] Trạng thái: đủ 4 loại; SV hành động cuối > 14 ngày ⇒ *Không hoạt động*; đã hoàn thành ⇒ không bao giờ *Không hoạt động*
- [x] Lọc trạng thái + tìm MSSV/họ tên + phân trang đúng `meta.total`
- [x] CSV: mở bằng Excel không lỗi tiếng Việt; có cột từng bài; ô tên bắt đầu bằng `=` bị vô hiệu hóa; áp dụng bộ lọc đang chọn; không có email
- [x] Khóa `DRAFT`: nút *Xem ở client* vô hiệu; Gỡ/Xuất bản dùng đúng `COURSE_NOT_READY`

## Rủi ro
Truy vấn gom nhiều bảng ⇒ kiểm `EXPLAIN` với ~1 000 ghi danh; phân trang bắt buộc; export dùng cursor. Nếu chậm: materialize `lastActivityAt` (xem [[adr-021-derived-learning-activity]]).
