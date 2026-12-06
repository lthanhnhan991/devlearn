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

export function createApp() {
  const app = express();
  app.use(helmet());
  app.use(cors({ origin: env.CORS_ORIGINS.split(','), credentials: true }));
  app.use(cookieParser());
  app.use(express.json());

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
  app.use('/api/v1/admin', adminContentRouter);
  app.use('/api/v1/admin', adminExamsRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
