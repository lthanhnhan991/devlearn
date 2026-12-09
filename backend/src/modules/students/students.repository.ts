import { Prisma } from '@prisma/client';
import { prisma } from '../../lib/prisma';
import {
  ACTIVE_WINDOW_DAYS,
  INACTIVE_DAYS,
  type LearningStatus,
} from '../../types/constants';
import type { ActivityType, AdminStudentSummaryDto } from '../../types/dto/admin-student';

export interface RawAdminStudentRow {
  id: string;
  studentCode: string | null;
  fullName: string;
  email: string;
  enrolledCourseCount: number;
  averageProgress: number | null;
  lastLoginAt: Date | null;
  status: 'ACTIVE' | 'LOCKED';
  createdAt: Date;
}

export class StudentsRepository {
  async getSummary(): Promise<AdminStudentSummaryDto> {
    const activeSeconds = ACTIVE_WINDOW_DAYS * 86400;

    const rows = await prisma.$queryRaw<
      {
        totalCount: number;
        activeLast30DaysCount: number;
        notEnrolledCount: number;
        lockedCount: number;
      }[]
    >`
      WITH active_users AS (
        SELECT lp.user_id AS uid
        FROM lesson_progress lp
        WHERE EXTRACT(EPOCH FROM (NOW() - lp.completed_at)) <= ${activeSeconds}
        UNION
        SELECT a.student_id AS uid
        FROM attempts a
        WHERE EXTRACT(EPOCH FROM (NOW() - a.submitted_at)) <= ${activeSeconds}
        UNION
        SELECT am.user_id AS uid
        FROM ai_messages am
        WHERE EXTRACT(EPOCH FROM (NOW() - am.created_at)) <= ${activeSeconds}
      )
      SELECT
        COUNT(*)::int AS "totalCount",
        COUNT(*) FILTER (WHERE u.id IN (SELECT uid FROM active_users))::int AS "activeLast30DaysCount",
        COUNT(*) FILTER (WHERE NOT EXISTS (SELECT 1 FROM enrollments e WHERE e.user_id = u.id))::int AS "notEnrolledCount",
        COUNT(*) FILTER (WHERE u.status = 'LOCKED')::int AS "lockedCount"
      FROM users u
      WHERE u.role = 'STUDENT'
    `;

    const row = rows[0];
    return {
      totalCount: Number(row?.totalCount ?? 0),
      activeLast30DaysCount: Number(row?.activeLast30DaysCount ?? 0),
      notEnrolledCount: Number(row?.notEnrolledCount ?? 0),
      lockedCount: Number(row?.lockedCount ?? 0),
    };
  }

  async findStudents(params: {
    q?: string | undefined;
    courseId?: string | undefined;
    status?: 'ACTIVE' | 'LOCKED' | undefined;
    sort: 'createdAt' | 'fullName' | 'lastLoginAt' | 'averageProgress';
    limit?: number | undefined;
    offset?: number | undefined;
  }): Promise<{ rows: RawAdminStudentRow[]; total: number }> {
    const searchPattern =
      params.q && params.q.trim().length > 0
        ? `%${params.q.trim().replace(/[\\%_]/g, '\\$&')}%`
        : null;

    const whereQ = searchPattern
      ? Prisma.sql`AND (u.full_name ILIKE ${searchPattern} ESCAPE '\\' OR COALESCE(u.student_code, '') ILIKE ${searchPattern} ESCAPE '\\' OR u.email ILIKE ${searchPattern} ESCAPE '\\')`
      : Prisma.empty;

    const whereCourse = params.courseId
      ? Prisma.sql`AND EXISTS (SELECT 1 FROM enrollments e_filter WHERE e_filter.user_id = u.id AND e_filter.course_id = ${params.courseId}::uuid)`
      : Prisma.empty;

    const whereStatus = params.status
      ? Prisma.sql`AND u.status = ${params.status}::"UserStatus"`
      : Prisma.empty;

    const orderSql =
      params.sort === 'fullName'
        ? Prisma.sql`ORDER BY c."fullName" ASC, c.id ASC`
        : params.sort === 'lastLoginAt'
          ? Prisma.sql`ORDER BY c."lastLoginAt" DESC NULLS LAST, c.id ASC`
          : params.sort === 'averageProgress'
            ? Prisma.sql`ORDER BY c."averageProgress" DESC NULLS LAST, c.id ASC`
            : Prisma.sql`ORDER BY c."createdAt" DESC, c.id ASC`;

    const limitSql =
      params.limit !== undefined && params.offset !== undefined
        ? Prisma.sql`LIMIT ${params.limit} OFFSET ${params.offset}`
        : Prisma.empty;

    const baseCte = Prisma.sql`
      WITH course_totals AS (
        SELECT m.course_id, COUNT(*)::int AS total_lessons
        FROM lessons l
        INNER JOIN modules m ON m.id = l.module_id
        WHERE l.is_published = true
        GROUP BY m.course_id
      ),
      user_course_done AS (
        SELECT lp.user_id, m.course_id, COUNT(*)::int AS done_lessons
        FROM lesson_progress lp
        INNER JOIN lessons l ON l.id = lp.lesson_id
        INNER JOIN modules m ON m.id = l.module_id
        WHERE l.is_published = true
        GROUP BY lp.user_id, m.course_id
      ),
      enrollment_progress AS (
        SELECT
          e.user_id,
          e.course_id,
          CASE
            WHEN COALESCE(ct.total_lessons, 0) = 0 THEN 0
            ELSE ROUND((COALESCE(ucd.done_lessons, 0)::numeric / ct.total_lessons) * 100)
          END AS pct
        FROM enrollments e
        LEFT JOIN course_totals ct ON ct.course_id = e.course_id
        LEFT JOIN user_course_done ucd ON ucd.user_id = e.user_id AND ucd.course_id = e.course_id
      ),
      user_stats AS (
        SELECT
          ep.user_id,
          COUNT(*)::int AS enrolled_count,
          ROUND(AVG(ep.pct))::int AS avg_progress
        FROM enrollment_progress ep
        GROUP BY ep.user_id
      ),
      computed AS (
        SELECT
          u.id,
          u.student_code AS "studentCode",
          u.full_name AS "fullName",
          u.email,
          COALESCE(us.enrolled_count, 0)::int AS "enrolledCourseCount",
          us.avg_progress AS "averageProgress",
          u.last_login_at AS "lastLoginAt",
          u.status::text AS status,
          u.created_at AS "createdAt"
        FROM users u
        LEFT JOIN user_stats us ON us.user_id = u.id
        WHERE u.role = 'STUDENT'
        ${whereQ}
        ${whereCourse}
        ${whereStatus}
      )
    `;

    const [countResult, rows] = await Promise.all([
      prisma.$queryRaw<{ total: number }[]>`
        ${baseCte}
        SELECT COUNT(*)::int AS total FROM computed
      `,
      prisma.$queryRaw<
        {
          id: string;
          studentCode: string | null;
          fullName: string;
          email: string;
          enrolledCourseCount: number;
          averageProgress: number | null;
          lastLoginAt: Date | null;
          status: string;
          createdAt: Date;
        }[]
      >`
        ${baseCte}
        SELECT * FROM computed c ${orderSql} ${limitSql}
      `,
    ]);

    return {
      total: countResult[0]?.total ?? 0,
      rows: rows.map((r) => ({
        id: r.id,
        studentCode: r.studentCode,
        fullName: r.fullName,
        email: r.email,
        enrolledCourseCount: Number(r.enrolledCourseCount),
        averageProgress:
          r.averageProgress !== null && r.averageProgress !== undefined
            ? Number(r.averageProgress)
            : null,
        lastLoginAt: r.lastLoginAt,
        status: r.status as 'ACTIVE' | 'LOCKED',
        createdAt: r.createdAt,
      })),
    };
  }

  async findStudentById(studentId: string) {
    return prisma.user.findFirst({
      where: { id: studentId, role: 'STUDENT' },
      select: {
        id: true,
        fullName: true,
        studentCode: true,
        email: true,
        status: true,
        createdAt: true,
        lastLoginAt: true,
      },
    });
  }

  async findCourseOwner(courseId: string) {
    return prisma.course.findUnique({
      where: { id: courseId },
      select: { id: true, title: true, teacherId: true },
    });
  }

  async findEnrollment(studentId: string, courseId: string) {
    return prisma.enrollment.findUnique({
      where: { userId_courseId: { userId: studentId, courseId } },
      select: { userId: true, courseId: true },
    });
  }

  async findStudentEnrollmentsWithMetrics(studentId: string, courseIdFilter?: string) {
    const inactiveSeconds = INACTIVE_DAYS * 86400;
    const whereCourse = courseIdFilter
      ? Prisma.sql`AND e.course_id = ${courseIdFilter}::uuid`
      : Prisma.empty;

    const rows = await prisma.$queryRaw<
      {
        courseId: string;
        courseTitle: string;
        enrolledAt: Date;
        completedAt: Date | null;
        completedLessonCount: number;
        totalLessonCount: number;
        progressPercent: number;
        lastActivityAt: Date | null;
        status: string;
      }[]
    >`
      WITH course_totals AS (
        SELECT m.course_id, COUNT(*)::int AS cnt
        FROM lessons l
        INNER JOIN modules m ON m.id = l.module_id
        WHERE l.is_published = true
        GROUP BY m.course_id
      ),
      lesson_done AS (
        SELECT m.course_id, COUNT(*)::int AS cnt, MAX(lp.completed_at) AS last_at
        FROM lesson_progress lp
        INNER JOIN lessons l ON l.id = lp.lesson_id
        INNER JOIN modules m ON m.id = l.module_id
        WHERE lp.user_id = ${studentId}::uuid AND l.is_published = true
        GROUP BY m.course_id
      ),
      exam_act AS (
        SELECT ex.course_id, MAX(a.submitted_at) AS last_at
        FROM attempts a
        INNER JOIN exams ex ON ex.id = a.exam_id
        WHERE a.student_id = ${studentId}::uuid
        GROUP BY ex.course_id
      ),
      ai_act AS (
        SELECT am.course_id, MAX(am.created_at) AS last_at
        FROM ai_messages am
        WHERE am.user_id = ${studentId}::uuid
        GROUP BY am.course_id
      ),
      joined AS (
        SELECT
          c.id AS "courseId",
          c.title AS "courseTitle",
          e.enrolled_at AS "enrolledAt",
          e.completed_at AS "completedAt",
          COALESCE(ld.cnt, 0)::int AS "completedLessonCount",
          COALESCE(ct.cnt, 0)::int AS "totalLessonCount",
          CASE
            WHEN COALESCE(ct.cnt, 0) = 0 THEN 0
            ELSE ROUND((COALESCE(ld.cnt, 0)::numeric / ct.cnt) * 100)::int
          END AS "progressPercent",
          CASE
            WHEN ld.last_at IS NULL AND ea.last_at IS NULL AND aa.last_at IS NULL THEN NULL
            ELSE GREATEST(
              COALESCE(ld.last_at, '-infinity'::timestamptz),
              COALESCE(ea.last_at, '-infinity'::timestamptz),
              COALESCE(aa.last_at, '-infinity'::timestamptz)
            )
          END AS last_act
        FROM enrollments e
        INNER JOIN courses c ON c.id = e.course_id
        LEFT JOIN course_totals ct ON ct.course_id = e.course_id
        LEFT JOIN lesson_done ld ON ld.course_id = e.course_id
        LEFT JOIN exam_act ea ON ea.course_id = e.course_id
        LEFT JOIN ai_act aa ON aa.course_id = e.course_id
        WHERE e.user_id = ${studentId}::uuid
        ${whereCourse}
      )
      SELECT
        j."courseId",
        j."courseTitle",
        j."enrolledAt",
        j."completedAt",
        j."completedLessonCount",
        j."totalLessonCount",
        j."progressPercent",
        j.last_act AS "lastActivityAt",
        CASE
          WHEN j."completedAt" IS NOT NULL THEN 'COMPLETED'
          WHEN j.last_act IS NULL THEN 'NOT_STARTED'
          WHEN EXTRACT(EPOCH FROM (NOW() - j.last_act)) > ${inactiveSeconds} THEN 'INACTIVE'
          ELSE 'IN_PROGRESS'
        END AS status
      FROM joined j
      ORDER BY j."enrolledAt" DESC
    `;

    return rows.map((r) => ({
      ...r,
      completedLessonCount: Number(r.completedLessonCount),
      totalLessonCount: Number(r.totalLessonCount),
      progressPercent: Number(r.progressPercent),
      status: r.status as LearningStatus,
    }));
  }

  async findStudentExamResults(studentId: string, courseIdFilter?: string) {
    const whereCourse = courseIdFilter
      ? Prisma.sql`AND ex.course_id = ${courseIdFilter}::uuid`
      : Prisma.empty;

    const rows = await prisma.$queryRaw<
      {
        courseId: string;
        courseTitle: string;
        courseTeacherId: string;
        examId: string;
        examTitle: string;
        passScore: Prisma.Decimal;
        attemptCount: number;
        bestScore: Prisma.Decimal;
        lastSubmittedAt: Date;
      }[]
    >`
      SELECT
        c.id AS "courseId",
        c.title AS "courseTitle",
        c.teacher_id AS "courseTeacherId",
        ex.id AS "examId",
        ex.title AS "examTitle",
        ex.pass_score AS "passScore",
        COUNT(*)::int AS "attemptCount",
        MAX(a.score) AS "bestScore",
        MAX(a.submitted_at) AS "lastSubmittedAt"
      FROM attempts a
      INNER JOIN exams ex ON ex.id = a.exam_id
      INNER JOIN courses c ON c.id = ex.course_id
      WHERE a.student_id = ${studentId}::uuid
      ${whereCourse}
      GROUP BY c.id, c.title, c.teacher_id, ex.id, ex.title, ex.pass_score
      ORDER BY MAX(a.submitted_at) DESC
    `;

    return rows.map((r) => ({
      courseId: r.courseId,
      courseTitle: r.courseTitle,
      courseTeacherId: r.courseTeacherId,
      examId: r.examId,
      examTitle: r.examTitle,
      passScore: Number(r.passScore),
      attemptCount: Number(r.attemptCount),
      bestScore: Number(r.bestScore),
      lastSubmittedAt: r.lastSubmittedAt,
    }));
  }

  async countStudentAiQuestions(studentId: string, courseIdFilter?: string): Promise<number> {
    return prisma.aiMessage.count({
      where: courseIdFilter
        ? { userId: studentId, courseId: courseIdFilter }
        : { userId: studentId },
    });
  }

  async findRecentActivities(studentId: string, courseIdFilter?: string) {
    const whereLessonCourse = courseIdFilter
      ? Prisma.sql`AND m.course_id = ${courseIdFilter}::uuid`
      : Prisma.empty;
    const whereExamCourse = courseIdFilter
      ? Prisma.sql`AND ex.course_id = ${courseIdFilter}::uuid`
      : Prisma.empty;
    const whereEnrollCourse = courseIdFilter
      ? Prisma.sql`AND e.course_id = ${courseIdFilter}::uuid`
      : Prisma.empty;
    const whereAiCourse = courseIdFilter
      ? Prisma.sql`AND am.course_id = ${courseIdFilter}::uuid`
      : Prisma.empty;

    const rows = await prisma.$queryRaw<
      {
        type: string;
        courseId: string;
        courseTitle: string;
        targetName: string | null;
        score: Prisma.Decimal | null;
        occurredAt: Date;
      }[]
    >`
      SELECT * FROM (
        SELECT
          'LESSON_COMPLETED' AS type,
          c.id AS "courseId",
          c.title AS "courseTitle",
          l.title AS "targetName",
          NULL::numeric AS score,
          lp.completed_at AS "occurredAt"
        FROM lesson_progress lp
        INNER JOIN lessons l ON l.id = lp.lesson_id
        INNER JOIN modules m ON m.id = l.module_id
        INNER JOIN courses c ON c.id = m.course_id
        WHERE lp.user_id = ${studentId}::uuid ${whereLessonCourse}

        UNION ALL

        SELECT
          'EXAM_SUBMITTED' AS type,
          c.id AS "courseId",
          c.title AS "courseTitle",
          ex.title AS "targetName",
          a.score AS score,
          a.submitted_at AS "occurredAt"
        FROM attempts a
        INNER JOIN exams ex ON ex.id = a.exam_id
        INNER JOIN courses c ON c.id = ex.course_id
        WHERE a.student_id = ${studentId}::uuid ${whereExamCourse}

        UNION ALL

        SELECT
          'COURSE_ENROLLED' AS type,
          c.id AS "courseId",
          c.title AS "courseTitle",
          NULL::text AS "targetName",
          NULL::numeric AS score,
          e.enrolled_at AS "occurredAt"
        FROM enrollments e
        INNER JOIN courses c ON c.id = e.course_id
        WHERE e.user_id = ${studentId}::uuid ${whereEnrollCourse}

        UNION ALL

        SELECT
          'COURSE_COMPLETED' AS type,
          c.id AS "courseId",
          c.title AS "courseTitle",
          NULL::text AS "targetName",
          NULL::numeric AS score,
          e.completed_at AS "occurredAt"
        FROM enrollments e
        INNER JOIN courses c ON c.id = e.course_id
        WHERE e.user_id = ${studentId}::uuid AND e.completed_at IS NOT NULL ${whereEnrollCourse}

        UNION ALL

        SELECT
          'AI_QUESTION' AS type,
          c.id AS "courseId",
          c.title AS "courseTitle",
          NULL::text AS "targetName",
          NULL::numeric AS score,
          am.created_at AS "occurredAt"
        FROM ai_messages am
        INNER JOIN courses c ON c.id = am.course_id
        WHERE am.user_id = ${studentId}::uuid ${whereAiCourse}
      ) activities
      ORDER BY "occurredAt" DESC
      LIMIT 20
    `;

    return rows.map((r) => ({
      type: r.type as ActivityType,
      courseId: r.courseId,
      courseTitle: r.courseTitle,
      targetName: r.targetName,
      score: r.score !== null && r.score !== undefined ? Number(r.score) : null,
      occurredAt: r.occurredAt,
    }));
  }
}

export const studentsRepository = new StudentsRepository();
