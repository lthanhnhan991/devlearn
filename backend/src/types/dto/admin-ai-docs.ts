import { z } from 'zod';
import { DOC_STATUSES, type DocStatus } from '../constants';
import type { PaginationMeta } from './common';

const UUID_REGEX = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;

/** Mã lỗi chuẩn của tài liệu AI (api-admin-ai-docs). FE map sang tiếng Việt qua LABELS.aiDocError. */
export const AI_DOCUMENT_ERROR_CODES = [
  'NO_TEXT_LAYER',
  'DOWNLOAD_FAILED',
  'EMBEDDING_FAILED',
  'RAG_UNREACHABLE',
  'TIMEOUT',
] as const;
export type AiDocumentErrorCode = (typeof AI_DOCUMENT_ERROR_CODES)[number];

export interface AiDocumentDto {
  id: string;
  courseId: string;
  courseTitle: string;
  lessonId: string | null;
  fileName: string;
  fileUrl: string;
  status: DocStatus;
  errorMessage: AiDocumentErrorCode | null;
  uploadedAt: string;
}

export interface AiDocumentListMeta extends PaginationMeta {
  totalPages: number;
}

export const listAiDocumentsQuerySchema = z.object({
  courseId: z.string().regex(UUID_REGEX, 'ID khóa học không hợp lệ.').optional(),
  status: z.enum(DOC_STATUSES).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

export type ListAiDocumentsQuery = z.infer<typeof listAiDocumentsQuerySchema>;

/** Trường text của multipart POST /admin/ai-documents (file PDF đi kèm riêng). */
export const createAiDocumentReqSchema = z.object({
  courseId: z.string().regex(UUID_REGEX, 'ID khóa học không hợp lệ.'),
});

export type CreateAiDocumentReq = z.infer<typeof createAiDocumentReqSchema>;
