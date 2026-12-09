import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { env } from './config/env';
import { errorHandler, notFoundHandler } from './middlewares/error-handler';
import { authRouter } from './modules/auth/auth.routes';
import { publicRouter } from './modules/public/public.routes';
import { coursesRouter } from './modules/courses/courses.routes';
import { publicTopicsRouter, adminTopicsRouter } from './modules/topics/topics.routes';
import { lessonsRouter, meRouter } from './modules/progress/progress.routes';
import { examsRouter } from './modules/exams/exams.routes';
import { meAttemptsRouter } from './modules/attempts/attempts.routes';
import { adminCoursesRouter } from './modules/courses/admin-courses.routes';
import { adminCourseStudentsRouter } from './modules/course-students/course-students.routes';
import { adminContentRouter } from './modules/content/admin-content.routes';
import { adminExamsRouter } from './modules/exams/admin-exams.routes';
import { adminExamStatsRouter } from './modules/exam-stats/exam-stats.routes';
import { internalRouter } from './modules/internal/internal.routes';
import { adminAiDocumentsRouter } from './modules/ai-documents/ai-documents.routes';
import { aiChatRouter } from './modules/ai-chat/ai-chat.routes';
import { adminStaffRouter } from './modules/staff/staff.routes';
import { adminStudentsRouter } from './modules/students/students.routes';
import { adminUsersRouter } from './modules/users/users.routes';
import { adminDashboardRouter } from './modules/dashboard/dashboard.routes';

const allowedOrigins = env.CORS_ORIGINS.split(',')
  .map((o) => o.trim())
  .filter(Boolean);
const MUTATING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

export function createApp() {
  const app = express();
  app.use(helmet());
  app.use(cors({ origin: allowedOrigins, credentials: true }));
  app.use(cookieParser());
  app.use(express.json());

  // Kiểm tra Origin ở request đổi dữ liệu trên /api/v1 (P10-7: chống CSRF khi có Origin header)
  app.use('/api/v1', (req, res, next) => {
    const origin = req.headers.origin;
    if (origin && MUTATING_METHODS.has(req.method) && !allowedOrigins.includes(origin)) {
      return res.status(403).json({
        error: {
          code: 'FORBIDDEN',
          message: 'Origin không được phép thực hiện thao tác này.',
        },
      });
    }
    return next();
  });

  app.get('/api/v1/health', (_req, res) => {
    res.json({ data: { status: 'ok' } });
  });

  // Modules
  app.use('/api/v1/auth', authRouter);
  app.use('/api/v1/public', publicRouter);
  app.use('/api/v1/courses', coursesRouter);
  app.use('/api/v1/lessons', lessonsRouter);
  app.use('/api/v1/exams', examsRouter);
  app.use('/api/v1/me', meRouter);
  app.use('/api/v1/me', meAttemptsRouter);
  app.use('/api/v1/topics', publicTopicsRouter);
  app.use('/api/v1/admin/topics', adminTopicsRouter);
  app.use('/api/v1/admin/courses', adminCoursesRouter);
  app.use('/api/v1/admin/courses', adminCourseStudentsRouter);
  app.use('/api/v1/admin/exam-stats', adminExamStatsRouter);
  app.use('/api/v1/admin/ai-documents', adminAiDocumentsRouter);
  app.use('/api/v1/admin/dashboard', adminDashboardRouter);
  app.use('/api/v1/admin/staff', adminStaffRouter);
  app.use('/api/v1/admin/students', adminStudentsRouter);
  app.use('/api/v1/admin/users', adminUsersRouter);
  app.use('/api/v1/ai', aiChatRouter);
  app.use('/api/v1/admin', adminContentRouter);
  app.use('/api/v1/admin', adminExamsRouter);

  // Callback nội bộ RAG → Backend: ngoài /api/v1, yêu cầu X-Internal-Key, chặn ở reverse proxy
  app.use('/internal', internalRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
