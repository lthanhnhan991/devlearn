/**
 * ============================================================================
 * MODULE: ADMIN STUDENTS (Quản lý sinh viên A15 & Hồ sơ học tập A16 — chỉ ADMIN)
 * ============================================================================
 * Danh sách API:
 * - GET /api/v1/admin/students/summary    : 4 thẻ KPI tổng quan sinh viên
 * - GET /api/v1/admin/students            : Danh sách sinh viên (tìm, lọc khóa/trạng thái, phân trang)
 * - GET /api/v1/admin/students/export     : Xuất danh sách sinh viên CSV (UTF-8 BOM, rate limit 10/phút)
 * - GET /api/v1/admin/students/:studentId : Hồ sơ & thống kê học tập chi tiết (scope ALL)
 * ============================================================================
 */

import { Router, type Request, type Response, type NextFunction } from 'express';
import { studentsController } from './students.controller';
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
        'Bạn đã xuất danh sách quá nhiều lần. Vui lòng thử lại sau 1 phút.',
      ),
    );
    return;
  }
  timestamps.push(now);
  exportRateStore.set(userId, timestamps);
  next();
}

export const adminStudentsRouter = Router();

adminStudentsRouter.use(authenticate, requireRole('ADMIN'));

// Khai báo /summary và /export trước /:studentId
adminStudentsRouter.get('/summary', studentsController.getSummary);
adminStudentsRouter.get('/', studentsController.listStudents);
adminStudentsRouter.get('/export', exportRateLimit, studentsController.exportStudentsCsv);
adminStudentsRouter.get('/:studentId', studentsController.getProfile);
