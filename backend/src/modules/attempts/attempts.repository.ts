import { prisma } from '../../lib/prisma';
import { AppError, ERROR_CODES } from '../../types/errors';
import { computeScore } from '../../types/scoring';
import type { SubmitAttemptReq } from '../../types/dto/exam';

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

  /**
   * Đọc tập câu hỏi đang hoạt động, so khớp expectedQuestionIds, chấm điểm và ghi lượt làm bài
   * trong cùng một transaction (concept-exam-scoring-attempts, ADR-023).
   */
  async submitAttemptInTransaction(params: {
    examId: string;
    studentId: string;
    input: SubmitAttemptReq;
  }) {
    const { examId, studentId, input } = params;

    return prisma.$transaction(async (tx) => {
      const questions = await tx.question.findMany({
        where: { examId, retiredAt: null },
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

      const activeSet = new Set(questions.map((q) => q.id));
      const expectedSet = new Set(input.expectedQuestionIds);

      const addedQuestionIds = questions
        .map((q) => q.id)
        .filter((id) => !expectedSet.has(id));
      const removedQuestionIds = input.expectedQuestionIds.filter(
        (id) => !activeSet.has(id),
      );

      if (addedQuestionIds.length > 0 || removedQuestionIds.length > 0) {
        throw new AppError(
          ERROR_CODES.EXAM_CONTENT_CHANGED,
          409,
          'Đề kiểm tra vừa được cập nhật. Vui lòng tải lại đề.',
          { addedQuestionIds, removedQuestionIds },
        );
      }

      const questionMap = new Map<string, Map<string, boolean>>();
      for (const q of questions) {
        const optMap = new Map<string, boolean>();
        for (const opt of q.options) {
          optMap.set(opt.id, opt.isCorrect);
        }
        questionMap.set(q.id, optMap);
      }

      let correctCount = 0;
      for (const ans of input.answers) {
        const optMap = questionMap.get(ans.questionId);
        if (!optMap) {
          throw new AppError(
            ERROR_CODES.VALIDATION_ERROR,
            400,
            'Câu hỏi không thuộc bài kiểm tra này.',
          );
        }

        const isCorrect = optMap.get(ans.optionId);
        if (isCorrect === undefined) {
          throw new AppError(
            ERROR_CODES.EXAM_CONTENT_CHANGED,
            409,
            'Đề kiểm tra vừa được cập nhật. Vui lòng tải lại đề.',
            { addedQuestionIds: [], removedQuestionIds: [] },
          );
        }

        if (isCorrect) {
          correctCount++;
        }
      }

      const totalQuestions = questions.length;
      const score = computeScore(correctCount, totalQuestions);

      const agg = await tx.attempt.aggregate({
        where: { examId, studentId },
        _max: { attemptNo: true },
      });

      const attemptNo = (agg._max.attemptNo ?? 0) + 1;

      const attempt = await tx.attempt.create({
        data: {
          examId,
          studentId,
          attemptNo,
          correctCount,
          totalQuestions,
          score,
        },
      });

      if (input.answers.length > 0) {
        await tx.answer.createMany({
          data: input.answers.map((a) => ({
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
    const attempt = await prisma.attempt.findFirst({
      where: {
        id: attemptId,
        studentId,
      },
      include: {
        exam: {
          include: {
            course: { select: { title: true } },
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
        options: {
          orderBy: { position: 'asc' },
        },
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

export const attemptsRepository = new AttemptsRepository();
