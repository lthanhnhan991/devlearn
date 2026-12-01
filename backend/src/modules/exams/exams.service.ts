import { AppError, ERROR_CODES } from '../../types/errors';
import { isPassed } from '../../types/scoring';
import type { ExamInfoDto, ExamQuestionsDto } from '../../types/dto/exam';
import { ExamsRepository, examsRepository as defaultRepo } from './exams.repository';

export class ExamsService {
  constructor(private readonly repo: ExamsRepository = defaultRepo) {}

  async getExamInfo(userId: string, examId: string): Promise<ExamInfoDto> {
    const exam = await this.repo.findExamWithCourseAndCount(examId);
    if (!exam || exam.status === 'DRAFT' || exam.course.status !== 'PUBLISHED') {
      throw new AppError(ERROR_CODES.NOT_FOUND, 404, 'Không tìm thấy bài kiểm tra.');
    }

    const enrollment = await this.repo.findEnrollment(userId, exam.courseId);
    if (!enrollment) {
      throw new AppError(ERROR_CODES.NOT_ENROLLED, 403, 'Bạn chưa đăng ký khóa học này.');
    }

    const attempts = await this.repo.findStudentAttemptsForExam(userId, examId);
    const passScore = Number(exam.passScore);

    return {
      id: exam.id,
      title: exam.title,
      courseId: exam.courseId,
      courseTitle: exam.course.title,
      moduleId: exam.moduleId,
      status: exam.status,
      durationMinutes: exam.durationMinutes,
      passScore,
      questionCount: exam._count.questions,
      myAttempts: attempts.map((a) => {
        const score = Number(a.score);
        return {
          id: a.id,
          attemptNo: a.attemptNo,
          score,
          correctCount: a.correctCount,
          totalQuestions: a.totalQuestions,
          passed: isPassed(score, passScore),
          submittedAt: a.submittedAt.toISOString(),
        };
      }),
    };
  }

  async getExamQuestions(userId: string, examId: string): Promise<ExamQuestionsDto> {
    const exam = await this.repo.findExamWithCourseAndCount(examId);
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

    const questions = await this.repo.findExamQuestionsWithoutCorrect(examId);

    return {
      examId: exam.id,
      durationMinutes: exam.durationMinutes,
      questions: questions.map((q) => ({
        id: q.id,
        position: q.position,
        content: q.content,
        options: q.options.map((o) => ({
          id: o.id,
          position: o.position,
          content: o.content,
        })),
      })),
    };
  }
}

export const examsService = new ExamsService();
