/**
 * ============================================================================
 * MODULE: AI CHAT (Trợ lý AI phía sinh viên — màn C07, UC07)
 * ============================================================================
 * Danh sách API (mount ở /api/v1/ai, chỉ STUDENT):
 * - GET  /courses                      : Các khóa đã ghi danh (kèm hasReadyDocuments)
 * - GET  /courses/:courseId/messages   : Lịch sử hỏi đáp
 * - POST /courses/:courseId/ask        : Đặt câu hỏi (rate limit 10 request/phút/người dùng)
 * ============================================================================
 */

import { Router } from 'express';
import { aiChatController } from './ai-chat.controller';
import { authenticate, requireRole } from '../../middlewares/authenticate';
import { createUserRateLimiter } from '../../middlewares/rate-limit';

const askRateLimit = createUserRateLimiter({
  windowMs: 60_000,
  max: 10,
  message: 'Bạn hỏi quá nhanh. Vui lòng thử lại sau 1 phút.',
});

export const aiChatRouter = Router();

aiChatRouter.use(authenticate, requireRole('STUDENT'));

aiChatRouter.get('/courses', aiChatController.listCourses);
aiChatRouter.get('/courses/:courseId/messages', aiChatController.listMessages);
aiChatRouter.post('/courses/:courseId/ask', askRateLimit, aiChatController.ask);
