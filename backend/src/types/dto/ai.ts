import { z } from 'zod';

export const AI_QUESTION_MAX_LENGTH = 1000;

/** Nguồn trích dẫn gửi cho FE (đã bỏ `score` của RAG). */
export interface SourceDto {
  documentId: string;
  fileName: string;
  page: number;
  snippet: string;
}

export interface AiCourseOptionDto {
  id: string;
  title: string;
  hasReadyDocuments: boolean;
}

export interface AiMessageDto {
  id: string;
  question: string;
  answer: string;
  /** Suy ra từ `sources.length > 0`. */
  found: boolean;
  sources: SourceDto[];
  createdAt: string;
}

export const askReqSchema = z.object({
  question: z
    .string()
    .trim()
    .min(1, 'Vui lòng nhập câu hỏi.')
    .max(AI_QUESTION_MAX_LENGTH, `Câu hỏi tối đa ${AI_QUESTION_MAX_LENGTH} ký tự.`),
});

export type AskReq = z.infer<typeof askReqSchema>;
export type AskRes = AiMessageDto;

export const aiMessagesQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(50),
});

export type AiMessagesQuery = z.infer<typeof aiMessagesQuerySchema>;
