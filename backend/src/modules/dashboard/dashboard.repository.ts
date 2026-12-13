import { Prisma } from '@prisma/client';
import { prisma } from '../../lib/prisma';

export interface CourseCompletionRow {
  id: string;
  title: string;
  enrolled: number;
  completed: number;
}

/**
 * Toàn bộ thống kê dùng COUNT / GROUP BY ở phía DB (concept-admin-users-dashboard §Lưu ý hiệu năng),
 * không tải bản ghi về Node để đếm. `teacherId` = undefined ⇒ toàn hệ thống (ADMIN).
 */
export class DashboardRepository {
  async countStudents(teacherId?: string): Promise<number> {
    if (!teacherId) {
      return prisma.user.count({ where: { role: 'STUDENT' } });
    }
    // TEACHER: số sinh viên KHÁC NHAU đã ghi danh khóa của mình
    const rows = await prisma.$queryRaw<Array<{ count: number }>>`
      SELECT COUNT(DISTINCT e.user_id)::int AS count
      FROM enrollments e
      JOIN courses c ON c.id = e.course_id
      WHERE c.teacher_id = ${teacherId}::uuid`;
    return rows[0]?.count ?? 0;
  }

  async countCourses(teacherId?: string): Promise<number> {
    return prisma.course.count({ where: teacherId ? { teacherId } : {} });
  }

  async countEnrollments(teacherId?: string): Promise<{ total: number; completed: number }> {
    const base: Prisma.EnrollmentWhereInput = teacherId ? { course: { teacherId } } : {};
    const [total, completed] = await Promise.all([
      prisma.enrollment.count({ where: base }),
      prisma.enrollment.count({ where: { ...base, completedAt: { not: null } } }),
    ]);
    return { total, completed };
  }

  async countAttempts(teacherId?: string): Promise<number> {
    return prisma.attempt.count({
      where: teacherId ? { exam: { course: { teacherId } } } : {},
    });
  }

  /** Mỗi khóa một dòng (kể cả chưa có ghi danh), sắp theo số ghi danh giảm dần. */
  async findCompletionByCourse(teacherId: string | undefined, limit: number): Promise<CourseCompletionRow[]> {
    const scope = teacherId ? Prisma.sql`WHERE c.teacher_id = ${teacherId}::uuid` : Prisma.empty;
    return prisma.$queryRaw<CourseCompletionRow[]>`
      SELECT c.id::text AS id,
             c.title AS title,
             COUNT(e.user_id)::int AS enrolled,
             COUNT(e.completed_at)::int AS completed
      FROM courses c
      LEFT JOIN enrollments e ON e.course_id = c.id
      ${scope}
      GROUP BY c.id, c.title
      ORDER BY enrolled DESC, c.title ASC
      LIMIT ${limit}`;
  }

  /** `limit` lượt hoàn thành khóa mới nhất (enrollments.completed_at). */
  async findRecentCompletions(teacherId: string | undefined, limit: number) {
    const where: Prisma.EnrollmentWhereInput = { completedAt: { not: null } };
    if (teacherId) where.course = { teacherId };

    return prisma.enrollment.findMany({
      where,
      orderBy: { completedAt: 'desc' },
      take: limit,
      select: {
        completedAt: true,
        user: { select: { email: true } },
        course: { select: { title: true } },
      },
    });
  }

  /** `limit` lượt nộp bài kiểm tra mới nhất (attempts.submitted_at). */
  async findRecentSubmissions(teacherId: string | undefined, limit: number) {
    const where: Prisma.AttemptWhereInput = teacherId ? { exam: { course: { teacherId } } } : {};

    return prisma.attempt.findMany({
      where,
      orderBy: { submittedAt: 'desc' },
      take: limit,
      select: {
        submittedAt: true,
        student: { select: { email: true } },
        exam: { select: { title: true } },
      },
    });
  }
}

export const dashboardRepository = new DashboardRepository();
