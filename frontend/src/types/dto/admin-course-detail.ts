import { z } from 'zod';
import {
  COURSE_LEVELS,
  COURSE_STATUSES,
  EXAM_STATUSES,
  LEARNING_STATUSES,
  type CourseLevel,
  type CourseStatus,
  type ExamStatus,
  type LearningStatus,
} from '../constants';
import type { TopicRefDto } from './topic';

export interface AdminCourseOverviewDto {
  course: {
    id: string;
    title: string;
    description: string;
    status: CourseStatus;
    topic: TopicRefDto;
    level: CourseLevel;
    teacher: {
      id: string;
      fullName: string;
    };
    createdAt: string;
    totalDurationMinutes: number;
    enrollmentCount: number;
  };
  summary: {
    enrolledCount: number;
    averageProgress: number;
    completedCount: number;
    averageExamScore: number | null;
  };
  progressDistribution: {
    notStarted: number;
    low: number;
    mid: number;
    full: number;
  };
  structure: {
    modules: {
      id: string;
      title: string;
      position: number;
      lessonCount: number;
      publishedLessonCount: number;
      examCount: number;
      status: CourseStatus;
    }[];
    finalExam: {
      id: string;
      title: string;
      status: ExamStatus;
    } | null;
  };
}

export interface CourseStudentRowDto {
  studentId: string;
  studentCode: string | null;
  fullName: string;
  enrolledAt: string;
  progressPercent: number;
  completedLessonCount: number;
  totalLessonCount: number;
  averageExamScore: number | null;
  lastActivityAt: string | null;
  status: LearningStatus;
}

export const courseStudentsQuerySchema = z.object({
  q: z.string().trim().max(100).optional(),
  status: z.enum(LEARNING_STATUSES).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
  sort: z
    .enum(['enrolledAt', 'fullName', 'progress', 'lastActivity'])
    .default('enrolledAt'),
});

export type CourseStudentsQuery = z.infer<typeof courseStudentsQuerySchema>;

export const courseStudentsExportQuerySchema = z.object({
  q: z.string().trim().max(100).optional(),
  status: z.enum(LEARNING_STATUSES).optional(),
});

export type CourseStudentsExportQuery = z.infer<typeof courseStudentsExportQuerySchema>;

// Re-export unused consts check prevention
export { COURSE_LEVELS, COURSE_STATUSES, EXAM_STATUSES };
