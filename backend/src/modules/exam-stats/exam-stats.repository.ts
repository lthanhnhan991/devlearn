import { prisma } from '../../lib/prisma';

export class ExamStatsRepository {
  async findExamWithCourse(examId: string) {
    return prisma.exam.findUnique({
      where: { id: examId },
      include: {
        course: { select: { id: true, title: true, teacherId: true } },
      },
    });
  }

  async countEnrolledStudents(courseId: string): Promise<number> {
    return prisma.enrollment.count({ where: { courseId } });
  }

  async groupAttemptsByStudent(examId: string) {
    return prisma.attempt.groupBy({
      by: ['studentId'],
      where: { examId },
      _count: { _all: true },
      _max: {
        score: true,
        submittedAt: true,
      },
    });
  }

  async findStudentsByIds(studentIds: string[]) {
    if (studentIds.length === 0) return [];
    return prisma.user.findMany({
      where: { id: { in: studentIds } },
      select: { id: true, studentCode: true, fullName: true },
    });
  }

  async findStudentById(studentId: string) {
    return prisma.user.findUnique({
      where: { id: studentId },
      select: { id: true, studentCode: true, fullName: true },
    });
  }

  async findStudentAttemptsForExam(examId: string, studentId: string) {
    return prisma.attempt.findMany({
      where: { examId, studentId },
      orderBy: { attemptNo: 'desc' },
    });
  }

  async findAttemptReviewWithStudent(attemptId: string) {
    const attempt = await prisma.attempt.findUnique({
      where: { id: attemptId },
      include: {
        student: { select: { id: true, studentCode: true, fullName: true } },
        exam: {
          include: {
            course: { select: { id: true, title: true, teacherId: true } },
          },
        },
        answers: {
          select: { questionId: true, optionId: true },
        },
      },
    });

    if (!attempt) return null;

    const answeredIds = attempt.answers.map((a) => a.questionId);
    const questions = await prisma.question.findMany({
      where: {
        examId: attempt.examId,
        OR: [
          {
            createdAt: { lte: attempt.submittedAt },
            OR: [{ retiredAt: null }, { retiredAt: { gt: attempt.submittedAt } }],
          },
          ...(answeredIds.length > 0 ? [{ id: { in: answeredIds } }] : []),
        ],
      },
      orderBy: [{ position: 'asc' }, { createdAt: 'asc' }],
      include: {
        options: { orderBy: { position: 'asc' } },
      },
    });

    return {
      ...attempt,
      exam: {
        ...attempt.exam,
        questions,
      },
    };
  }
}

export const examStatsRepository = new ExamStatsRepository();
