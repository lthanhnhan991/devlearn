import { Prisma } from '@prisma/client';
import { AppError, ERROR_CODES } from '../../types/errors';
import { isPassed } from '../../types/scoring';
import type {
  SubmitAttemptReq,
  SubmitAttemptResultDto,
  ExamResultRowDto,
  AttemptReviewDto,
} from '../../types/dto/exam';
import {
  AttemptsRepository,
  attemptsRepository as defaultRepo,
} from './attempts.repository';

const MAX_SUBMIT_RETRIES = 3;

export class AttemptsService {
  constructor(private readonly repo: AttemptsRepository = defaultRepo) {}

  async submitAttempt(
    userId: string,
    examId: string,
    input: SubmitAttemptReq,
  ): Promise<SubmitAttemptResultDto> {
    const exam = await this.repo.findExamForAttempt(examId);
    if (!exam || exam.status === 'DRAFT' || exam.course.status !== 'PUBLISHED') {
      throw new AppError(ERROR_CODES.NOT_FOUND, 404, 'Không tìm thấy bài kiểm tra.');
    }

    const enrollment = await this.repo.findEnrollment(userId, exam.courseId);
    if (!enrollment) {
      throw new AppError(ERROR_CODES.NOT_ENROLLED, 403, 'Bạn chưa đăng ký khóa học này.');
    }

    if (exam.status !== 'OPEN') {
      throw new AppError(ERROR_CODES.EXAM_NOT_OPEN, 403, 'Bài kiểm tra hiện đang đóng.');
    }

    const passScore = Number(exam.passScore);

    // Thử lại tối đa 3 lần nếu xảy ra xung đột UNIQUE(exam_id, student_id, attempt_no)
    for (let attempt = 0; attempt < MAX_SUBMIT_RETRIES; attempt++) {
      try {
        const created = await this.repo.submitAttemptInTransaction({
          examId,
          studentId: userId,
          input,
        });

        const score = Number(created.score);
        return {
          attemptId: created.id,
          attemptNo: created.attemptNo,
          correctCount: created.correctCount,
          totalQuestions: created.totalQuestions,
          score,
          passScore,
          passed: isPassed(score, passScore),
          submittedAt: created.submittedAt.toISOString(),
        };
      } catch (err) {
        const isUniqueConflict =
          err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002';
        if (!isUniqueConflict || attempt === MAX_SUBMIT_RETRIES - 1) {
          throw err;
        }
      }
    }

    throw new AppError(ERROR_CODES.INTERNAL_ERROR, 500, 'Không thể lưu lượt làm bài.');
  }

  async getMyExamResults(userId: string): Promise<ExamResultRowDto[]> {
    const attempts = await this.repo.findStudentAttemptsWithExamAndCourse(userId);

    // Nhóm theo examId (attempts đã sắp theo submittedAt giảm dần)
    const grouped = new Map<
      string,
      {
        course: { id: string; title: string };
        exam: { id: string; title: string; passScore: number };
        attemptCount: number;
        bestScore: number;
        bestAttemptId: string;
        lastSubmittedAt: Date;
      }
    >();

    for (const att of attempts) {
      const score = Number(att.score);
      const passScore = Number(att.exam.passScore);
      const existing = grouped.get(att.examId);

      if (!existing) {
        grouped.set(att.examId, {
          course: att.exam.course,
          exam: {
            id: att.exam.id,
            title: att.exam.title,
            passScore,
          },
          attemptCount: 1,
          bestScore: score,
          bestAttemptId: att.id,
          lastSubmittedAt: att.submittedAt,
        });
      } else {
        existing.attemptCount += 1;
        if (score > existing.bestScore) {
          existing.bestScore = score;
          existing.bestAttemptId = att.id;
        }
      }
    }

    const rows: ExamResultRowDto[] = [];
    for (const item of grouped.values()) {
      rows.push({
        course: item.course,
        exam: item.exam,
        attemptCount: item.attemptCount,
        bestScore: item.bestScore,
        passed: isPassed(item.bestScore, item.exam.passScore),
        lastSubmittedAt: item.lastSubmittedAt.toISOString(),
        bestAttemptId: item.bestAttemptId,
      });
    }

    return rows;
  }

  async getMyAttemptReview(userId: string, attemptId: string): Promise<AttemptReviewDto> {
    const attempt = await this.repo.findAttemptReviewById(attemptId, userId);
    if (!attempt) {
      throw new AppError(ERROR_CODES.NOT_FOUND, 404, 'Không tìm thấy lượt làm bài.');
    }

    const passScore = Number(attempt.exam.passScore);
    const score = Number(attempt.score);

    const answerByQuestion = new Map<string, string>();
    for (const ans of attempt.answers) {
      answerByQuestion.set(ans.questionId, ans.optionId);
    }

    return {
      attempt: {
        id: attempt.id,
        attemptNo: attempt.attemptNo,
        score,
        correctCount: attempt.correctCount,
        totalQuestions: attempt.totalQuestions,
        passed: isPassed(score, passScore),
        submittedAt: attempt.submittedAt.toISOString(),
      },
      exam: {
        id: attempt.exam.id,
        title: attempt.exam.title,
        passScore,
        courseTitle: attempt.exam.course.title,
      },
      questions: attempt.exam.questions.map((q) => {
        const selectedOptionId = answerByQuestion.get(q.id) ?? null;
        const selectedOpt = selectedOptionId
          ? q.options.find((o) => o.id === selectedOptionId)
          : undefined;
        const isCorrect = selectedOpt ? selectedOpt.isCorrect : false;

        return {
          id: q.id,
          position: q.position,
          content: q.content,
          selectedOptionId,
          isCorrect,
          options: q.options.map((o) => ({
            id: o.id,
            position: o.position,
            content: o.content,
            isCorrect: o.isCorrect,
          })),
        };
      }),
    };
  }
}

export const attemptsService = new AttemptsService();
