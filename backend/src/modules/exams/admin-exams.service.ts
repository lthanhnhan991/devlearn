import { AppError, ERROR_CODES } from '../../types/errors';
import type { Role, ExamStatus } from '../../types/constants';
import type {
  AdminExamRowDto,
  AdminExamDto,
  AdminQuestionDto,
  CreateAdminExamReq,
  UpdateAdminExamReq,
  AdminQuestionUpsertReq,
} from '../../types/dto/admin-exam';
import {
  AdminExamsRepository,
  adminExamsRepository as defaultRepo,
} from './admin-exams.repository';

function mapExamToDto(exam: NonNullable<Awaited<ReturnType<AdminExamsRepository['findExamByIdWithDetails']>>>): AdminExamDto {
  return {
    id: exam.id,
    courseId: exam.course.id,
    courseTitle: exam.course.title,
    title: exam.title,
    moduleId: exam.moduleId,
    moduleTitle: exam.module ? exam.module.title : null,
    status: exam.status,
    durationMinutes: exam.durationMinutes,
    passScore: Number(exam.passScore),
    questionCount: exam.questions.length,
    attemptCount: exam._count.attempts,
    questions: exam.questions.map((q) => ({
      id: q.id,
      position: q.position,
      content: q.content,
      options: q.options.map((o) => ({
        id: o.id,
        position: o.position,
        content: o.content,
        isCorrect: o.isCorrect,
      })),
    })),
  };
}

export class AdminExamsService {
  constructor(private readonly repo: AdminExamsRepository = defaultRepo) {}

  private async assertCourseOwner(userId: string, userRole: Role, courseId: string) {
    const course = await this.repo.findCourseOwner(courseId);
    if (!course) {
      throw new AppError(ERROR_CODES.NOT_FOUND, 404, 'Không tìm thấy khóa học.');
    }
    if (userRole === 'TEACHER' && course.teacherId !== userId) {
      throw new AppError(ERROR_CODES.FORBIDDEN, 403, 'Bạn không có quyền thao tác trên khóa học này.');
    }
    return course;
  }

  private async assertExamOwner(userId: string, userRole: Role, examId: string) {
    const exam = await this.repo.findExamByIdWithDetails(examId);
    if (!exam) {
      throw new AppError(ERROR_CODES.NOT_FOUND, 404, 'Không tìm thấy bài kiểm tra.');
    }
    if (userRole === 'TEACHER' && exam.course.teacherId !== userId) {
      throw new AppError(ERROR_CODES.FORBIDDEN, 403, 'Bạn không có quyền thao tác trên bài kiểm tra này.');
    }
    return exam;
  }

  async listExams(userId: string, userRole: Role, courseId: string): Promise<AdminExamRowDto[]> {
    await this.assertCourseOwner(userId, userRole, courseId);

    const exams = await this.repo.findCourseExams(courseId);
    // Sắp theo vị trí module tăng dần; bài cuối khóa (moduleId === null) ở cuối
    exams.sort((a, b) => {
      if (a.module === null && b.module === null) return 0;
      if (a.module === null) return 1;
      if (b.module === null) return -1;
      return a.module.position - b.module.position;
    });

    return exams.map((e) => ({
      id: e.id,
      title: e.title,
      moduleId: e.moduleId,
      moduleTitle: e.module ? e.module.title : null,
      status: e.status,
      durationMinutes: e.durationMinutes,
      passScore: Number(e.passScore),
      questionCount: e._count.questions,
      attemptCount: e._count.attempts,
    }));
  }

  async createExam(
    userId: string,
    userRole: Role,
    courseId: string,
    input: CreateAdminExamReq,
  ): Promise<AdminExamDto> {
    await this.assertCourseOwner(userId, userRole, courseId);

    if (input.moduleId !== null) {
      const mod = await this.repo.findModuleInCourse(input.moduleId, courseId);
      if (!mod) {
        throw new AppError(ERROR_CODES.VALIDATION_ERROR, 400, 'Module không thuộc khóa học này.');
      }
    }

    const duplicate = await this.repo.findDuplicateExam(courseId, input.moduleId);
    if (duplicate) {
      throw new AppError(
        ERROR_CODES.EXAM_DUPLICATE,
        409,
        input.moduleId
          ? 'Module này đã có bài kiểm tra.'
          : 'Khóa học này đã có bài kiểm tra cuối khóa.',
      );
    }

    const created = await this.repo.createExam({
      courseId,
      moduleId: input.moduleId,
      title: input.title.trim(),
      durationMinutes: input.durationMinutes,
      passScore: input.passScore,
    });

    return mapExamToDto(created);
  }

  async getExam(userId: string, userRole: Role, examId: string): Promise<AdminExamDto> {
    const exam = await this.assertExamOwner(userId, userRole, examId);
    return mapExamToDto(exam);
  }

  async updateExam(
    userId: string,
    userRole: Role,
    examId: string,
    input: UpdateAdminExamReq,
  ): Promise<AdminExamDto> {
    await this.assertExamOwner(userId, userRole, examId);

    const updated = await this.repo.updateExam(examId, {
      title: input.title !== undefined ? input.title.trim() : undefined,
      durationMinutes: input.durationMinutes,
      passScore: input.passScore,
    });

    return mapExamToDto(updated);
  }

  async updateExamStatus(
    userId: string,
    userRole: Role,
    examId: string,
    nextStatus: ExamStatus,
  ): Promise<AdminExamDto> {
    const exam = await this.assertExamOwner(userId, userRole, examId);

    if (nextStatus === 'OPEN' && exam.questions.length === 0) {
      throw new AppError(
        ERROR_CODES.EXAM_EMPTY,
        409,
        'Bài kiểm tra cần có ít nhất 1 câu hỏi trước khi mở.',
      );
    }

    if (nextStatus === 'DRAFT' && exam._count.attempts > 0) {
      throw new AppError(
        ERROR_CODES.EXAM_HAS_ATTEMPTS,
        409,
        'Không thể chuyển về Nháp vì bài kiểm tra đã có sinh viên làm bài.',
      );
    }

    const updated = await this.repo.updateExamStatus(examId, nextStatus);
    return mapExamToDto(updated);
  }

  async deleteExam(userId: string, userRole: Role, examId: string): Promise<void> {
    const exam = await this.assertExamOwner(userId, userRole, examId);

    if (exam._count.attempts > 0) {
      throw new AppError(
        ERROR_CODES.EXAM_HAS_ATTEMPTS,
        409,
        'Không thể xóa bài kiểm tra đã có lượt làm bài.',
      );
    }

    await this.repo.deleteExam(examId);
  }

  // ───────────── Questions (chỉ khi bài DRAFT) ─────────────

  async createQuestion(
    userId: string,
    userRole: Role,
    examId: string,
    input: AdminQuestionUpsertReq,
  ): Promise<AdminQuestionDto> {
    const exam = await this.assertExamOwner(userId, userRole, examId);
    if (exam.status !== 'DRAFT') {
      throw new AppError(
        ERROR_CODES.EXAM_NOT_EDITABLE,
        409,
        'Chỉ có thể thêm câu hỏi khi bài kiểm tra ở trạng thái Nháp.',
      );
    }

    const maxPos = await this.repo.findMaxQuestionPosition(examId);
    const position = maxPos !== null ? maxPos + 1 : 0;

    const created = await this.repo.createQuestionWithOptions({
      examId,
      position,
      content: input.content.trim(),
      options: input.options.map((o) => ({
        content: o.content.trim(),
        isCorrect: o.isCorrect,
      })),
    });

    return {
      id: created.id,
      position: created.position,
      content: created.content,
      options: created.options.map((o) => ({
        id: o.id,
        position: o.position,
        content: o.content,
        isCorrect: o.isCorrect,
      })),
    };
  }

  async updateQuestion(
    userId: string,
    userRole: Role,
    questionId: string,
    input: AdminQuestionUpsertReq,
  ): Promise<AdminQuestionDto> {
    const question = await this.repo.findQuestionWithExam(questionId);
    if (!question) {
      throw new AppError(ERROR_CODES.NOT_FOUND, 404, 'Không tìm thấy câu hỏi.');
    }
    if (userRole === 'TEACHER' && question.exam.course.teacherId !== userId) {
      throw new AppError(ERROR_CODES.FORBIDDEN, 403, 'Bạn không có quyền sửa câu hỏi này.');
    }
    if (question.exam.status !== 'DRAFT') {
      throw new AppError(
        ERROR_CODES.EXAM_NOT_EDITABLE,
        409,
        'Không thể sửa câu hỏi khi bài kiểm tra đã mở hoặc đóng.',
      );
    }

    const updated = await this.repo.replaceQuestionWithOptions(questionId, {
      content: input.content.trim(),
      options: input.options.map((o) => ({
        content: o.content.trim(),
        isCorrect: o.isCorrect,
      })),
    });

    return {
      id: updated.id,
      position: updated.position,
      content: updated.content,
      options: updated.options.map((o) => ({
        id: o.id,
        position: o.position,
        content: o.content,
        isCorrect: o.isCorrect,
      })),
    };
  }

  async deleteQuestion(userId: string, userRole: Role, questionId: string): Promise<void> {
    const question = await this.repo.findQuestionWithExam(questionId);
    if (!question) {
      throw new AppError(ERROR_CODES.NOT_FOUND, 404, 'Không tìm thấy câu hỏi.');
    }
    if (userRole === 'TEACHER' && question.exam.course.teacherId !== userId) {
      throw new AppError(ERROR_CODES.FORBIDDEN, 403, 'Bạn không có quyền xóa câu hỏi này.');
    }
    if (question.exam.status !== 'DRAFT') {
      throw new AppError(
        ERROR_CODES.EXAM_NOT_EDITABLE,
        409,
        'Không thể xóa câu hỏi khi bài kiểm tra đã mở hoặc đóng.',
      );
    }

    await this.repo.deleteQuestion(questionId);
  }

  async reorderQuestions(
    userId: string,
    userRole: Role,
    examId: string,
    orderedIds: string[],
  ): Promise<string[]> {
    const exam = await this.assertExamOwner(userId, userRole, examId);
    if (exam.status !== 'DRAFT') {
      throw new AppError(
        ERROR_CODES.EXAM_NOT_EDITABLE,
        409,
        'Chỉ có thể sắp xếp câu hỏi khi bài kiểm tra ở trạng thái Nháp.',
      );
    }

    const total = await this.repo.countQuestions(examId);
    const uniqueIds = new Set(orderedIds);
    if (orderedIds.length !== total || uniqueIds.size !== total) {
      throw new AppError(
        ERROR_CODES.VALIDATION_ERROR,
        400,
        'Danh sách ID phải đầy đủ và khớp tập câu hỏi của bài kiểm tra.',
      );
    }

    await this.repo.reorderQuestions(orderedIds);
    return orderedIds;
  }
}

export const adminExamsService = new AdminExamsService();
