/**
 * ============================================================================
 * MODULE: INTERNAL (callback RAG → Backend) — KHÔNG thuộc /api/v1 công khai
 * ============================================================================
 * Danh sách API (mount ở /internal, header X-Internal-Key, chặn ở reverse proxy):
 * - POST /internal/ai-documents/:documentId/status : RAG báo kết quả nạp tài liệu
 * ============================================================================
 */

import { Router } from 'express';
import { internalController } from './internal.controller';
import { requireInternalKey } from '../../middlewares/internal-key';

export const internalRouter = Router();

internalRouter.use(requireInternalKey);

internalRouter.post('/ai-documents/:documentId/status', internalController.postAiDocumentStatus);
