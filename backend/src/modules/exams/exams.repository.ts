import { prisma } from '../../lib/prisma';

export class ExamsRepository {
  async findExamWithCourseAndCount(examId: string) {
    return prisma.exam.findUnique({
      where: { id: examId },
      include: {
        course: { select: { id: true, title: true, status: true } },
        _count: { select: { questions: { where: { retiredAt: null } } } },
      },
    });
  }

  async findEnrollment(userId: string, courseId: string) {
    return prisma.enrollment.findUnique({
      where: {
        userId_courseId: { userId, courseId },
      },
    });
  }

  async findStudentAttemptsForExam(userId: string, examId: string) {
    return prisma.attempt.findMany({
      where: { examId, studentId: userId },
      orderBy: { attemptNo: 'asc' },
      select: {
        id: true,
        attemptNo: true,
        score: true,
        correctCount: true,
        totalQuestions: true,
        submittedAt: true,
      },
    });
  }

  /**
   * Lấy danh sách câu hỏi và các lựa chọn cho sinh viên làm bài.
   * TUYỆT ĐỐI không select trường `isCorrect`.
   */
  async findExamQuestionsWithoutCorrect(examId: string) {
    return prisma.question.findMany({
      where: { examId, retiredAt: null },
      orderBy: { position: 'asc' },
      select: {
        id: true,
        position: true,
        content: true,
        options: {
          orderBy: { position: 'asc' },
          select: {
            id: true,
            position: true,
            content: true,
          },
        },
      },
    });
  }
}

export const examsRepository = new ExamsRepository();
