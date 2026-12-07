/**
 * ============================================================================
 * MODULE: AI DOCUMENTS (Tài liệu cho Trợ lý AI — màn A05, UC11)
 * ============================================================================
 * Danh sách API (mount ở /api/v1/admin/ai-documents):
 * - GET    /                        : Danh sách tài liệu (courseId, status, page, pageSize)
 * - POST   /                        : Tải PDF (multipart: courseId + file) → 202
 * - POST   /:documentId/reingest    : Nạp lại → 202 (DOCUMENT_BUSY nếu đang xử lý)
 * - DELETE /:documentId             : Xóa → 204 (RAG lỗi ⇒ 502 AI_UNAVAILABLE, giữ bản ghi)
 * ============================================================================
 */

import { Router } from 'express';
import { aiDocumentsController } from './ai-documents.controller';
import { authenticate, requireRole } from '../../middlewares/authenticate';
import { uploadMiddleware } from '../../middlewares/upload';

export const adminAiDocumentsRouter = Router();

adminAiDocumentsRouter.use(authenticate, requireRole('TEACHER', 'ADMIN'));

adminAiDocumentsRouter.get('/', aiDocumentsController.list);
adminAiDocumentsRouter.post('/', uploadMiddleware.single('file'), aiDocumentsController.upload);
adminAiDocumentsRouter.post('/:documentId/reingest', aiDocumentsController.reingest);
adminAiDocumentsRouter.delete('/:documentId', aiDocumentsController.remove);
