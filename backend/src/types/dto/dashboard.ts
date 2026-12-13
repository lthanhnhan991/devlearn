/** Phạm vi dữ liệu dashboard: ADMIN = toàn hệ thống (ALL), TEACHER = khóa của mình (OWN). */
export const DASHBOARD_SCOPES = ['ALL', 'OWN'] as const;
export type DashboardScope = (typeof DASHBOARD_SCOPES)[number];

export const DASHBOARD_ACTIVITY_TYPES = ['COURSE_COMPLETED', 'EXAM_SUBMITTED'] as const;
export type DashboardActivityType = (typeof DASHBOARD_ACTIVITY_TYPES)[number];

export interface DashboardSummaryDto {
  /** ADMIN: số tài khoản STUDENT; TEACHER: số sinh viên khác nhau đã ghi danh khóa của mình. */
  studentCount: number;
  courseCount: number;
  /** `completed_at` khác null ÷ tổng ghi danh × 100, làm tròn 1 chữ số thập phân (0 khi chưa có ghi danh). */
  completionRate: number;
  /** Tổng số lượt nộp bài kiểm tra (`attempts`); TEACHER: chỉ tính bài kiểm tra thuộc khóa của mình. */
  attemptCount: number;
}

export interface DashboardCourseCompletionDto {
  courseId: string;
  title: string;
  enrolledCount: number;
  completedCount: number;
  completionRate: number;
}

export interface DashboardActivityDto {
  type: DashboardActivityType;
  userEmail: string;
  /** Tên khóa học (COURSE_COMPLETED) hoặc tên bài kiểm tra (EXAM_SUBMITTED). */
  targetName: string;
  occurredAt: string;
}

export interface DashboardDto {
  scope: DashboardScope;
  summary: DashboardSummaryDto;
  /** Tối đa 10 khóa, theo `enrolledCount` giảm dần. */
  completionByCourse: DashboardCourseCompletionDto[];
  /** 10 dòng mới nhất, hợp nhất `enrollments.completed_at` và `attempts.submitted_at`. */
  recentActivities: DashboardActivityDto[];
}
