---
id: api-admin-students
title: API — Admin: Quản lý sinh viên & Hồ sơ học tập (A15, A16)
type: api
status: proposed
tags: [api, admin, students, profile, csv]
related: [api-contracts, api-admin-users-dashboard, api-admin-course-students, concept-student-management, concept-course-student-monitoring, adr-019-tiered-student-result-visibility, adr-020-split-staff-students-reset-password, adr-021-derived-learning-activity, plan-phase-09b-admin-students, adr-022-remove-ai-rag]
source: "UI ADMIN 15, 16; bổ sung KB 2026-12-05"
updated: 2026-12-09
---
# API — Admin / Students

Quyền: 👑 **chỉ ADMIN** cho mọi endpoint trong file này (TEACHER ⇒ `403 FORBIDDEN`). Thao tác tài khoản (khóa/mở khóa, đặt lại mật khẩu) dùng `/admin/users/:userId…` ở [[api-admin-users-dashboard]]. **Khai báo route**: `/summary` và `/export` đặt **trước** `/:studentId`.

## DTO
```ts
interface AdminStudentRowDto { id: string; studentCode: string | null; fullName: string; email: string;
  enrolledCourseCount: number; averageProgress: number | null; lastLoginAt: ISODate | null;
  status: 'ACTIVE' | 'LOCKED'; createdAt: ISODate }
interface AdminStudentSummaryDto { totalCount: number; activeLast30DaysCount: number; notEnrolledCount: number; lockedCount: number }

type ActivityType = 'LESSON_COMPLETED' | 'EXAM_SUBMITTED' | 'COURSE_ENROLLED' | 'COURSE_COMPLETED';
interface StudentProfileDto {
  scope: 'ALL' | 'COURSE';                       // COURSE = hồ sơ phạm vi khóa dành cho GV
  student: { id: string; fullName: string; studentCode: string | null;
             email: string | null; status: 'ACTIVE'|'LOCKED' | null; createdAt: ISODate | null; lastLoginAt: ISODate | null };  // scope COURSE ⇒ các trường sau `studentCode` là null
  summary: { enrolledCourseCount: number; completedCourseCount: number; completedLessonCount: number;
             averageExamScore: number | null; examAttemptedCount: number };
  enrollments: { course: { id: string; title: string }; enrolledAt: ISODate; progressPercent: number;
                 completedLessonCount: number; totalLessonCount: number; lastActivityAt: ISODate | null; status: LearningStatus }[];
  examResults: { course: { id: string; title: string }; exam: { id: string; title: string }; attemptCount: number;
                 bestScore: number; passed: boolean; lastSubmittedAt: ISODate; canReviewAttempts: boolean }[];
  recentActivities: { type: ActivityType; courseId: string; courseTitle: string; targetName: string | null; score: number | null; occurredAt: ISODate }[];
}
```
`canReviewAttempts = (caller là chủ khóa của bài)` — chỉ khi `true` UI hiện link sang A08 ([[adr-013-exam-stats-owner-only]]). Không bao giờ trả `isCorrect`/đáp án từng câu ở đây.

## `GET /admin/students/summary` 👑
`{ "data": { "totalCount": 1240, "activeLast30DaysCount": 310, "notEnrolledCount": 85, "lockedCount": 3 } }` — định nghĩa ở [[concept-student-management]]. Có thể cache 30–60 s phía server.

## `GET /admin/students` 👑
Query: `q` (họ tên / MSSV / email chứa, không phân biệt hoa thường), `courseId` (chỉ SV đã ghi danh khóa này), `status=ACTIVE|LOCKED`, `page`, `pageSize` (mặc định 20, tối đa 100), `sort=createdAt|fullName|lastLoginAt|averageProgress` (mặc định `createdAt` giảm dần).
```json
{ "data": [ { "id": "u-1", "studentCode": "DH52301350", "fullName": "Lê Thanh Nhàn", "email": "na@stu.edu.vn",
              "enrolledCourseCount": 3, "averageProgress": 35, "lastLoginAt": "…", "status": "ACTIVE", "createdAt": "…" } ],
  "meta": { "page": 1, "pageSize": 20, "total": 1240, "totalPages": 62 } }
```
`averageProgress` = trung bình `progressPercent` của mọi ghi danh; `null` khi chưa ghi danh khóa nào. Nhãn chip: `ACTIVE` "Hoạt động", `LOCKED` "Bị khóa" (A15/A16).

## `GET /admin/students/export` 👑
Cùng query lọc (bỏ phân trang/sort). `text/csv; charset=utf-8` + BOM; tên file `danh-sach-sinh-vien_<YYYYMMDD>.csv`; cột & quy ước: [[concept-student-management]], [[concept-course-student-monitoring]] §5. Rate limit 10/phút.

## `GET /admin/students/:studentId` 👑
`StudentProfileDto` với `scope: "ALL"`. `404` nếu id không tồn tại **hoặc không phải `STUDENT`**. Giới hạn: `recentActivities` 20 mục mới nhất (UNION các nguồn, sắp `occurredAt` giảm dần); `examResults` sắp `lastSubmittedAt` giảm dần.

Ví dụ rút gọn:
```json
{ "data": { "scope": "ALL",
  "student": { "id": "u-1", "fullName": "Lê Thanh Nhàn", "studentCode": "DH52301350", "email": "na@stu.edu.vn", "status": "ACTIVE",
               "createdAt": "…", "lastLoginAt": "…" },
  "summary": { "enrolledCourseCount": 3, "completedCourseCount": 1, "completedLessonCount": 24, "averageExamScore": 6.33, "examAttemptedCount": 3 },
  "enrollments": [ { "course": { "id": "c-1", "title": "Nhập môn Python" }, "enrolledAt": "…", "progressPercent": 35,
                     "completedLessonCount": 6, "totalLessonCount": 17, "lastActivityAt": "…", "status": "IN_PROGRESS" } ],
  "examResults": [ { "course": { "id": "c-1", "title": "Nhập môn Python" }, "exam": { "id": "e-1", "title": "Kiểm tra Module 1" },
                     "attemptCount": 2, "bestScore": 8, "passed": true, "lastSubmittedAt": "…", "canReviewAttempts": false } ],
  "recentActivities": [ { "type": "EXAM_SUBMITTED", "courseId": "c-1", "courseTitle": "Nhập môn Python", "targetName": "Kiểm tra Module 1", "score": 8, "occurredAt": "…" } ] } }
```
`score` chỉ có ở `EXAM_SUBMITTED`; `targetName` là tên bài học / bài kiểm tra / `null` (đăng ký, hoàn thành khóa).

## Phía phạm vi khóa
`GET /admin/courses/:courseId/students/:studentId` trả cùng DTO với `scope: "COURSE"` ([[api-admin-course-students]]): `student.email/status/createdAt/lastLoginAt = null`; `summary`, `enrollments`, `examResults`, `recentActivities` chỉ gồm dữ liệu của khóa đó.

## Mã lỗi
Dùng sẵn `403`, `404`, `400`, `429`. Không thêm mã mới.
