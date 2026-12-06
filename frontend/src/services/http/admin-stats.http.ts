import { apiClient } from '@/lib/api-client';
import type {
  ExamStatsDto,
  ExamStatsQuery,
  StudentAttemptsDto,
  AdminAttemptReviewDto,
} from '@/types';

export interface ExamStatsMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface ExamStatsResponse {
  data: ExamStatsDto;
  meta: ExamStatsMeta;
}

export async function getAdminExamStats(
  examId: string,
  query?: Partial<ExamStatsQuery>,
): Promise<ExamStatsResponse> {
  const params = new URLSearchParams();
  if (query?.page) params.set('page', String(query.page));
  if (query?.pageSize) params.set('pageSize', String(query.pageSize));
  if (query?.sort) params.set('sort', query.sort);

  const qs = params.toString();
  const path = qs ? `/admin/exam-stats/exams/${examId}?${qs}` : `/admin/exam-stats/exams/${examId}`;
  return apiClient.getWithMeta<ExamStatsDto, ExamStatsMeta>(path);
}

export async function getAdminStudentExamAttempts(
  examId: string,
  studentId: string,
): Promise<StudentAttemptsDto> {
  return apiClient.get<StudentAttemptsDto>(
    `/admin/exam-stats/exams/${examId}/students/${studentId}/attempts`,
  );
}

export async function getAdminAttemptReview(
  attemptId: string,
): Promise<AdminAttemptReviewDto> {
  return apiClient.get<AdminAttemptReviewDto>(`/admin/exam-stats/attempts/${attemptId}`);
}
