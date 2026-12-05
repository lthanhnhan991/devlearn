---
id: api-admin-course-students
title: API — Admin: Chi tiết khóa & Sinh viên của khóa (A13, A14, xuất bảng điểm CSV)
type: api
status: proposed
tags: [api, admin, course, students, csv]
related: [api-contracts, api-admin-courses, api-admin-students, api-admin-exam-stats, concept-course-student-monitoring, concept-student-management, adr-013-exam-stats-owner-only, adr-019-tiered-student-result-visibility, adr-021-derived-learning-activity, plan-phase-06b-admin-course-detail]
source: "UI ADMIN 13, 14; bổ sung KB 2026-12-05"
updated: 2026-12-05
---
# API — Admin / Course detail & students

Quyền: 🧑‍🏫 — TEACHER chỉ khóa của mình (👤), ADMIN mọi khóa (🌐). Dùng `assertCourseOwner` (**Admin được qua**), khác [[api-admin-exam-stats]]. Không phải chủ ⇒ `403 FORBIDDEN`; khóa không tồn tại ⇒ `404`. Định nghĩa chỉ số, trạng thái: [[concept-course-student-monitoring]].

Phần tiêu đề trang (tên, trạng thái, nút Gỡ xuất bản/Sửa) dùng lại `GET /admin/courses/:id` và `PATCH …` ở [[api-admin-courses]]. Tab *Nội dung* dùng `GET /admin/courses/:id/structure` ([[api-admin-content]]); tab *Bài kiểm tra* dùng `GET /admin/courses/:id/exams` ([[api-admin-exams]]); tab *Tài liệu AI* dùng `GET /admin/ai-documents?courseId=` ([[api-admin-ai-docs]], từ P08).

## DTO
```ts
type LearningStatus = 'COMPLETED' | 'IN_PROGRESS' | 'INACTIVE' | 'NOT_STARTED';   // nhãn: labels.ts

interface AdminCourseOverviewDto {
  course: { id: string; title: string; description: string; status: 'DRAFT'|'PUBLISHED'; topic: TopicRefDto; level: LevelCode;
            teacher: PersonRefDto; createdAt: ISODate; totalDurationMinutes: number; enrollmentCount: number };
  summary: { enrolledCount: number; averageProgress: number; completedCount: number; averageExamScore: number | null };
  progressDistribution: { notStarted: number; low: number; mid: number; full: number };   // 0% | 1–49% | 50–99% | 100%
  structure: { modules: { id: string; title: string; position: number; lessonCount: number; publishedLessonCount: number;
                          examCount: number; status: 'PUBLISHED'|'DRAFT' }[];
               finalExam: { id: string; title: string; status: 'DRAFT'|'OPEN'|'CLOSED' } | null };
}
interface CourseStudentRowDto {
  studentId: string; studentCode: string | null; fullName: string; enrolledAt: ISODate;
  progressPercent: number; completedLessonCount: number; totalLessonCount: number;
  averageExamScore: number | null; lastActivityAt: ISODate | null; status: LearningStatus;
}
```
(Không trả email của SV trong API khóa — tối thiểu hóa dữ liệu cho GV.)

## `GET /admin/courses/:courseId/overview` 🧑‍🏫
```json
{ "data": {
  "course": { "id": "c-1", "title": "Nhập môn Python", "description": "…", "status": "PUBLISHED",
              "topic": { "id": "tp-1", "name": "Lập trình", "slug": "lap-trinh", "color": "#1D5E8C", "icon": "code" }, "level": "BEGINNER",
              "teacher": { "id": "t-1", "fullName": "Nguyễn Văn A" }, "createdAt": "…", "totalDurationMinutes": 210, "enrollmentCount": 40 },
  "summary": { "enrolledCount": 40, "averageProgress": 58, "completedCount": 9, "averageExamScore": 6.84 },
  "progressDistribution": { "notStarted": 6, "low": 12, "mid": 13, "full": 9 },
  "structure": { "modules": [ { "id": "m-1", "title": "Làm quen Python", "position": 0, "lessonCount": 6, "publishedLessonCount": 6, "examCount": 1, "status": "PUBLISHED" } ],
                 "finalExam": null } } }
```
`totalDurationMinutes` = tổng `duration_seconds` bài **đã xuất bản** ÷ 60 (làm tròn lên; bài PDF/không có thời lượng tính 0). `averageProgress`: `0` khi `enrolledCount = 0`; `averageExamScore: null` khi chưa ai nộp. Tổng bốn ô `progressDistribution` = `enrolledCount`.

## `GET /admin/courses/:courseId/students` 🧑‍🏫
Query: `q` (MSSV hoặc họ tên chứa, không phân biệt hoa thường; ký tự `% _ \` được escape), `status=COMPLETED|IN_PROGRESS|INACTIVE|NOT_STARTED`, `page`, `pageSize` (mặc định 20, tối đa 100), `sort=enrolledAt|fullName|progress|lastActivity` (mặc định `enrolledAt` giảm dần; hòa ⇒ `studentId`).
```json
{ "data": [ { "studentId": "u-1", "studentCode": "DH52301350", "fullName": "Lê Thanh Nhàn", "enrolledAt": "…",
              "progressPercent": 35, "completedLessonCount": 6, "totalLessonCount": 17, "averageExamScore": 8,
              "lastActivityAt": "2026-12-01T03:00:00.000Z", "status": "IN_PROGRESS" } ],
  "meta": { "page": 1, "pageSize": 20, "total": 40, "totalPages": 2 } }
```
`status` được tính **trong SQL** để lọc/phân trang đúng (bảng ở concept §2). `meta.total` là tổng sau lọc; tổng chưa lọc = `enrollmentCount`.

## `GET /admin/courses/:courseId/students/export` 🧑‍🏫
Cùng query lọc (`q`, `status`; bỏ `page/pageSize/sort`). Trả **`text/csv; charset=utf-8`** (không envelope) với BOM, `Content-Disposition: attachment; filename*=UTF-8''bang-diem_<slug>_<YYYYMMDD>.csv`, `Cache-Control: no-store`. Cột & chống formula injection: [[concept-course-student-monitoring]] §5. Ghi dòng theo luồng (cursor) để không giữ cả bảng trong bộ nhớ. Lỗi vẫn trả JSON envelope. Rate limit 10 lần/phút/người dùng (`429`).

## `GET /admin/courses/:courseId/students/:studentId` 🧑‍🏫
Hồ sơ **phạm vi khóa** (`scope: "COURSE"`) — `StudentProfileDto` ở [[api-admin-students]]. `404` nếu SV chưa ghi danh khóa này. TEACHER chỉ gọi được cho khóa của mình.

## Mã lỗi
Dùng sẵn: `403 FORBIDDEN`, `404 NOT_FOUND`, `400 VALIDATION_ERROR`, `429 RATE_LIMITED`. Không thêm mã mới.
