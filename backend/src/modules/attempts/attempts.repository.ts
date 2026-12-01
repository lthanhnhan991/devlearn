import { prisma } from '../../lib/prisma';

export class AttemptsRepository {
  async findExamForAttempt(examId: string) {
    return prisma.exam.findUnique({
      where: { id: examId },
      include: {
        course: { select: { id: true, status: true } },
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

  async findQuestionsWithOptions(examId: string) {
    return prisma.question.findMany({
      where: { examId },
      select: {
        id: true,
        options: {
          select: {
            id: true,
            isCorrect: true,
          },
        },
      },
    });
  }

  async createAttemptInTransaction(params: {
    examId: string;
    studentId: string;
    correctCount: number;
    totalQuestions: number;
    score: number;
    answers: { questionId: string; optionId: string }[];
  }) {
    return prisma.$transaction(async (tx) => {
      const agg = await tx.attempt.aggregate({
        where: {
          examId: params.examId,
          studentId: params.studentId,
        },
        _max: { attemptNo: true },
      });

      const attemptNo = (agg._max.attemptNo ?? 0) + 1;

      const attempt = await tx.attempt.create({
        data: {
          examId: params.examId,
          studentId: params.studentId,
          attemptNo,
          correctCount: params.correctCount,
          totalQuestions: params.totalQuestions,
          score: params.score,
        },
      });

      if (params.answers.length > 0) {
        await tx.answer.createMany({
          data: params.answers.map((a) => ({
            attemptId: attempt.id,
            questionId: a.questionId,
            optionId: a.optionId,
          })),
        });
      }

      return attempt;
    });
  }

  async findStudentAttemptsWithExamAndCourse(studentId: string) {
    return prisma.attempt.findMany({
      where: { studentId },
      orderBy: { submittedAt: 'desc' },
      select: {
        id: true,
        examId: true,
        score: true,
        submittedAt: true,
        exam: {
          select: {
            id: true,
            title: true,
            passScore: true,
            course: {
              select: {
                id: true,
                title: true,
              },
            },
          },
        },
      },
    });
  }

  async findAttemptReviewById(attemptId: string, studentId: string) {
    return prisma.attempt.findFirst({
      where: {
        id: attemptId,
        studentId,
      },
      include: {
        exam: {
          include: {
            course: { select: { title: true } },
            questions: {
              orderBy: { position: 'asc' },
              include: {
                options: {
                  orderBy: { position: 'asc' },
                },
              },
            },
          },
        },
        answers: {
          select: {
            questionId: true,
            optionId: true,
          },
        },
      },
    });
  }
}

export const attemptsRepository = new AttemptsRepository();
