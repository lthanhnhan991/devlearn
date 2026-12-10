---
id: ui-screens-admin
title: Đặc tả màn hình ADMIN (A00–A16)
type: ui
status: stable
tags: [ui, admin, teacher, screens]
related: [api-admin-course-students, api-admin-students, concept-course-student-monitoring, concept-student-management, adr-019-tiered-student-result-visibility, plan-phase-05b-admin-ui-sync, api-admin-topics, concept-topics, adr-018-dynamic-topics, ui-design-system, ui-screens-client, FILE_MAPPING_ADMIN, concept-roles-permissions, api-admin-courses, api-admin-content, api-admin-exams, api-admin-exam-stats, api-admin-users-dashboard, delta-vs-thesis, adr-022-remove-ai-rag, adr-023-exam-v2-soft-retire-history, plan-phase-11-remove-ai, plan-phase-12-exam-v2]
source: "Design_ui_devlearn/ADMIN · 00…16 (docs/design)"
updated: 2026-12-09
---
# Màn hình ADMIN

**AdminShell** (A01–A16): sidebar navy rộng ~256 px — logo **DevLearn** + badge `ADMIN`. Topbar: breadcrumb + "Vai trò: X · email". Nhiều màn có **InfoBanner** "Quản lý nội dung hiển thị ở CLIENT · <màn tương ứng>".

### Sidebar theo vai trò (cập nhật 2026-12-05 — giải quyết C-08, G-21)
Hình thiết kế vai trò **Teacher** (ADMIN·07) và vai trò **Admin** (ADMIN·01/02/06/09/13–16) có menu khác nhau; **dùng một cấu hình theo vai trò**:
| Nhóm | Mục | TEACHER | ADMIN |
|---|---|---|---|
| TỔNG QUAN | Dashboard | ✅ | ✅ |
| NỘI DUNG | Khóa học · Chủ đề · Bài học · Bài kiểm tra | ✅ (Chủ đề: xem — Q-19) | ✅ |
| NỘI DUNG | **Thống kê bài kiểm tra** (owner-only) | ✅ | ❌ (vào A07 qua nút *Xem thống kê* ở A04/A13 khi là chủ khóa — Q-25) |
| **NGƯỜI DÙNG** | **Sinh viên** (`/admin/students`) · **Nhân sự** (`/admin/staff`) | ❌ | ✅ |
Nhóm "TRỢ LÝ AI · Tài liệu AI" **đã bỏ** ở P11 ([[adr-022-remove-ai-rag]]). Mục chưa có trang đích bị ẩn (cờ `enabled` theo phase — [[plan-phase-05b-admin-ui-sync]]).

## A00 · Đăng nhập quản trị — `ADMIN · 00 Đăng nhập quản trị.png`
- `/admin/login`; nền navy; thẻ trắng: logo + badge ADMIN, "Đăng nhập quản trị", Email (`admin@edu.vn`), Mật khẩu, nút xanh **Đăng nhập quản trị**; chú thích "Chỉ tài khoản Teacher hoặc Admin được vào. Tài khoản Student sẽ bị từ chối."; link "← Về trang dành cho người học".
- API `POST /auth/admin/login`; lỗi `403 WRONG_PORTAL`, `403 ACCOUNT_LOCKED`, `401`.

## A01 · Dashboard — `ADMIN · 01 Dashboard.png`
- `/admin`. 4 **StatCard**: Sinh viên · Khóa học · Tỷ lệ hoàn thành · **Lượt nộp bài kiểm tra** (thay "Lượt hỏi AI" từ P11); **BarChart** "Tỷ lệ hoàn thành theo khóa học"; bảng **Hoạt động gần đây** (Người dùng · Hành động · Thời gian).
- API `GET /admin/dashboard` (phạm vi theo vai trò — [[concept-admin-users-dashboard]]).

## A02 · Quản lý khóa học — `ADMIN · 02 Quản lý khóa học.png`
- `/admin/courses`. InfoBanner → CLIENT·Danh mục. Nút **+ Thêm khóa học**; ô tìm + select trạng thái; bảng: Tên khóa học · Chủ đề · Giảng viên · Module · Học viên · Trạng thái (chip) · **Chi tiết · Sửa · Xóa**. **Chi tiết** (mới, 2026-12-05) → A13 `/admin/courses/[courseId]` ([[concept-course-student-monitoring]]); bật khi P06b xong.
- API `GET/POST/PATCH/DELETE /admin/courses…`.
- Cột **Chủ đề** = `topic.name` (chủ đề đang ẩn hiển thị mờ kèm "(đã ẩn)"). **Gap G-02** form tạo/sửa (Tên, Mô tả, **Chủ đề — select từ `GET /admin/topics?isActive=true`**, Cấp độ); **G-13** công tắc Xuất bản/Bản nháp; **G-14** xác nhận xóa; G-11 phân trang.

## A03 · Soạn bài học — `ADMIN · 03 Soạn bài học.png`
- `/admin/lessons?courseId=`. Breadcrumb *Quản trị › Khóa học › Nhập môn Python › Bài học*. Nút **Xem trước ở client**, **Lưu**.
- Trái **StructureTree** ("Cấu trúc": Module 1 → Bài 1, Bài 3 có tay kéo ⋮ để sắp xếp; **+ Thêm bài học**). Phải **LessonForm**: Tên bài học · Loại nội dung (Video/PDF) · vùng tải lên (kéo-thả, nét đứt) · checkbox **Xuất bản bài học**.
- API: `GET /admin/courses/:id/structure`, `POST/PATCH/DELETE` module & lesson, `POST /admin/lessons/:id/upload`, `PUT …/order`.
- **Gap G-03** thêm/đổi tên/xóa/sắp xếp **module**; **G-05** chọn khóa; hiển thị tiến trình upload + giới hạn 100 MB/10 MB; nhập link YouTube thay cho upload.

## A04 · Quản lý bài kiểm tra — `ADMIN · 04 Quản lý bài kiểm tra.png`
- `/admin/exams?courseId=&examId=`. Nút **Xem thống kê** (→ A07 cùng bài), **+ Thêm câu hỏi**.
- Trái danh sách bài ("Kiểm tra Module 1", "Kiểm tra cuối khóa"). Phải: **Thời gian (phút)**, **Điểm đạt**, ô **Câu hỏi**, **2–8 lựa chọn** động (nhãn A–H, radio chọn đáp án đúng, **+ Thêm lựa chọn** khi < 8, xóa lựa chọn khi > 2, bộ đếm n/8), nút **Lưu câu hỏi**, **Xóa** (viền đỏ). *(Mockup gốc cố định 4 lựa chọn — P12 mở rộng, G-26.)*
- API: `GET /admin/courses/:id/exams`, `GET /admin/exams/:id`, `POST/PUT/DELETE` question, `PUT …/questions/order`, **`POST …/questions/import`** ([[api-admin-exams]]).
- **Bài đã có lượt làm** (P12): banner "Bài đã có n lượt làm. Sửa hoặc gỡ câu hỏi không đổi điểm và lịch sử các lượt đã nộp; các lượt sau dùng đề mới."; xác nhận gỡ — câu đã phơi bày: "vẫn hiện trong lịch sử các lượt đã làm", chưa phơi bày: "xóa vĩnh viễn"; sau `PUT` dùng `replacedQuestionId`.
- **Nhập JSON** (P12): nút mở modal — chọn file `.json`/dán nội dung · **Kiểm tra** (`dryRun`) hiện số câu hợp lệ hoặc danh sách lỗi theo câu · chọn *Thêm vào cuối* / *Thay thế toàn bộ* (có xác nhận) · **Nhập** · **Tải mẫu JSON**.
- **Gap G-04** tạo bài kiểm tra + **điều khiển trạng thái** Nháp/Mở/Đóng (bắt buộc cho nghiệp vụ); danh sách câu hỏi đã có của bài (UI chỉ minh họa 1 câu); G-05 chọn khóa.

## A05 · ~~Tài liệu AI~~ — **đã hủy** (P11)
- Màn `/admin/ai-documents` và ảnh `ADMIN · 05 Tài liệu AI.png` bị gỡ theo [[adr-022-remove-ai-rag]]. Bài học PDF vẫn được tải ở A03 như tài liệu đọc.

## A06 · Nhân sự — `ADMIN · 06 Quản lý nhân sự (Giảng viên và Quản trị viên).png`
- `/admin/staff` (**chỉ ADMIN**). Breadcrumb *Quản trị › Người dùng › Nhân sự*. Tiêu đề "Nhân sự: Giảng viên và Quản trị viên"; nút **+ Thêm nhân sự**; ô "Tìm theo họ tên hoặc email" + select vai trò ("Tất cả vai trò"); bảng: Họ tên · Email · Vai trò (select Teacher/Admin) · **Khóa phụ trách** (số; Admin "—") · Trạng thái (Hoạt động / Khóa) · **Lưu · Khóa · Đặt lại mật khẩu** (Khóa ⇒ nút đổi thành **Mở khóa**). Chú thích: "Mục này chỉ quản lý đội ngũ nội bộ (Giảng viên, Quản trị viên). Sinh viên được quản lý ở mục Sinh viên. Chỉ Quản trị viên truy cập."
- API `GET/POST /admin/staff`, `PATCH /admin/users/:id`, `POST /admin/users/:id/reset-password` ([[api-admin-users-dashboard]]). **Gap G-20** modal thêm nhân sự; **G-19** modal hiển thị mật khẩu tạm một lần. *(Thay bản "Người dùng" 2026-11-21.)*

## A07 · Thống kê bài kiểm tra — `ADMIN · 07 Thống kê bài kiểm tra.png`
- `/admin/exam-stats?courseId=&examId=`. Hai select **Khóa học** → **Bài kiểm tra**; 4 thẻ: Đã đăng ký khóa học · Đã nộp bài · Tỷ lệ hoàn thành · Điểm trung bình; thanh tỷ lệ + công thức "= số sinh viên đã nộp bài ÷ số sinh viên đã đăng ký khóa học × 100%"; bảng **Sinh viên đã làm bài**: MSSV · Họ tên · Số lần nộp · Điểm cao nhất `x/10` · Nộp lần cuối · Kết quả · **Xem chi tiết**. Chú thích "Chỉ giảng viên phụ trách khóa học xem được…".
- API `GET /admin/exam-stats/exams/:examId`. `403` ⇒ ErrorState "Bạn không phụ trách khóa học này".

## A08 · Chi tiết bài làm — `ADMIN · 08 Chi tiết bài làm của sinh viên.png`
- `/admin/exam-stats/[examId]/students/[studentId]?attemptId=`. Link "← Danh sách sinh viên". Header: họ tên, "MSSV · Kiểm tra Module 1 · Nộp lúc …", select **Lần làm** ("Lần 2 (điểm cao nhất)"), điểm `8/10`, chip Đạt, "Đúng 8/10 câu".
- **AttemptReview**: mỗi câu — nhãn **Đúng/Sai/Chưa trả lời**; 4 đáp án: đúng nền xanh + "Đáp án đúng", SV chọn sai nền đỏ + "Sinh viên chọn", chọn đúng ghi "Đáp án đúng · Sinh viên chọn".
- API `GET /admin/exam-stats/exams/:examId/students/:studentId/attempts`, `GET /admin/exam-stats/attempts/:attemptId`.

## A09 · Quản lý chủ đề — `ADMIN · 09 … 12` *(đã có thiết kế từ 2026-12-02; nội dung dưới là bản đang triển khai — lệch ở Q-19…Q-22, xem [[plan-phase-05b-admin-ui-sync]] Khối B)*
- `/admin/topics` (TEACHER + ADMIN). Sidebar *NỘI DUNG › Chủ đề*. InfoBanner "Quản lý nội dung hiển thị ở CLIENT · Danh mục khóa học (Chủ đề & bộ lọc)". Nút **+ Thêm chủ đề**; ô tìm + select (Tất cả / Hoạt động / Ẩn).
- **TopicTable**: tay kéo ⋮ (hoặc nút ↑↓) để **sắp xếp** · Tên (chấm màu + icon) · Slug · Số khóa · Trạng thái (**công tắc** Hoạt động/Ẩn, có hiệu lực ngay) · **Sửa · Xóa**. **Xóa** chỉ hiện với ADMIN và vô hiệu khi `courseCount > 0` (chú thích "Đang có n khóa — hãy tắt thay vì xóa").
- **TopicFormModal**: Tên*, Slug (tự sinh từ tên; sửa được **chỉ khi tạo**, khóa khi sửa), Mô tả, Màu (preset theo design system + nhập hex), Icon (select, tùy chọn), Hoạt động (công tắc).
- API: `GET/POST /admin/topics`, `PATCH /admin/topics/:id`, `PUT /admin/topics/order`, `DELETE /admin/topics/:id` ([[api-admin-topics]]).
- Trạng thái: `loading` / `empty` ("Chưa có chủ đề nào") / `error` / `forbidden`; lỗi `409 TOPIC_NAME_TAKEN`, `TOPIC_SLUG_TAKEN`, `TOPIC_IN_USE` hiển thị inline. Quy tắc: [[concept-topics]].
- **Thiết kế mới (A10–A12)**: A10 drawer *Thêm/Sửa chủ đề* (Tên · Slug + *Tạo lại từ tên* · Mô tả ≤ 300 · Thứ tự hiển thị · công tắc *Hiển thị ở CLIENT* · "Khóa học đang gắn"); A11 ba hộp thoại (xóa chủ đề có khóa — chuyển khóa sang chủ đề khác hoặc chỉ ẩn; ẩn chủ đề đang có khóa; xóa chủ đề chưa có khóa); A12 trạng thái Skeleton/Empty/Error và **GV chỉ xem** (banner "Chỉ Quản trị viên được thêm, sửa, xóa hoặc bật/tắt chủ đề."); panel *Xem trước bộ lọc ở CLIENT* ở A09.

## A13 · Chi tiết khóa học — Tổng quan — `ADMIN · 13 Chi tiết khóa học tổng quan.png`
- `/admin/courses/[courseId]` (TEACHER 👤 / ADMIN 🌐). Breadcrumb *Quản trị › Khóa học › <tên>*; InfoBanner → CLIENT·Chi tiết khóa học. Header: tên + chip trạng thái, badge chủ đề/cấp độ, "GV · giờ · ngày tạo"; nút **Xem ở client · Soạn bài học · Sửa thông tin · Gỡ xuất bản**. Tabs (**4**): **Tổng quan** · Nội dung · Sinh viên ([n]) · Bài kiểm tra.
- Tổng quan: 4 thẻ (Sinh viên đã đăng ký · Tiến độ trung bình · Đã hoàn thành khóa · Điểm kiểm tra trung bình `n/10`); khung *Thông tin khóa học*; khung *Phân bố tiến độ của sinh viên* (Chưa bắt đầu · 1–49% · 50–99% · 100%); bảng *Cấu trúc nội dung* (Module · Bài học · Bài kiểm tra · Trạng thái) + nút Soạn bài học.
- API `GET /admin/courses/:id/overview` (+ `GET/PATCH /admin/courses/:id…` cho header) ([[api-admin-course-students]]). Gap **G-18…G-20** (3 tab chưa có thiết kế), **G-23** (*Xem ở client* khi `DRAFT`). Quy tắc: [[concept-course-student-monitoring]].

## A14 · Chi tiết khóa học — Sinh viên đã đăng ký — `ADMIN · 14 Chi tiết khóa học sinh viên đã đăng ký.png`
- `/admin/courses/[courseId]/students`. InfoBanner → CLIENT·Danh sách đăng ký học (Khóa học của tôi). Tab **Sinh viên ([n])** active. Ô tìm "Tìm theo MSSV hoặc họ tên" · select trạng thái · nút **Xuất bảng điểm (CSV)**; bảng: MSSV · Họ tên · Ngày đăng ký · Tiến độ (thanh + %) · Bài hoàn thành `x/y` · Điểm kiểm tra TB · Hoạt động gần nhất · Trạng thái (Hoàn thành / Đang học / Không hoạt động / Chưa bắt đầu) · **Xem hồ sơ**; "Hiển thị 1–20 / [n] sinh viên" + phân trang.
- API `GET /admin/courses/:id/students`, `…/students/export` ([[api-admin-course-students]]). *Xem hồ sơ* → A16 (ẩn tới P09b).

## A15 · Quản lý sinh viên — `ADMIN · 15 Quản lý sinh viên.png`
- `/admin/students` (**chỉ ADMIN**). Breadcrumb *Quản trị › Người dùng › Sinh viên*. Nút **Xuất danh sách (CSV)**. 4 thẻ: Tổng sinh viên · Hoạt động 30 ngày qua · Chưa đăng ký khóa nào · Tài khoản bị khóa. Bộ lọc: tìm họ tên/MSSV/email · select khóa học · select trạng thái. Bảng: MSSV · Họ tên · Email · Khóa đã đăng ký · Tiến độ trung bình · Đăng nhập gần nhất · Tài khoản (Hoạt động / **Bị khóa**) · **Xem hồ sơ · Khóa/Mở khóa · Đặt lại mật khẩu**; phân trang. Không có nút thêm sinh viên.
- API `GET /admin/students[/summary|/export]`, `PATCH /admin/users/:id`, `POST …/reset-password` ([[api-admin-students]], [[concept-student-management]]).

## A16 · Hồ sơ & thống kê học tập của sinh viên — `ADMIN · 16 Hồ sơ và thống kê học tập của sinh viên.png`
- `/admin/students/[studentId]?courseId=`. Header (avatar chữ cái đầu, tên, chip, MSSV · email, ngày tạo · đăng nhập gần nhất, nút **Đặt lại mật khẩu**, **Khóa tài khoản**); 5 thẻ (Khóa đã đăng ký · Khóa đã hoàn thành · Bài học đã hoàn thành · Điểm kiểm tra TB · **Bài kiểm tra đã làm**); bảng *Khóa học đã đăng ký*; bảng *Kết quả bài kiểm tra* (+ chú thích F3.5); dòng thời gian *Hoạt động học tập gần đây*.
- API `GET /admin/students/:id` (ADMIN) hoặc `GET /admin/courses/:courseId/students/:studentId` (TEACHER chủ khóa; `scope = COURSE`). Quy tắc xem điểm/từng câu: [[adr-019-tiered-student-result-visibility]].
- Nhãn trạng thái tài khoản: A06 dùng "Khóa", A15/A16 dùng "Bị khóa" theo mockup (G-24).
