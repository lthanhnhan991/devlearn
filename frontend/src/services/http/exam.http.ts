import { apiClient } from '@/lib/api-client';
import type {
  ExamInfoDto,
  ExamQuestionsDto,
  SubmitAttemptReq,
  SubmitAttemptResultDto,
  ExamResultRowDto,
  AttemptReviewDto,
} from '@/types';

export async function getExam(examId: string): Promise<ExamInfoDto> {
  return apiClient.get<ExamInfoDto>(`/exams/${examId}`);
}

export async function getExamQuestions(examId: string): Promise<ExamQuestionsDto> {
  return apiClient.get<ExamQuestionsDto>(`/exams/${examId}/questions`);
}

export async function submitAttempt(
  examId: string,
  data: SubmitAttemptReq,
): Promise<SubmitAttemptResultDto> {
  return apiClient.post<SubmitAttemptResultDto>(`/exams/${examId}/attempts`, data);
}

export async function getMyExamResults(): Promise<ExamResultRowDto[]> {
  return apiClient.get<ExamResultRowDto[]>('/me/exam-results');
}

export async function getMyAttempt(attemptId: string): Promise<AttemptReviewDto> {
  return apiClient.get<AttemptReviewDto>(`/me/attempts/${attemptId}`);
}
