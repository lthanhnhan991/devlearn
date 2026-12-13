---
id: FILE_MAPPING_ADMIN
title: FILE_MAPPING — ADMIN (Giảng viên/Quản trị)
type: log
status: living
tags: [mapping, traceability, admin]
related: [plan-phase-05b-admin-ui-sync, plan-phase-06b-admin-course-detail, plan-phase-09b-admin-students, FILE_MAPPING, PROGRESS, ui-screens-admin, agent-rules, api-contracts, adr-016-manual-type-sync]
source: "Tổng hợp từ ui-screens-admin + api-admin-*"
updated: 2026-12-13
---
# FILE_MAPPING — ADMIN

Quy ước trạng thái: `⬜ TODO` → `🎨 UI+Wire` → `🛠 BE done` → `✅ Đã test` (chi tiết ở [[FILE_MAPPING]]). Tất cả page ở `W:app/admin/(panel)/…` trừ đăng nhập.

| Tiền tố | Đường dẫn thật |
|---|---|
| `W:` | `frontend/src/` |
| `A:` | `backend/src/` |
| `C:` | nguồn `backend/src/types/` · bản copy `frontend/src/types/` (chỉ sửa ở backend rồi `./sync-types.sh`) |
| `R:` | `rag-service/app/` |

| ID | Tính năng (UC) | Màn | File page (UI) | Component chính | Service FE | API | Module BE | Prisma | Phase | Trạng thái |
|---|---|---|---|---|---|---|---|---|---|---|
| AD-01 | Đăng nhập quản trị (UC02) | A00 | `W:app/admin/login/page.tsx` | `AdminLoginForm` | `auth.service.ts` | `POST /auth/admin/login` | `A:modules/auth/` | User | P01 | ✅ Tested |
| AD-02 | Dashboard (UC14) | A01 | `…/(panel)/page.tsx` | `StatCard`, `CompletionBarChart`, `ActivityTable` | `dashboard.http.ts` | `GET /admin/dashboard` | `A:modules/dashboard/` | Enrollment, Attempt, AiMessage | P09 | ✅ Đã test |
| AD-03 | Quản lý khóa học (UC08) | A02 | `…/courses/page.tsx` | `CourseTable`, `CourseFormModal`, `ConfirmDialog` | `admin-course.service.ts` | `GET/POST /admin/courses`, `GET/PATCH/DELETE /admin/courses/:id`, `PATCH …/status` | `A:modules/courses/` | Course | P04 | ✅ Đã test |
| AD-04 | Soạn module & bài học (UC09) | A03 | `…/lessons/page.tsx` | `StructureTree`, `LessonForm`, `ModuleDialog` | `admin-content.service.ts` | `GET …/structure`, module & lesson CRUD, `PUT …/order` | `A:modules/modules/`, `lessons/` | Module, Lesson | P04 | ✅ Đã test |
| AD-05 | Upload video/PDF bài học (UC09, UC11) | A03 | (cùng AD-04) | `FileDropzone`, `UploadProgress` | `admin-content.service.ts` | `POST /admin/lessons/:id/upload` | `A:modules/lessons/` + `lib/cloudinary` | Lesson, AiDocument | P04 | ✅ Đã test |
| AD-06 | Xem trước bài học ở client (UC09) | A03 | `…/lessons/[lessonId]/preview/page.tsx` | `LessonViewer` (tái dùng) | `admin-content.service.ts` | `GET /admin/lessons/:id` | `A:modules/lessons/` | Lesson | P04 | ✅ Đã test |
| AD-07 | Quản lý bài kiểm tra & câu hỏi (UC10) | A04 | `…/exams/page.tsx` | `ExamList`, `QuestionEditor`, `ExamStatusControl` | `admin-exam.http.ts` | `GET/POST …/courses/:id/exams`, exam CRUD & status, question CRUD | `A:modules/exams/` | Exam, Question, Option | P06 | ✅ Đã test |
| AD-08 | Thống kê bài kiểm tra (UC12) | A07 | `…/exam-stats/page.tsx` | `ExamStatsHeader`, `StudentResultTable` | `admin-stats.http.ts` | `GET /admin/exam-stats/exams/:id` | `A:modules/exam-stats/` | Attempt, Enrollment | P06 | ✅ Đã test |
| AD-09 | Chi tiết bài làm SV (UC12) | A08 | `…/exam-stats/[examId]/students/[studentId]/page.tsx` | `AttemptReview`, `AttemptSelect` | `admin-stats.http.ts` | `GET …/students/:sid/attempts`, `GET …/attempts/:id` | `A:modules/exam-stats/` | Attempt, Answer | P06 | ✅ Đã test |
| AD-10 | Tài liệu AI (UC11, UC15) | A05 | `…/ai-documents/page.tsx` | `AiDocumentsManager`, `AiDocumentTable`, `FileDropzone` | `admin-ai-docs.http.ts` | `GET/POST /admin/ai-documents`, `POST …/reingest`, `DELETE …` | `A:modules/ai-documents/` | AiDocument | P08 | ⛔ Gỡ ở P11 |
| AD-11 | **Nhân sự** (UC13) — *đổi từ "Người dùng" 2026-12-05* | A06 | `…/(panel)/staff/page.tsx` | `StaffTable`, `StaffFormDialog`, `ConfirmDialog`, `AdminPager` | `admin-staff.http.ts` | `GET/POST /admin/staff`, `PATCH /admin/users/:id` | `A:modules/staff/`, `users/` | User, Course | P09 | ✅ Đã test |
| AD-12 | AdminShell + sidebar + guards | A01–A08 | `…/(panel)/layout.tsx` | `AdminShell`, `AdminSidebar`, `AdminTopbar`, `InfoBanner` | — | `GET /auth/me` | — | — | P01 | ✅ Tested |
| AD-13 | Quản lý chủ đề (thêm/sửa/sắp xếp/bật-tắt; [[adr-018-dynamic-topics]]) | A09 | `…/(panel)/topics/page.tsx` | `TopicTable`, `TopicFormModal`, `ConfirmDialog` | `admin-topic.service.ts` | `GET/POST /admin/topics`, `PATCH /admin/topics/:id`, `PUT /admin/topics/order`, `DELETE /admin/topics/:id` | `A:modules/topics/` | Topic | P04 (P02b) | ✅ Tested |
| AD-14 | Chi tiết khóa — Tổng quan (UC08) | A13 | `…/(panel)/courses/[courseId]/page.tsx` (+ `layout.tsx` tabs) | `CourseDetailShell`, `StatCard`, `ProgressDistribution` | `admin-course-detail.http.ts` | `GET /admin/courses/:id/overview` | `A:modules/course-students/` | Enrollment, LessonProgress, Attempt | P06b | ✅ Đã test |
| AD-15 | Sinh viên của khóa + xuất bảng điểm CSV | A14 | `…/courses/[courseId]/students/page.tsx` | `StudentProgressTable`, `Pagination` | `admin-course-detail.http.ts` | `GET /admin/courses/:id/students`, `…/students/export` | `A:modules/course-students/`, `lib/csv.ts` | Enrollment, LessonProgress, Attempt, AiMessage | P06b | ✅ Đã test |
| AD-16 | Quản lý sinh viên + KPI + xuất CSV | A15 | `…/(panel)/students/page.tsx` | `AdminStudentsView`, `StudentTable`, `StatCard` | `admin-student.http.ts` | `GET /admin/students[/summary\|/export]` | `A:modules/students/` | User, Enrollment | P09b | ✅ Đã test |
| AD-17 | Hồ sơ & thống kê học tập SV (+ phạm vi khóa) | A16 | `…/students/[studentId]/page.tsx` | `AdminStudentProfileView`, `ActivityTimeline`, `StatCard` | `admin-student.http.ts` | `GET /admin/students/:id`, `GET /admin/courses/:id/students/:sid` | `A:modules/students/` | User, Enrollment, Attempt, AiMessage | P09b | ✅ Đã test |
| AD-18 | Đặt lại mật khẩu (Nhân sự & Sinh viên) | A06, A15, A16 | (dialog dùng chung) | `ResetPasswordDialog`, `TempPasswordModal` | `admin-staff.http.ts` | `POST /admin/users/:id/reset-password` | `A:modules/users/` | User | P09 | ✅ Đã test |
| AD-19 | Đồng bộ nền tảng Admin: sidebar theo vai trò, nút *Chi tiết* ở A02, migration `p05b_user_activity`, drawer chủ đề A10–A12 | A02, A09–A12 | `features/admin/nav.ts`, `…/courses/page.tsx`, `…/topics/page.tsx` | `AdminSidebar`, `CourseTable`, `AdminTopicsView` | — | — | `A:modules/auth/` (`last_login_at`, `password_changed_at`) | User, Topic | P05b | ✅ Đã test |
| AD-20 | **Gỡ AI/RAG ở phía Admin**: bỏ A05, tab *Tài liệu AI* (A13), thẻ AI (A01, A16), `lastActivityAt` 2 nguồn | A01, A05, A13, A16 | `features/admin/nav.ts`, `…/courses/[courseId]/ai-documents/` (đã xóa) | `AiDocumentsManager`, `AiDocumentTable` (đã xóa) | `admin-ai-docs.http.ts` (đã xóa) | — | `A:modules/dashboard/`, `students/`, `course-students/` | — | P11 | ✅ Đã test |
| AD-21 | **Bài kiểm tra v2**: trình soạn 2–8 lựa chọn, gỡ mềm, **Nhập JSON** | A04 | `…/(panel)/exams/page.tsx` | `AdminExamsView`, `QuestionEditorDrawer`, `ImportQuestionsModal` | `admin-exam.http.ts` | `POST/PUT/DELETE …/questions`, `POST …/questions/import` | `A:modules/exams/` | Exam, Question, Option, Attempt | P12 | ✅ Đã test |


## Ghi chú
- AD-12 (AdminShell/sidebar) và AD-13 (chủ đề) đã ✅ Tested theo thiết kế cũ; điều chỉnh theo mockup mới nằm ở AD-19 / P05b.
- Nhân sự/Sinh viên: nhóm sidebar **NGƯỜI DÙNG** chỉ ADMIN; route cũ `/admin/users` **không còn dùng** (chưa từng được triển khai).
- Thống kê (AD-08/09) **owner-only** — test 403 bắt buộc ([[adr-013-exam-stats-owner-only]]).
- AD-05 với PDF tạo `ai_document` tự động ([[adr-010-unify-documents-into-ai-documents]]; *đã bỏ ở P11*) — kiểm cùng AD-10.
- Các **gap thiết kế** của từng màn: [[delta-vs-thesis]] §4.
- **2026-12-07** — AD-02 (A01 Dashboard), AD-11 (A06 Nhân sự) và AD-18 (đặt lại mật khẩu) → ✅ Đã test trên trình duyệt theo xác nhận của Tech Lead (P09, phần Backend + Frontend A01/A06). `W:app/admin/(panel)/AdminDashboardView.tsx`, `W:app/admin/(panel)/staff/AdminStaffView.tsx` (bọc `AdminOnlyGuard`); component dùng chung cho P09b: `ResetPasswordDialog`, `TempPasswordModal`, `ConfirmDialog`, `AdminDialog`, `AdminPager`, hook `useStaffList`. Dashboard: ADMIN `scope=ALL`, TEACHER `scope=OWN`. Mục Sinh viên (AD-16, AD-17) vẫn ⬜ TODO ở P09b.
- **2026-12-07** — AD-10 (A05, P08) → ✅ Đã test theo xác nhận của Tech Lead. `AiDocumentsManager` dùng chung cho A05 và tab `ai-documents` của chi tiết khóa (`W:app/admin/(panel)/courses/[courseId]/ai-documents/page.tsx`); mục "Tài liệu AI" đã bật ở `features/admin/nav.ts`. Phân quyền theo guard `admin-courses`: GV chỉ thao tác trên khóa/tài liệu của mình, ADMIN thao tác tất cả. AD-05 (PDF bài học) giờ tự động ingest vào RAG; xóa/thay PDF bài học xóa vector trước (RAG lỗi ⇒ `502/504`, giữ nguyên dữ liệu).
- **2026-12-09** — AD-10 (A05 Tài liệu AI) → **⛔ Gỡ ở P11**; AD-02 (A01) và AD-17 (A16) đổi thẻ AI sang chỉ số bài kiểm tra; AD-05 (PDF bài học) không còn ingest ([[adr-022-remove-ai-rag]]). AD-07 (A04) mở rộng ở AD-21 ([[adr-023-exam-v2-soft-retire-history]]). Các dòng AD-10 giữ làm lịch sử.
- **2026-12-13** — **P11 & P12 ✅ Đã test**: Tech Lead nghiệm thu AD-20 (gỡ AI/RAG phía Admin: bỏ A05, bỏ tab Tài liệu AI ở A13, cập nhật A01/A16/A14) và AD-21 (Bài kiểm tra v2 ở A04: `QuestionEditorDrawer` 2–8 lựa chọn, `ImportQuestionsModal`, gỡ mềm giữ lịch sử, ràng buộc `module_id`).
