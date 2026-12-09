/**
 * ============================================================================
 * MODULE: ADMIN COURSE STUDENTS (Chi tiết khóa học A13, SV đăng ký A14, Xuất CSV)
 * ============================================================================
 * Danh sách API:
 * - GET /api/v1/admin/courses/:courseId/overview        : Tổng quan khóa học (4 thẻ, phân bố tiến độ, cấu trúc)
 * - GET /api/v1/admin/courses/:courseId/students              : Danh sách sinh viên đã đăng ký (tìm, lọc trạng thái, phân trang)
 * - GET /api/v1/admin/courses/:courseId/students/export       : Xuất bảng điểm CSV (UTF-8 BOM, rate limit 10/phút/user)
 * - GET /api/v1/admin/courses/:courseId/students/:studentId   : Hồ sơ học tập sinh viên trong phạm vi khóa (TEACHER chủ khóa / ADMIN)
 * ============================================================================
 */

import { Router, type Request, type Response, type NextFunction } from 'express';
import { courseStudentsController } from './course-students.controller';
import { authenticate, requireRole } from '../../middlewares/authenticate';
import { AppError, ERROR_CODES } from '../../types/errors';

const EXPORT_WINDOW_MS = 60_000;
const EXPORT_MAX_REQUESTS = 10;
const exportRateStore = new Map<string, number[]>();

function exportRateLimit(req: Request, _res: Response, next: NextFunction) {
  const userId = req.user?.id ?? req.ip ?? 'anonymous';
  const now = Date.now();
  const timestamps = (exportRateStore.get(userId) ?? []).filter(
    (t) => now - t < EXPORT_WINDOW_MS,
  );
  if (timestamps.length >= EXPORT_MAX_REQUESTS) {
    next(
      new AppError(
        ERROR_CODES.RATE_LIMITED,
        429,
        'Bạn đã xuất bảng điểm quá nhiều lần. Vui lòng thử lại sau 1 phút.',
      ),
    );
    return;
  }
  timestamps.push(now);
  exportRateStore.set(userId, timestamps);
  next();
}

export const adminCourseStudentsRouter = Router();

adminCourseStudentsRouter.use(authenticate, requireRole('TEACHER', 'ADMIN'));

adminCourseStudentsRouter.get('/:courseId/overview', courseStudentsController.getOverview);
adminCourseStudentsRouter.get('/:courseId/students', courseStudentsController.listStudents);
adminCourseStudentsRouter.get(
  '/:courseId/students/export',
  exportRateLimit,
  courseStudentsController.exportStudentsCsv,
);
adminCourseStudentsRouter.get(
  '/:courseId/students/:studentId',
  courseStudentsController.getStudentCourseProfile,
);
