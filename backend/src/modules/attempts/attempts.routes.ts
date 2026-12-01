/**
 * ============================================================================
 * MODULE: ATTEMPTS & EXAM RESULTS (Kết quả kiểm tra & Xem lại bài làm - SV)
 * ============================================================================
 * Danh sách API:
 * - GET  /api/v1/me/exam-results         : Danh sách kết quả kiểm tra (điểm cao nhất mỗi bài)
 * - GET  /api/v1/me/attempts/:attemptId  : Xem lại chi tiết đáp án một lượt làm của chính mình
 * (Route POST /api/v1/exams/:examId/attempts được gắn trong exams.routes.ts)
 * ============================================================================
 */

import { Router } from 'express';
import { attemptsController } from './attempts.controller';
import { authenticate } from '../../middlewares/authenticate';

export const meAttemptsRouter = Router();

meAttemptsRouter.use(authenticate);

meAttemptsRouter.get('/exam-results', attemptsController.getMyExamResults);
meAttemptsRouter.get('/attempts/:attemptId', attemptsController.getMyAttemptReview);
