import { apiClient } from '@/lib/api-client';
import type {
  AdminExamRowDto,
  AdminExamDto,
  AdminQuestionDto,
  CreateAdminExamReq,
  UpdateAdminExamReq,
  QuestionInput,
  UpdateAdminQuestionRes,
  DeleteAdminQuestionRes,
  ImportMode,
  ImportQuestionsRes,
  ExamStatus,
} from '@/types';

export async function listAdminCourseExams(courseId: string): Promise<AdminExamRowDto[]> {
  return apiClient.get<AdminExamRowDto[]>(`/admin/courses/${courseId}/exams`);
}

export async function createAdminExam(
  courseId: string,
  data: CreateAdminExamReq,
): Promise<AdminExamDto> {
  return apiClient.post<AdminExamDto>(`/admin/courses/${courseId}/exams`, data);
}

export async function getAdminExam(examId: string): Promise<AdminExamDto> {
  return apiClient.get<AdminExamDto>(`/admin/exams/${examId}`);
}

export async function updateAdminExam(
  examId: string,
  data: UpdateAdminExamReq,
): Promise<AdminExamDto> {
  return apiClient.patch<AdminExamDto>(`/admin/exams/${examId}`, data);
}

export async function updateAdminExamStatus(
  examId: string,
  status: ExamStatus,
): Promise<AdminExamDto> {
  return apiClient.patch<AdminExamDto>(`/admin/exams/${examId}/status`, { status });
}

export async function deleteAdminExam(examId: string): Promise<void> {
  return apiClient.delete<void>(`/admin/exams/${examId}`);
}

export async function createAdminQuestion(
  examId: string,
  data: QuestionInput,
): Promise<AdminQuestionDto> {
  return apiClient.post<AdminQuestionDto>(`/admin/exams/${examId}/questions`, data);
}

export async function updateAdminQuestion(
  questionId: string,
  data: QuestionInput,
): Promise<UpdateAdminQuestionRes> {
  return apiClient.put<UpdateAdminQuestionRes>(`/admin/questions/${questionId}`, data);
}

export async function deleteAdminQuestion(questionId: string): Promise<DeleteAdminQuestionRes> {
  return apiClient.delete<DeleteAdminQuestionRes>(`/admin/questions/${questionId}`);
}

export async function reorderAdminQuestions(
  examId: string,
  orderedIds: string[],
): Promise<{ orderedIds: string[] }> {
  return apiClient.put<{ orderedIds: string[] }>(`/admin/exams/${examId}/questions/order`, {
    orderedIds,
  });
}

export async function importAdminQuestions(
  examId: string,
  params: { mode: ImportMode; dryRun: boolean; payload: unknown },
): Promise<ImportQuestionsRes> {
  return apiClient.post<ImportQuestionsRes>(
    `/admin/exams/${examId}/questions/import?mode=${params.mode}&dryRun=${params.dryRun}`,
    params.payload,
  );
}
