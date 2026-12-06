/**
 * ============================================================================
 * MODULE: ADMIN EXAM STATS (Thống kê bài kiểm tra - Owner-only theo ADR-013)
 * ============================================================================
 * Danh sách API:
 * - GET /api/v1/admin/exam-stats/exams/:examId                      : Thống kê tổng quan + bảng sinh viên đã làm bài
 * - GET /api/v1/admin/exam-stats/exams/:examId/students/:studentId/attempts : Danh sách lượt làm của 1 sinh viên
 * - GET /api/v1/admin/exam-stats/attempts/:attemptId                : Chi tiết bài làm (từng câu) của sinh viên
 * ============================================================================
 */

import { Router } from 'express';
import { examStatsController } from './exam-stats.controller';
import { authenticate, requireRole } from '../../middlewares/authenticate';

export const adminExamStatsRouter = Router();

adminExamStatsRouter.use(authenticate, requireRole('TEACHER', 'ADMIN'));

adminExamStatsRouter.get('/exams/:examId', examStatsController.getExamStats);
adminExamStatsRouter.get('/exams/:examId/students/:studentId/attempts', examStatsController.getStudentAttempts);
adminExamStatsRouter.get('/attempts/:attemptId', examStatsController.getAttemptReview);
