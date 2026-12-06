import { z } from 'zod';
import type { ExamStatus } from '../constants';
import type { AttemptReviewDto } from './exam';

export const examStatsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(50),
  sort: z.enum(['lastSubmittedAt', 'bestScore', 'fullName']).default('lastSubmittedAt'),
});

export type ExamStatsQuery = z.infer<typeof examStatsQuerySchema>;

export interface ExamStatsStudentRowDto {
  studentId: string;
  studentCode: string | null;
  fullName: string;
  attemptCount: number;
  bestScore: number;
  lastSubmittedAt: string;
  passed: boolean;
}

export interface ExamStatsDto {
  exam: {
    id: string;
    title: string;
    courseId: string;
    courseTitle: string;
    passScore: number;
    status: ExamStatus;
  };
  summary: {
    enrolledCount: number;
    submittedCount: number;
    completionRate: number;
    averageScore: number | null;
  };
  students: ExamStatsStudentRowDto[];
}

export interface StudentAttemptItemDto {
  id: string;
  attemptNo: number;
  score: number;
  correctCount: number;
  totalQuestions: number;
  passed: boolean;
  submittedAt: string;
  isBest: boolean;
}

export interface StudentAttemptsDto {
  student: {
    id: string;
    studentCode: string | null;
    fullName: string;
  };
  exam: {
    id: string;
    title: string;
    passScore: number;
  };
  attempts: StudentAttemptItemDto[];
}

export interface AdminAttemptReviewDto extends AttemptReviewDto {
  student: {
    id: string;
    studentCode: string | null;
    fullName: string;
  };
}
