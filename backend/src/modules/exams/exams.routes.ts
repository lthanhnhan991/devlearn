/**
 * ============================================================================
 * MODULE: EXAMS (Làm bài kiểm tra - Sinh viên)
 * ============================================================================
 * Danh sách API:
 * - GET  /api/v1/exams/:examId           : Lấy thông tin bài kiểm tra & lịch sử lượt làm của sinh viên
 * - GET  /api/v1/exams/:examId/questions : Lấy danh sách câu hỏi & đáp án (không kèm isCorrect)
 * - POST /api/v1/exams/:examId/attempts  : Nộp bài kiểm tra & chấm điểm tự động
 * ============================================================================
 */

import { Router } from 'express';
import { examsController } from './exams.controller';
import { attemptsController } from '../attempts/attempts.controller';
import { authenticate } from '../../middlewares/authenticate';

export const examsRouter = Router();

examsRouter.use(authenticate);

examsRouter.get('/:examId', examsController.getExam);
examsRouter.get('/:examId/questions', examsController.getExamQuestions);
examsRouter.post('/:examId/attempts', attemptsController.submitAttempt);
