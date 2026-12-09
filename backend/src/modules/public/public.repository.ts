import { prisma } from '../../lib/prisma';
import { computeCompletionRate } from '../../lib/completion-rate';

export class PublicRepository {
  async getStats() {
    const [courseCount, studentCount, teacherCount, totalEnrollments, completedEnrollments] =
      await Promise.all([
        prisma.course.count({
          where: { status: 'PUBLISHED' },
        }),
        prisma.user.count({
          where: { role: 'STUDENT' },
        }),
        prisma.user.count({
          where: { role: 'TEACHER' },
        }),
        prisma.enrollment.count(),
        prisma.enrollment.count({
          where: { completedAt: { not: null } },
        }),
      ]);

    const completionRate = computeCompletionRate(completedEnrollments, totalEnrollments);

    return {
      courseCount,
      studentCount,
      teacherCount,
      completionRate,
    };
  }
}

export const publicRepository = new PublicRepository();
