import { AppError, ERROR_CODES } from '../../types/errors';
import { LABELS } from '../../types/labels';
import type { Role, CourseLevel } from '../../types/constants';
import type {
  AdminCourseOverviewDto,
  CourseStudentRowDto,
  CourseStudentsQuery,
  CourseStudentsExportQuery,
} from '../../types/dto/admin-course-detail';
import { buildCsvDocument } from '../../lib/csv';
import {
  CourseStudentsRepository,
  courseStudentsRepository as defaultRepo,
} from './course-students.repository';

function slugifyFilename(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'khoa-hoc';
}

export class CourseStudentsService {
  constructor(private readonly repo: CourseStudentsRepository = defaultRepo) {}

  private assertOwnerOrAdmin(userId: string, userRole: Role, teacherId: string) {
    if (userRole === 'TEACHER' && teacherId !== userId) {
      throw new AppError(ERROR_CODES.FORBIDDEN, 403, 'Bạn không phụ trách khóa học này.');
    }
  }

  async getOverview(
    userId: string,
    userRole: Role,
    courseId: string,
  ): Promise<AdminCourseOverviewDto> {
    const course = await this.repo.findCourseForOverview(courseId);
    if (!course) {
      throw new AppError(ERROR_CODES.NOT_FOUND, 404, 'Không tìm thấy khóa học.');
    }

    this.assertOwnerOrAdmin(userId, userRole, course.teacherId);

    const [progressStats, averageExamScore] = await Promise.all([
      this.repo.findAllEnrolledProgressForOverview(courseId),
      this.repo.findCourseAverageExamScore(courseId),
    ]);

    let totalPublishedDurationSeconds = 0;
    const structureModules = course.modules.map((m) => {
      const publishedLessons = m.lessons.filter((l) => l.isPublished);
      for (const l of publishedLessons) {
        if (l.durationSeconds && l.durationSeconds > 0) {
          totalPublishedDurationSeconds += l.durationSeconds;
        }
      }
      return {
        id: m.id,
        title: m.title,
        position: m.position,
        lessonCount: m.lessons.length,
        publishedLessonCount: publishedLessons.length,
        examCount: m._count.exams,
        // Q-28: trạng thái module suy ra từ bài học đã xuất bản
        status: (publishedLessons.length >= 1 ? 'PUBLISHED' : 'DRAFT') as 'PUBLISHED' | 'DRAFT',
      };
    });

    const totalDurationMinutes = Math.ceil(totalPublishedDurationSeconds / 60);
    const finalExam = course.exams[0] ?? null;

    return {
      course: {
        id: course.id,
        title: course.title,
        description: course.description,
        status: course.status,
        topic: {
          id: course.topic.id,
          name: course.topic.name,
          slug: course.topic.slug,
          color: course.topic.color,
          icon: course.topic.icon,
        },
        level: course.level as CourseLevel,
        teacher: {
          id: course.teacher.id,
          fullName: course.teacher.fullName,
        },
        createdAt: course.createdAt.toISOString(),
        totalDurationMinutes,
        enrollmentCount: course._count.enrollments,
      },
      summary: {
        enrolledCount: progressStats.enrolledCount,
        averageProgress: progressStats.averageProgress,
        completedCount: progressStats.completedCount,
        averageExamScore,
      },
      progressDistribution: {
        notStarted: progressStats.notStarted,
        low: progressStats.low,
        mid: progressStats.mid,
        full: progressStats.full,
      },
      structure: {
        modules: structureModules,
        finalExam: finalExam
          ? {
              id: finalExam.id,
              title: finalExam.title,
              status: finalExam.status,
            }
          : null,
      },
    };
  }

  async listStudents(
    userId: string,
    userRole: Role,
    courseId: string,
    query: CourseStudentsQuery,
  ): Promise<{
    data: CourseStudentRowDto[];
    meta: { page: number; pageSize: number; total: number; totalPages: number };
  }> {
    const course = await this.repo.findCourseOwner(courseId);
    if (!course) {
      throw new AppError(ERROR_CODES.NOT_FOUND, 404, 'Không tìm thấy khóa học.');
    }

    this.assertOwnerOrAdmin(userId, userRole, course.teacherId);

    const offset = (query.page - 1) * query.pageSize;
    const { rows, total } = await this.repo.findCourseStudents({
      courseId,
      q: query.q,
      status: query.status,
      sort: query.sort,
      limit: query.pageSize,
      offset,
    });

    const data: CourseStudentRowDto[] = rows.map((r) => ({
      studentId: r.studentId,
      studentCode: r.studentCode,
      fullName: r.fullName,
      enrolledAt: r.enrolledAt.toISOString(),
      progressPercent: r.progressPercent,
      completedLessonCount: r.completedLessonCount,
      totalLessonCount: r.totalLessonCount,
      averageExamScore: r.averageExamScore,
      lastActivityAt: r.lastActivityAt ? r.lastActivityAt.toISOString() : null,
      status: r.status,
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

  async exportStudentsCsv(
    userId: string,
    userRole: Role,
    courseId: string,
    query: CourseStudentsExportQuery,
  ): Promise<{ filename: string; csvContent: string }> {
    const course = await this.repo.findCourseOwner(courseId);
    if (!course) {
      throw new AppError(ERROR_CODES.NOT_FOUND, 404, 'Không tìm thấy khóa học.');
    }

    this.assertOwnerOrAdmin(userId, userRole, course.teacherId);

    const [{ rows }, exams, bestScores] = await Promise.all([
      this.repo.findCourseStudents({
        courseId,
        q: query.q,
        status: query.status,
        sort: 'enrolledAt',
      }),
      this.repo.findCoursePublishedExams(courseId),
      this.repo.findStudentBestExamScoresForCourse(courseId),
    ]);

    const scoreMap = new Map<string, number>();
    for (const bs of bestScores) {
      scoreMap.set(`${bs.studentId}:${bs.examId}`, bs.bestScore);
    }

    const headers = [
      'MSSV',
      'Họ tên',
      'Ngày đăng ký',
      'Tiến độ (%)',
      'Bài hoàn thành',
      'Tổng số bài',
      'Điểm TB',
      'Hoạt động gần nhất',
      'Trạng thái',
      ...exams.map((ex) => ex.title),
    ];

    const csvRows = rows.map((r) => [
      r.studentCode ?? '',
      r.fullName,
      r.enrolledAt.toISOString(),
      r.progressPercent,
      r.completedLessonCount,
      r.totalLessonCount,
      r.averageExamScore !== null ? r.averageExamScore : '',
      r.lastActivityAt ? r.lastActivityAt.toISOString() : '',
      LABELS.learningStatus[r.status],
      ...exams.map((ex) => {
        const val = scoreMap.get(`${r.studentId}:${ex.id}`);
        return val !== undefined ? val : '';
      }),
    ]);

    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const slug = slugifyFilename(course.title);
    const filename = `bang-diem_${slug}_${dateStr}.csv`;

    return {
      filename,
      csvContent: buildCsvDocument(headers, csvRows),
    };
  }
}

export const courseStudentsService = new CourseStudentsService();
