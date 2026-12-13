/**
 * ============================================================================
 * MODULE: ADMIN EXAMS (Quản lý bài kiểm tra & câu hỏi - GV / Admin)
 * ============================================================================
 * Danh sách API:
 * - GET    /api/v1/admin/courses/:courseId/exams         : Danh sách bài kiểm tra của khóa học
 * - POST   /api/v1/admin/courses/:courseId/exams         : Tạo bài kiểm tra mới (DRAFT)
 * - GET    /api/v1/admin/exams/:examId                   : Chi tiết bài kiểm tra + câu hỏi đang hoạt động
 * - PATCH  /api/v1/admin/exams/:examId                   : Cập nhật thông tin chung (title, duration, passScore)
 * - PATCH  /api/v1/admin/exams/:examId/status            : Chuyển trạng thái (DRAFT <-> OPEN <-> CLOSED)
 * - DELETE /api/v1/admin/exams/:examId                   : Xóa bài kiểm tra (chặn nếu đã có lượt làm)
 * - POST   /api/v1/admin/exams/:examId/questions         : Thêm câu hỏi 2–8 lựa chọn A–H
 * - PUT    /api/v1/admin/questions/:questionId           : Cập nhật câu hỏi (tại chỗ hoặc gỡ mềm + bản mới)
 * - DELETE /api/v1/admin/questions/:questionId           : Gỡ câu hỏi (xóa cứng hoặc gỡ mềm RETIRED)
 * - PUT    /api/v1/admin/exams/:examId/questions/order   : Sắp xếp thứ tự câu hỏi đang hoạt động
 * - POST   /api/v1/admin/exams/:examId/questions/import  : Nhập câu hỏi hàng loạt từ JSON (?mode=&dryRun=)
 * ============================================================================
 */

import express, { Router, type NextFunction, type Request, type Response } from 'express';
import { adminExamsController } from './admin-exams.controller';
import { authenticate, requireRole } from '../../middlewares/authenticate';
import { ERROR_CODES } from '../../types/errors';

const importJsonParser = express.json({ limit: '1mb' });

function handleImportJsonSyntaxError(
  err: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
) {
  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({
      error: {
        code: ERROR_CODES.INVALID_JSON,
        message: 'Tệp hoặc nội dung JSON không hợp lệ.',
      },
    });
  }
  return next(err);
}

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
adminExamsRouter.post(
  '/exams/:examId/questions/import',
  importJsonParser,
  handleImportJsonSyntaxError,
  adminExamsController.importQuestions,
);
