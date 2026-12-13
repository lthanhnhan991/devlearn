import { AppError, ERROR_CODES } from '../../types/errors';
import { isPassed } from '../../types/scoring';
import type { Role } from '../../types/constants';
import type {
  AdminStudentRowDto,
  AdminStudentSummaryDto,
  AdminStudentsQuery,
  AdminStudentsExportQuery,
  StudentProfileDto,
} from '../../types/dto/admin-student';
import { buildCsvDocument } from '../../lib/csv';
import {
  StudentsRepository,
  studentsRepository as defaultRepo,
} from './students.repository';

export class StudentsService {
  constructor(private readonly repo: StudentsRepository = defaultRepo) {}

  async getSummary(): Promise<AdminStudentSummaryDto> {
    return this.repo.getSummary();
  }

  async listStudents(query: AdminStudentsQuery): Promise<{
    data: AdminStudentRowDto[];
    meta: { page: number; pageSize: number; total: number; totalPages: number };
  }> {
    const offset = (query.page - 1) * query.pageSize;
    const { rows, total } = await this.repo.findStudents({
      q: query.q,
      courseId: query.courseId,
      status: query.status,
      sort: query.sort,
      limit: query.pageSize,
      offset,
    });

    const data: AdminStudentRowDto[] = rows.map((r) => ({
      id: r.id,
      studentCode: r.studentCode,
      fullName: r.fullName,
      email: r.email,
      enrolledCourseCount: r.enrolledCourseCount,
      averageProgress: r.averageProgress,
      lastLoginAt: r.lastLoginAt ? r.lastLoginAt.toISOString() : null,
      status: r.status,
      createdAt: r.createdAt.toISOString(),
    }));

    return {
      data,
      meta: {
        page: query.page,
        pageSize: query.pageSize,
        total,
        totalPages: Math.max(1, Math.ceil(total / query.pageSize)),
      },
    };
  }

  async exportStudentsCsv(query: AdminStudentsExportQuery): Promise<{
    filename: string;
    csvContent: string;
  }> {
    const { rows } = await this.repo.findStudents({
      q: query.q,
      courseId: query.courseId,
      status: query.status,
      sort: 'createdAt',
    });

    const headers = [
      'MSSV',
      'Họ tên',
      'Email',
      'Số khóa đã đăng ký',
      'Tiến độ TB (%)',
      'Đăng nhập gần nhất',
      'Trạng thái tài khoản',
      'Ngày tạo',
    ];

    const csvRows = rows.map((r) => [
      r.studentCode ?? '',
      r.fullName,
      r.email,
      r.enrolledCourseCount,
      r.averageProgress !== null ? r.averageProgress : '',
      r.lastLoginAt ? r.lastLoginAt.toISOString() : '',
      r.status === 'ACTIVE' ? 'Hoạt động' : 'Bị khóa',
      r.createdAt.toISOString(),
    ]);

    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    return {
      filename: `danh-sach-sinh-vien_${dateStr}.csv`,
      csvContent: buildCsvDocument(headers, csvRows),
    };
  }

  async getStudentProfile(
    callerId: string,
    callerRole: Role,
    studentId: string,
    courseId?: string,
  ): Promise<StudentProfileDto> {
    const isCourseScope = courseId !== undefined;

    if (isCourseScope) {
      const course = await this.repo.findCourseOwner(courseId);
      if (!course) {
        throw new AppError(ERROR_CODES.NOT_FOUND, 404, 'Không tìm thấy khóa học.');
      }
      if (callerRole === 'TEACHER' && course.teacherId !== callerId) {
        throw new AppError(ERROR_CODES.FORBIDDEN, 403, 'Bạn không phụ trách khóa học này.');
      }
      const enrollment = await this.repo.findEnrollment(studentId, courseId);
      if (!enrollment) {
        throw new AppError(
          ERROR_CODES.NOT_FOUND,
          404,
          'Sinh viên chưa đăng ký khóa học này.',
        );
      }
    }

    const student = await this.repo.findStudentById(studentId);
    if (!student) {
      throw new AppError(ERROR_CODES.NOT_FOUND, 404, 'Không tìm thấy sinh viên.');
    }

    const [enrollments, examResults, recentActivities] = await Promise.all([
      this.repo.findStudentEnrollmentsWithMetrics(studentId, courseId),
      this.repo.findStudentExamResults(studentId, courseId),
      this.repo.findRecentActivities(studentId, courseId),
    ]);

    const completedCourseCount = enrollments.filter((e) => e.completedAt !== null).length;
    const completedLessonCount = enrollments.reduce(
      (sum, e) => sum + e.completedLessonCount,
      0,
    );

    let averageExamScore: number | null = null;
    if (examResults.length > 0) {
      const sumBest = examResults.reduce((sum, r) => sum + r.bestScore, 0);
      averageExamScore = Math.round((sumBest / examResults.length) * 100) / 100;
    }

    return {
      scope: isCourseScope ? 'COURSE' : 'ALL',
      student: {
        id: student.id,
        fullName: student.fullName,
        studentCode: student.studentCode,
        email: isCourseScope ? null : student.email,
        status: isCourseScope ? null : student.status,
        createdAt: isCourseScope ? null : student.createdAt.toISOString(),
        lastLoginAt:
          isCourseScope || !student.lastLoginAt
            ? null
            : student.lastLoginAt.toISOString(),
      },
      summary: {
        enrolledCourseCount: enrollments.length,
        completedCourseCount,
        completedLessonCount,
        averageExamScore,
        // Số bài kiểm tra khác nhau mà sinh viên đã nộp ít nhất một lượt (trong phạm vi hồ sơ)
        examAttemptedCount: examResults.length,
      },
      enrollments: enrollments.map((e) => ({
        course: { id: e.courseId, title: e.courseTitle },
        enrolledAt: e.enrolledAt.toISOString(),
        progressPercent: e.progressPercent,
        completedLessonCount: e.completedLessonCount,
        totalLessonCount: e.totalLessonCount,
        lastActivityAt: e.lastActivityAt ? e.lastActivityAt.toISOString() : null,
        status: e.status,
      })),
      examResults: examResults.map((r) => ({
        course: { id: r.courseId, title: r.courseTitle },
        exam: { id: r.examId, title: r.examTitle },
        attemptCount: r.attemptCount,
        bestScore: r.bestScore,
        passed: isPassed(r.bestScore, r.passScore),
        lastSubmittedAt: r.lastSubmittedAt.toISOString(),
        // ADR-013 / ADR-019: chỉ chủ khóa mới được xem từng câu (A08)
        canReviewAttempts: r.courseTeacherId === callerId,
      })),
      recentActivities: recentActivities.map((a) => ({
        type: a.type,
        courseId: a.courseId,
        courseTitle: a.courseTitle,
        targetName: a.targetName,
        score: a.score,
        occurredAt: a.occurredAt.toISOString(),
      })),
    };
  }
}

export const studentsService = new StudentsService();
