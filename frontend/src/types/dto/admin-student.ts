import { z } from 'zod';
import type { LearningStatus } from '../constants';

const UUID_REGEX = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;

export const ACTIVITY_TYPES = [
  'LESSON_COMPLETED',
  'EXAM_SUBMITTED',
  'COURSE_ENROLLED',
  'COURSE_COMPLETED',
] as const;

export type ActivityType = (typeof ACTIVITY_TYPES)[number];

export interface AdminStudentRowDto {
  id: string;
  studentCode: string | null;
  fullName: string;
  email: string;
  enrolledCourseCount: number;
  averageProgress: number | null;
  lastLoginAt: string | null;
  status: 'ACTIVE' | 'LOCKED';
  createdAt: string;
}

export interface AdminStudentSummaryDto {
  totalCount: number;
  activeLast30DaysCount: number;
  notEnrolledCount: number;
  lockedCount: number;
}

export interface StudentProfileEnrollmentDto {
  course: { id: string; title: string };
  enrolledAt: string;
  progressPercent: number;
  completedLessonCount: number;
  totalLessonCount: number;
  lastActivityAt: string | null;
  status: LearningStatus;
}

export interface StudentProfileExamResultDto {
  course: { id: string; title: string };
  exam: { id: string; title: string };
  attemptCount: number;
  bestScore: number;
  passed: boolean;
  lastSubmittedAt: string;
  canReviewAttempts: boolean;
}

export interface StudentProfileActivityDto {
  type: ActivityType;
  courseId: string;
  courseTitle: string;
  targetName: string | null;
  score: number | null;
  occurredAt: string;
}

export interface StudentProfileDto {
  scope: 'ALL' | 'COURSE';
  student: {
    id: string;
    fullName: string;
    studentCode: string | null;
    email: string | null;
    status: 'ACTIVE' | 'LOCKED' | null;
    createdAt: string | null;
    lastLoginAt: string | null;
  };
  summary: {
    enrolledCourseCount: number;
    completedCourseCount: number;
    completedLessonCount: number;
    averageExamScore: number | null;
    /** Số bài kiểm tra khác nhau đã nộp ít nhất một lượt (thay cho thẻ "Câu hỏi AI"). */
    examAttemptedCount: number;
  };
  enrollments: StudentProfileEnrollmentDto[];
  examResults: StudentProfileExamResultDto[];
  recentActivities: StudentProfileActivityDto[];
}

export const adminStudentsQuerySchema = z.object({
  q: z.string().trim().max(100).optional(),
  courseId: z.string().regex(UUID_REGEX, 'ID khóa học không hợp lệ.').optional(),
  status: z.enum(['ACTIVE', 'LOCKED']).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
  sort: z
    .enum(['createdAt', 'fullName', 'lastLoginAt', 'averageProgress'])
    .default('createdAt'),
});

export type AdminStudentsQuery = z.infer<typeof adminStudentsQuerySchema>;

export const adminStudentsExportQuerySchema = z.object({
  q: z.string().trim().max(100).optional(),
  courseId: z.string().regex(UUID_REGEX, 'ID khóa học không hợp lệ.').optional(),
  status: z.enum(['ACTIVE', 'LOCKED']).optional(),
});

export type AdminStudentsExportQuery = z.infer<typeof adminStudentsExportQuerySchema>;
