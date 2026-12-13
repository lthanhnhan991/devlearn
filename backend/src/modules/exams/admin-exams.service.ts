import { Prisma } from '@prisma/client';
import { AppError, ERROR_CODES } from '../../types/errors';
import type { Role, ExamStatus } from '../../types/constants';
import type {
  AdminExamRowDto,
  AdminExamDto,
  AdminQuestionDto,
  CreateAdminExamReq,
  UpdateAdminExamReq,
  QuestionInput,
  UpdateAdminQuestionRes,
  DeleteAdminQuestionRes,
  ImportMode,
  ImportQuestionsRes,
} from '../../types/dto/admin-exam';
import { validateImportPayload } from './exam-import-validator';
import {
  AdminExamsRepository,
  adminExamsRepository as defaultRepo,
} from './admin-exams.repository';

type ExamWithDetails = NonNullable<Awaited<ReturnType<AdminExamsRepository['findExamByIdWithDetails']>>>;

function mapQuestionToDto(
  q: ExamWithDetails['questions'][number],
  isExposed: boolean,
): AdminQuestionDto {
  return {
    id: q.id,
    position: q.position,
    content: q.content,
    isExposed,
    options: q.options.map((o) => ({
      id: o.id,
      position: o.position,
      content: o.content,
      isCorrect: o.isCorrect,
    })),
  };
}

function mapExamToDto(exam: ExamWithDetails): AdminExamDto {
  const latestSubmittedAt = exam.attempts[0]?.submittedAt ?? null;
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
    hasAttempts: exam._count.attempts > 0,
    questions: exam.questions.map((q) => {
      const isExposed =
        latestSubmittedAt !== null && latestSubmittedAt.getTime() >= q.createdAt.getTime();
      return mapQuestionToDto(q, isExposed);
    }),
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

    try {
      const created = await this.repo.createExam({
        courseId,
        moduleId: input.moduleId,
        title: input.title.trim(),
        durationMinutes: input.durationMinutes,
        passScore: input.passScore,
      });
      return mapExamToDto(created);
    } catch (err) {
      if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') {
        throw new AppError(
          ERROR_CODES.EXAM_DUPLICATE,
          409,
          input.moduleId
            ? 'Module này đã có bài kiểm tra.'
            : 'Khóa học này đã có bài kiểm tra cuối khóa.',
        );
      }
      throw err;
    }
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

  // ───────────── Questions (mọi trạng thái bài; bảo toàn lịch sử theo ADR-023) ─────────────

  async createQuestion(
    userId: string,
    userRole: Role,
    examId: string,
    input: QuestionInput,
  ): Promise<AdminQuestionDto> {
    await this.assertExamOwner(userId, userRole, examId);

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
      isExposed: false,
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
    input: QuestionInput,
  ): Promise<UpdateAdminQuestionRes> {
    const question = await this.repo.findQuestionWithExam(questionId);
    if (!question) {
      throw new AppError(ERROR_CODES.NOT_FOUND, 404, 'Không tìm thấy câu hỏi.');
    }
    if (userRole === 'TEACHER' && question.exam.course.teacherId !== userId) {
      throw new AppError(ERROR_CODES.FORBIDDEN, 403, 'Bạn không có quyền sửa câu hỏi này.');
    }
    if (question.retiredAt !== null) {
      throw new AppError(
        ERROR_CODES.QUESTION_RETIRED,
        409,
        'Câu hỏi này đã được gỡ khỏi phiên bản hiện hành của đề.',
      );
    }

    const isExposed = await this.repo.isQuestionExposed(question.examId, question.createdAt);
    // Bài OPEN luôn tạo bản mới (đổi ID) để cơ chế expectedQuestionIds phát hiện được thay đổi
    const mustVersion = isExposed || question.exam.status === 'OPEN';

    const sanitized = {
      content: input.content.trim(),
      options: input.options.map((o) => ({
        content: o.content.trim(),
        isCorrect: o.isCorrect,
      })),
    };

    if (!mustVersion) {
      const updated = await this.repo.replaceQuestionInPlace(questionId, sanitized);
      return {
        id: updated.id,
        position: updated.position,
        content: updated.content,
        isExposed: false,
        replacedQuestionId: null,
        options: updated.options.map((o) => ({
          id: o.id,
          position: o.position,
          content: o.content,
          isCorrect: o.isCorrect,
        })),
      };
    }

    const created = await this.repo.versionQuestion(questionId, {
      examId: question.examId,
      position: question.position,
      ...sanitized,
    });

    return {
      id: created.id,
      position: created.position,
      content: created.content,
      isExposed: false,
      replacedQuestionId: questionId,
      options: created.options.map((o) => ({
        id: o.id,
        position: o.position,
        content: o.content,
        isCorrect: o.isCorrect,
      })),
    };
  }

  async deleteQuestion(
    userId: string,
    userRole: Role,
    questionId: string,
  ): Promise<DeleteAdminQuestionRes> {
    const question = await this.repo.findQuestionWithExam(questionId);
    if (!question) {
      throw new AppError(ERROR_CODES.NOT_FOUND, 404, 'Không tìm thấy câu hỏi.');
    }
    if (userRole === 'TEACHER' && question.exam.course.teacherId !== userId) {
      throw new AppError(ERROR_CODES.FORBIDDEN, 403, 'Bạn không có quyền xóa câu hỏi này.');
    }
    if (question.retiredAt !== null) {
      throw new AppError(
        ERROR_CODES.QUESTION_RETIRED,
        409,
        'Câu hỏi này đã được gỡ khỏi đề.',
      );
    }

    if (question.exam.status === 'OPEN') {
      const activeCount = await this.repo.countQuestions(question.examId);
      if (activeCount <= 1) {
        throw new AppError(
          ERROR_CODES.EXAM_EMPTY,
          409,
          'Không thể gỡ câu hỏi cuối cùng khi bài kiểm tra đang mở.',
        );
      }
    }

    const isExposed = await this.repo.isQuestionExposed(question.examId, question.createdAt);
    if (isExposed) {
      await this.repo.retireQuestion(questionId);
      return { outcome: 'RETIRED' };
    }

    await this.repo.deleteQuestion(questionId);
    return { outcome: 'DELETED' };
  }

  async reorderQuestions(
    userId: string,
    userRole: Role,
    examId: string,
    orderedIds: string[],
  ): Promise<string[]> {
    await this.assertExamOwner(userId, userRole, examId);

    const total = await this.repo.countQuestions(examId);
    const uniqueIds = new Set(orderedIds);
    if (orderedIds.length !== total || uniqueIds.size !== total) {
      throw new AppError(
        ERROR_CODES.VALIDATION_ERROR,
        400,
        'Danh sách ID phải đầy đủ và khớp tập câu hỏi đang hoạt động của bài kiểm tra.',
      );
    }

    await this.repo.reorderQuestions(orderedIds);
    return orderedIds;
  }

  async importQuestions(
    userId: string,
    userRole: Role,
    examId: string,
    mode: ImportMode,
    dryRun: boolean,
    rawBody: unknown,
  ): Promise<ImportQuestionsRes> {
    const exam = await this.assertExamOwner(userId, userRole, examId);
    const latestSubmittedAt = exam.attempts[0]?.submittedAt ?? null;

    const existingContents = exam.questions.map((q) => q.content);
    const validation = validateImportPayload(rawBody, existingContents, mode);

    if (validation.errors.length > 0) {
      throw new AppError(
        ERROR_CODES.VALIDATION_ERROR,
        400,
        `Dữ liệu có ${validation.errors.length} lỗi${validation.truncated ? ' (đã cắt tối đa 100 lỗi)' : ''}.`,
        validation.errors,
      );
    }

    const retireIds: string[] = [];
    const deleteIds: string[] = [];

    if (mode === 'replace') {
      for (const q of exam.questions) {
        const isExposed =
          latestSubmittedAt !== null && latestSubmittedAt.getTime() >= q.createdAt.getTime();
        if (isExposed) {
          retireIds.push(q.id);
        } else {
          deleteIds.push(q.id);
        }
      }
    }

    if (dryRun) {
      return {
        valid: true,
        questionCount: validation.questions.length,
        wouldRetire: retireIds.length,
        wouldDelete: deleteIds.length,
        warnings: validation.warnings,
      };
    }

    const maxPos = mode === 'append' ? await this.repo.findMaxQuestionPosition(examId) : null;
    const startPosition = mode === 'replace' ? 0 : maxPos !== null ? maxPos + 1 : 0;

    const created = await this.repo.importQuestions(examId, {
      retireIds,
      deleteIds,
      startPosition,
      questions: validation.questions,
    });

    return {
      mode,
      created: created.length,
      retired: retireIds.length,
      deleted: deleteIds.length,
      questions: created.map((q) => mapQuestionToDto(q, false)),
      ...(validation.warnings.length > 0 ? { warnings: validation.warnings } : {}),
    };
  }
}

export const adminExamsService = new AdminExamsService();
