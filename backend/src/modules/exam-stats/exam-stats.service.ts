import { AppError, ERROR_CODES } from '../../types/errors';
import { isPassed } from '../../types/scoring';
import type {
  ExamStatsQuery,
  ExamStatsDto,
  ExamStatsStudentRowDto,
  StudentAttemptsDto,
  AdminAttemptReviewDto,
} from '../../types/dto/admin-stats';
import {
  ExamStatsRepository,
  examStatsRepository as defaultRepo,
} from './exam-stats.repository';

export class ExamStatsService {
  constructor(private readonly repo: ExamStatsRepository = defaultRepo) {}

  /**
   * ADR-013: Thống kê bài kiểm tra chỉ dành cho chủ khóa học (kể cả Admin không phải chủ khóa -> 403).
   */
  private assertCourseOwnerStrict(callerId: string, courseTeacherId: string) {
    if (callerId !== courseTeacherId) {
      throw new AppError(
        ERROR_CODES.FORBIDDEN,
        403,
        'Bạn không phụ trách khóa học này nên không thể xem thống kê bài kiểm tra.',
      );
    }
  }

  async getExamStats(
    callerId: string,
    examId: string,
    query: ExamStatsQuery,
  ): Promise<{
    data: ExamStatsDto;
    meta: { page: number; pageSize: number; total: number; totalPages: number };
  }> {
    const exam = await this.repo.findExamWithCourse(examId);
    if (!exam) {
      throw new AppError(ERROR_CODES.NOT_FOUND, 404, 'Không tìm thấy bài kiểm tra.');
    }

    this.assertCourseOwnerStrict(callerId, exam.course.teacherId);

    const [enrolledCount, grouped] = await Promise.all([
      this.repo.countEnrolledStudents(exam.courseId),
      this.repo.groupAttemptsByStudent(examId),
    ]);

    const submittedCount = grouped.length;
    const completionRate =
      enrolledCount === 0
        ? 0
        : Math.round((submittedCount / enrolledCount) * 1000) / 10;

    let averageScore: number | null = null;
    if (submittedCount > 0) {
      const sumBest = grouped.reduce(
        (sum, g) => sum + Number(g._max.score ?? 0),
        0,
      );
      averageScore = Math.round((sumBest / submittedCount) * 100) / 100;
    }

    const studentIds = grouped.map((g) => g.studentId);
    const users = await this.repo.findStudentsByIds(studentIds);
    const userMap = new Map(users.map((u) => [u.id, u]));
    const passScore = Number(exam.passScore);

    const allRows: ExamStatsStudentRowDto[] = grouped.map((g) => {
      const u = userMap.get(g.studentId);
      const bestScore = Number(g._max.score ?? 0);
      const lastSubmittedAt = g._max.submittedAt ?? new Date(0);
      return {
        studentId: g.studentId,
        studentCode: u?.studentCode ?? null,
        fullName: u?.fullName ?? 'Sinh viên',
        attemptCount: g._count._all,
        bestScore,
        lastSubmittedAt: lastSubmittedAt.toISOString(),
        passed: isPassed(bestScore, passScore),
      };
    });

    // Sắp xếp theo query.sort
    allRows.sort((a, b) => {
      if (query.sort === 'bestScore') {
        return b.bestScore - a.bestScore;
      }
      if (query.sort === 'fullName') {
        return a.fullName.localeCompare(b.fullName, 'vi');
      }
      return (
        new Date(b.lastSubmittedAt).getTime() -
        new Date(a.lastSubmittedAt).getTime()
      );
    });

    const total = allRows.length;
    const totalPages = Math.max(1, Math.ceil(total / query.pageSize));
    const start = (query.page - 1) * query.pageSize;
    const pagedStudents = allRows.slice(start, start + query.pageSize);

    return {
      data: {
        exam: {
          id: exam.id,
          title: exam.title,
          courseId: exam.course.id,
          courseTitle: exam.course.title,
          passScore,
          status: exam.status,
        },
        summary: {
          enrolledCount,
          submittedCount,
          completionRate,
          averageScore,
        },
        students: pagedStudents,
      },
      meta: {
        page: query.page,
        pageSize: query.pageSize,
        total,
        totalPages,
      },
    };
  }

  async getStudentAttempts(
    callerId: string,
    examId: string,
    studentId: string,
  ): Promise<StudentAttemptsDto> {
    const exam = await this.repo.findExamWithCourse(examId);
    if (!exam) {
      throw new AppError(ERROR_CODES.NOT_FOUND, 404, 'Không tìm thấy bài kiểm tra.');
    }

    this.assertCourseOwnerStrict(callerId, exam.course.teacherId);

    const [student, attempts] = await Promise.all([
      this.repo.findStudentById(studentId),
      this.repo.findStudentAttemptsForExam(examId, studentId),
    ]);

    if (!student || attempts.length === 0) {
      throw new AppError(
        ERROR_CODES.NOT_FOUND,
        404,
        'Không tìm thấy lượt làm bài nào của sinh viên này.',
      );
    }

    const passScore = Number(exam.passScore);
    const maxScore = Math.max(...attempts.map((a) => Number(a.score)));
    let bestMarked = false;

    return {
      student: {
        id: student.id,
        studentCode: student.studentCode,
        fullName: student.fullName,
      },
      exam: {
        id: exam.id,
        title: exam.title,
        passScore,
      },
      attempts: attempts.map((a) => {
        const score = Number(a.score);
        let isBest = false;
        if (score === maxScore && !bestMarked) {
          isBest = true;
          bestMarked = true;
        }
        return {
          id: a.id,
          attemptNo: a.attemptNo,
          score,
          correctCount: a.correctCount,
          totalQuestions: a.totalQuestions,
          passed: isPassed(score, passScore),
          submittedAt: a.submittedAt.toISOString(),
          isBest,
        };
      }),
    };
  }

  async getAttemptReview(
    callerId: string,
    attemptId: string,
  ): Promise<AdminAttemptReviewDto> {
    const attempt = await this.repo.findAttemptReviewWithStudent(attemptId);
    if (!attempt) {
      throw new AppError(ERROR_CODES.NOT_FOUND, 404, 'Không tìm thấy lượt làm bài.');
    }

    this.assertCourseOwnerStrict(callerId, attempt.exam.course.teacherId);

    const passScore = Number(attempt.exam.passScore);
    const score = Number(attempt.score);

    const answerByQuestion = new Map<string, string>();
    for (const ans of attempt.answers) {
      answerByQuestion.set(ans.questionId, ans.optionId);
    }

    return {
      student: {
        id: attempt.student.id,
        studentCode: attempt.student.studentCode,
        fullName: attempt.student.fullName,
      },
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

export const examStatsService = new ExamStatsService();
