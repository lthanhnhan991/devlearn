import type { AuthService } from './auth.service';
import { authHttp } from './http/auth.http';

export * from './auth.service';
export * from './http/auth.http';
export * from './http/catalog.http';
export * from './http/admin-topic.http';
export * from './http/admin-course.http';
export * from './http/admin-content.http';
export * from './http/learning.http';
export * from './http/exam.http';
export * from './http/admin-exam.http';
export * from './http/admin-stats.http';
export * from './http/admin-course-detail.http';
export * from './http/admin-ai-docs.http';
export * from './http/ai-chat.http';
export * from './http/dashboard.http';
export * from './http/admin-staff.http';
export * from './http/admin-student.http';
export { authHttp };

export const authService: AuthService = authHttp;
