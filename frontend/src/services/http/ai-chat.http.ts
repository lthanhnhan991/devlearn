import { apiClient } from '@/lib/api-client';
import type { AiCourseOptionDto, AiMessageDto, AskReq, AskRes } from '@/types';

/** Tên hàm có tiền tố `Ai` để không trùng các export khác trong `services/index.ts` (vd. catalog). */
export async function getAiCourses(): Promise<AiCourseOptionDto[]> {
  return apiClient.get<AiCourseOptionDto[]>('/ai/courses');
}

export async function getAiMessages(courseId: string, limit?: number): Promise<AiMessageDto[]> {
  const path = limit
    ? `/ai/courses/${courseId}/messages?limit=${limit}`
    : `/ai/courses/${courseId}/messages`;
  return apiClient.get<AiMessageDto[]>(path);
}

export async function askAi(courseId: string, question: string): Promise<AskRes> {
  const body: AskReq = { question };
  return apiClient.post<AskRes>(`/ai/courses/${courseId}/ask`, body);
}

export const aiChatService = {
  getCourses: getAiCourses,
  getMessages: getAiMessages,
  ask: askAi,
};
