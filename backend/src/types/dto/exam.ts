import { z } from 'zod';
import type { ExamStatus } from '../constants';

const UUID_REGEX = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;

export interface ExamAttemptSummaryDto {
  id: string;
  attemptNo: number;
  score: number;
  correctCount: number;
  totalQuestions: number;
  passed: boolean;
  submittedAt: string;
}

export interface ExamInfoDto {
  id: string;
  title: string;
  courseId: string;
  courseTitle: string;
  moduleId: string | null;
  status: ExamStatus;
  durationMinutes: number;
  passScore: number;
  questionCount: number;
  myAttempts: ExamAttemptSummaryDto[];
}

export interface ExamOptionDto {
  id: string;
  position: number;
  content: string;
}

export interface ExamQuestionDto {
  id: string;
  position: number;
  content: string;
  options: ExamOptionDto[];
}

export interface ExamQuestionsDto {
  examId: string;
  durationMinutes: number;
  questions: ExamQuestionDto[];
}

export const submitAnswerItemSchema = z.object({
  questionId: z.string().regex(UUID_REGEX, 'ID câu hỏi không hợp lệ.'),
  optionId: z.string().regex(UUID_REGEX, 'ID đáp án không hợp lệ.'),
});

export const submitAttemptReqSchema = z.object({
  answers: z.array(submitAnswerItemSchema),
});

export type SubmitAttemptReq = z.infer<typeof submitAttemptReqSchema>;

export interface SubmitAttemptResultDto {
  attemptId: string;
  attemptNo: number;
  correctCount: number;
  totalQuestions: number;
  score: number;
  passScore: number;
  passed: boolean;
  submittedAt: string;
}

export interface ExamResultRowDto {
  course: {
    id: string;
    title: string;
  };
  exam: {
    id: string;
    title: string;
    passScore: number;
  };
  attemptCount: number;
  bestScore: number;
  passed: boolean;
  lastSubmittedAt: string;
  bestAttemptId: string;
}

export interface AttemptReviewOptionDto {
  id: string;
  position: number;
  content: string;
  isCorrect: boolean;
}

export interface AttemptReviewQuestionDto {
  id: string;
  position: number;
  content: string;
  selectedOptionId: string | null;
  isCorrect: boolean;
  options: AttemptReviewOptionDto[];
}

export interface AttemptReviewDto {
  attempt: ExamAttemptSummaryDto;
  exam: {
    id: string;
    title: string;
    passScore: number;
    courseTitle: string;
  };
  questions: AttemptReviewQuestionDto[];
}
