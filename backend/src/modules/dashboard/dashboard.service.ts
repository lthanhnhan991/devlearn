/**
 * ============================================================================
 * MODULE: DASHBOARD (màn A01, UC14)
 * ============================================================================
 * Danh sách API (mount ở /api/v1/admin/dashboard, TEACHER và ADMIN):
 * - GET /api/v1/admin/dashboard : Thẻ tổng quan, tỷ lệ hoàn thành theo khóa, hoạt động gần đây
 *
 * Phạm vi dữ liệu: ADMIN = toàn hệ thống (scope ALL); TEACHER = chỉ khóa của mình (scope OWN).
 * ============================================================================
 */

import { computeCompletionRate } from '../../lib/completion-rate';
import type { Role } from '../../types/constants';
import type {
  DashboardActivityDto,
  DashboardCourseCompletionDto,
  DashboardDto,
  DashboardScope,
} from '../../types/dto/dashboard';
import {
  DashboardRepository,
  dashboardRepository as defaultRepo,
} from './dashboard.repository';

const COURSE_CHART_LIMIT = 10;
const ACTIVITY_LIMIT = 10;

export interface DashboardActor {
  id: string;
  role: Role;
}

export class DashboardService {
  constructor(private readonly repo: DashboardRepository = defaultRepo) {}

  async getDashboard(actor: DashboardActor): Promise<DashboardDto> {
    // Route đã chặn STUDENT: TEACHER xem khóa của mình, ADMIN xem toàn hệ thống
    const teacherId = actor.role === 'TEACHER' ? actor.id : undefined;
    const scope: DashboardScope = teacherId ? 'OWN' : 'ALL';

    const [
      studentCount,
      courseCount,
      enrollments,
      aiQuestionCount,
      courseRows,
      completions,
      submissions,
    ] = await Promise.all([
      this.repo.countStudents(teacherId),
      this.repo.countCourses(teacherId),
      this.repo.countEnrollments(teacherId),
      this.repo.countAiMessages(teacherId),
      this.repo.findCompletionByCourse(teacherId, COURSE_CHART_LIMIT),
      this.repo.findRecentCompletions(teacherId, ACTIVITY_LIMIT),
      this.repo.findRecentSubmissions(teacherId, ACTIVITY_LIMIT),
    ]);

    const completionByCourse: DashboardCourseCompletionDto[] = courseRows.map((row) => ({
      courseId: row.id,
      title: row.title,
      enrolledCount: row.enrolled,
      completedCount: row.completed,
      completionRate: computeCompletionRate(row.completed, row.enrolled),
    }));

    // Hợp nhất hai nguồn (không có bảng nhật ký riêng), mới nhất trước, lấy 10 dòng
    const activities: DashboardActivityDto[] = [];
    for (const item of completions) {
      if (item.completedAt) {
        activities.push({
          type: 'COURSE_COMPLETED',
          userEmail: item.user.email,
          targetName: item.course.title,
          occurredAt: item.completedAt.toISOString(),
        });
      }
    }
    for (const item of submissions) {
      activities.push({
        type: 'EXAM_SUBMITTED',
        userEmail: item.student.email,
        targetName: item.exam.title,
        occurredAt: item.submittedAt.toISOString(),
      });
    }
    activities.sort((a, b) => (a.occurredAt < b.occurredAt ? 1 : a.occurredAt > b.occurredAt ? -1 : 0));

    return {
      scope,
      summary: {
        studentCount,
        courseCount,
        completionRate: computeCompletionRate(enrollments.completed, enrollments.total),
        aiQuestionCount,
      },
      completionByCourse,
      recentActivities: activities.slice(0, ACTIVITY_LIMIT),
    };
  }
}

export const dashboardService = new DashboardService();
