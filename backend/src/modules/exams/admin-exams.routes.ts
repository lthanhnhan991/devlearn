/**
 * ============================================================================
 * MODULE: ADMIN EXAMS (Quản lý bài kiểm tra & câu hỏi - GV / Admin)
 * ============================================================================
 * Danh sách API:
 * - GET    /api/v1/admin/courses/:courseId/exams   : Danh sách bài kiểm tra của khóa học
 * - POST   /api/v1/admin/courses/:courseId/exams   : Tạo bài kiểm tra mới (DRAFT)
 * - GET    /api/v1/admin/exams/:examId             : Chi tiết bài kiểm tra + câu hỏi (kèm isCorrect)
 * - PATCH  /api/v1/admin/exams/:examId             : Cập nhật thông tin chung (title, duration, passScore)
 * - PATCH  /api/v1/admin/exams/:examId/status      : Chuyển trạng thái (DRAFT <-> OPEN <-> CLOSED)
 * - DELETE /api/v1/admin/exams/:examId             : Xóa bài kiểm tra (chặn nếu đã có lượt làm)
 * - POST   /api/v1/admin/exams/:examId/questions   : Thêm câu hỏi 4 lựa chọn A–D (chỉ khi DRAFT)
 * - PUT    /api/v1/admin/questions/:questionId     : Cập nhật toàn bộ câu hỏi & 4 lựa chọn (chỉ khi DRAFT)
 * - DELETE /api/v1/admin/questions/:questionId     : Xóa câu hỏi (chỉ khi DRAFT)
 * - PUT    /api/v1/admin/exams/:examId/questions/order: Sắp xếp thứ tự câu hỏi (chỉ khi DRAFT)
 * ============================================================================
 */

import { Router } from 'express';
import { adminExamsController } from './admin-exams.controller';
import { authenticate, requireRole } from '../../middlewares/authenticate';

export const adminExamsRouter = Router();

adminExamsRouter.use(authenticate, requireRole('TEACHER', 'ADMIN'));

adminExamsRouter.get('/courses/:courseId/exams', adminExamsController.listExams);
adminExamsRouter.post('/courses/:courseId/exams', adminExamsController.createExam);

adminExamsRouter.get('/exams/:examId', adminExamsController.getExam);
adminExamsRouter.patch('/exams/:examId', adminExamsController.updateExam);
adminExamsRouter.patch('/exams/:examId/status', adminExamsController.updateExamStatus);
adminExamsRouter.delete('/exams/:examId', adminExamsController.deleteExam);

adminExamsRouter.post('/exams/:examId/questions', adminExamsController.createQuestion);
adminExamsRouter.put('/questions/:questionId', adminExamsController.updateQuestion);
adminExamsRouter.delete('/questions/:questionId', adminExamsController.deleteQuestion);
adminExamsRouter.put('/exams/:examId/questions/order', adminExamsController.reorderQuestions);
