import { Prisma } from '@prisma/client';
import { prisma } from '../../lib/prisma';
import { INACTIVE_DAYS, type LearningStatus } from '../../types/constants';

export interface RawCourseStudentRow {
  studentId: string;
  studentCode: string | null;
  fullName: string;
  enrolledAt: Date;
  completedLessonCount: number;
  totalLessonCount: number;
  progressPercent: number;
  averageExamScore: number | null;
  lastActivityAt: Date | null;
  status: LearningStatus;
}

export class CourseStudentsRepository {
  async findCourseForOverview(courseId: string) {
    return prisma.course.findUnique({
      where: { id: courseId },
      include: {
        topic: true,
        teacher: { select: { id: true, fullName: true } },
        _count: { select: { enrollments: true } },
        modules: {
          orderBy: { position: 'asc' },
          include: {
            lessons: {
              select: { id: true, isPublished: true, durationSeconds: true },
            },
            _count: { select: { exams: true } },
          },
        },
        exams: {
          where: { moduleId: null },
          select: { id: true, title: true, status: true },
          take: 1,
        },
      },
    });
  }

  async findCourseOwner(courseId: string) {
    return prisma.course.findUnique({
      where: { id: courseId },
      select: { id: true, title: true, teacherId: true, topic: { select: { slug: true } } },
    });
  }

  async findCoursePublishedExams(courseId: string) {
    return prisma.exam.findMany({
      where: { courseId, status: { in: ['OPEN', 'CLOSED'] } },
      orderBy: [{ module: { position: 'asc' } }, { title: 'asc' }],
      select: { id: true, title: true },
    });
  }

  async findCourseAverageExamScore(courseId: string): Promise<number | null> {
    const rows = await prisma.$queryRaw<{ avgScore: Prisma.Decimal | null }[]>`
      SELECT AVG(best_score) AS "avgScore"
      FROM (
        SELECT a.student_id, a.exam_id, MAX(a.score) AS best_score
        FROM attempts a
        INNER JOIN exams ex ON ex.id = a.exam_id
        WHERE ex.course_id = ${courseId}::uuid
        GROUP BY a.student_id, a.exam_id
      ) sub
    `;
    const val = rows[0]?.avgScore;
    return val !== null && val !== undefined ? Math.round(Number(val) * 100) / 100 : null;
  }

  async findAllEnrolledProgressForOverview(courseId: string): Promise<{
    enrolledCount: number;
    completedCount: number;
    averageProgress: number;
    notStarted: number;
    low: number;
    mid: number;
    full: number;
  }> {
    const rows = await prisma.$queryRaw<
      {
        completedAt: Date | null;
        progressPercent: number;
      }[]
    >`
      WITH lesson_total AS (
        SELECT COUNT(*)::int AS cnt
        FROM lessons l
        INNER JOIN modules m ON m.id = l.module_id
        WHERE m.course_id = ${courseId}::uuid AND l.is_published = true
      ),
      lesson_done AS (
        SELECT lp.user_id, COUNT(*)::int AS cnt
        FROM lesson_progress lp
        INNER JOIN lessons l ON l.id = lp.lesson_id
        INNER JOIN modules m ON m.id = l.module_id
        WHERE m.course_id = ${courseId}::uuid AND l.is_published = true
        GROUP BY lp.user_id
      )
      SELECT
        e.completed_at AS "completedAt",
        CASE
          WHEN lt.cnt = 0 THEN 0
          ELSE ROUND((COALESCE(ld.cnt, 0)::numeric / lt.cnt) * 100)::int
        END AS "progressPercent"
      FROM enrollments e
      CROSS JOIN lesson_total lt
      LEFT JOIN lesson_done ld ON ld.user_id = e.user_id
      WHERE e.course_id = ${courseId}::uuid
    `;

    const enrolledCount = rows.length;
    if (enrolledCount === 0) {
      return {
        enrolledCount: 0,
        completedCount: 0,
        averageProgress: 0,
        notStarted: 0,
        low: 0,
        mid: 0,
        full: 0,
      };
    }

    let completedCount = 0;
    let sumProgress = 0;
    let notStarted = 0;
    let low = 0;
    let mid = 0;
    let full = 0;

    for (const r of rows) {
      if (r.completedAt !== null) completedCount++;
      const p = Number(r.progressPercent);
      sumProgress += p;
      if (p === 0) notStarted++;
      else if (p < 50) low++;
      else if (p < 100) mid++;
      else full++;
    }

    return {
      enrolledCount,
      completedCount,
      averageProgress: Math.round(sumProgress / enrolledCount),
      notStarted,
      low,
      mid,
      full,
    };
  }

  async findCourseStudents(params: {
    courseId: string;
    q?: string | undefined;
    status?: LearningStatus | undefined;
    sort: 'enrolledAt' | 'fullName' | 'progress' | 'lastActivity';
    limit?: number | undefined;
    offset?: number | undefined;
  }): Promise<{ rows: RawCourseStudentRow[]; total: number }> {
    const inactiveSeconds = INACTIVE_DAYS * 86400;

    const searchPattern =
      params.q && params.q.trim().length > 0
        ? `%${params.q.trim().replace(/[\\%_]/g, '\\$&')}%`
        : null;

    const whereQ = searchPattern
      ? Prisma.sql`AND (u.full_name ILIKE ${searchPattern} ESCAPE '\\' OR COALESCE(u.student_code, '') ILIKE ${searchPattern} ESCAPE '\\')`
      : Prisma.empty;

    const whereStatus = params.status
      ? Prisma.sql`WHERE computed.status = ${params.status}`
      : Prisma.empty;

    const orderSql =
      params.sort === 'fullName'
        ? Prisma.sql`ORDER BY computed."fullName" ASC, computed."studentId" ASC`
        : params.sort === 'progress'
          ? Prisma.sql`ORDER BY computed."progressPercent" DESC, computed."studentId" ASC`
          : params.sort === 'lastActivity'
            ? Prisma.sql`ORDER BY computed."lastActivityAt" DESC NULLS LAST, computed."studentId" ASC`
            : Prisma.sql`ORDER BY computed."enrolledAt" DESC, computed."studentId" ASC`;

    const limitSql =
      params.limit !== undefined && params.offset !== undefined
        ? Prisma.sql`LIMIT ${params.limit} OFFSET ${params.offset}`
        : Prisma.empty;

    const baseCte = Prisma.sql`
      WITH lesson_total AS (
        SELECT COUNT(*)::int AS cnt
        FROM lessons l
        INNER JOIN modules m ON m.id = l.module_id
        WHERE m.course_id = ${params.courseId}::uuid AND l.is_published = true
      ),
      lesson_done AS (
        SELECT lp.user_id, COUNT(*)::int AS cnt, MAX(lp.completed_at) AS last_at
        FROM lesson_progress lp
        INNER JOIN lessons l ON l.id = lp.lesson_id
        INNER JOIN modules m ON m.id = l.module_id
        WHERE m.course_id = ${params.courseId}::uuid AND l.is_published = true
        GROUP BY lp.user_id
      ),
      exam_best AS (
        SELECT
          sub.student_id,
          AVG(sub.best_score) AS avg_score,
          MAX(sub.last_at) AS last_at
        FROM (
          SELECT a.student_id, a.exam_id, MAX(a.score) AS best_score, MAX(a.submitted_at) AS last_at
          FROM attempts a
          INNER JOIN exams ex ON ex.id = a.exam_id
          WHERE ex.course_id = ${params.courseId}::uuid
          GROUP BY a.student_id, a.exam_id
        ) sub
        GROUP BY sub.student_id
      ),
      ai_act AS (
        SELECT am.user_id, MAX(am.created_at) AS last_at
        FROM ai_messages am
        WHERE am.course_id = ${params.courseId}::uuid
        GROUP BY am.user_id
      ),
      joined AS (
        SELECT
          u.id AS "studentId",
          u.student_code AS "studentCode",
          u.full_name AS "fullName",
          e.enrolled_at AS "enrolledAt",
          COALESCE(ld.cnt, 0)::int AS "completedLessonCount",
          lt.cnt::int AS "totalLessonCount",
          CASE
            WHEN lt.cnt = 0 THEN 0
            ELSE ROUND((COALESCE(ld.cnt, 0)::numeric / lt.cnt) * 100)::int
          END AS "progressPercent",
          eb.avg_score AS "averageExamScore",
          CASE
            WHEN ld.last_at IS NULL AND eb.last_at IS NULL AND aa.last_at IS NULL THEN NULL
            ELSE GREATEST(
              COALESCE(ld.last_at, '-infinity'::timestamptz),
              COALESCE(eb.last_at, '-infinity'::timestamptz),
              COALESCE(aa.last_at, '-infinity'::timestamptz)
            )
          END AS last_act,
          e.completed_at
        FROM enrollments e
        INNER JOIN users u ON u.id = e.user_id
        CROSS JOIN lesson_total lt
        LEFT JOIN lesson_done ld ON ld.user_id = e.user_id
        LEFT JOIN exam_best eb ON eb.student_id = e.user_id
        LEFT JOIN ai_act aa ON aa.user_id = e.user_id
        WHERE e.course_id = ${params.courseId}::uuid
        ${whereQ}
      ),
      computed AS (
        SELECT
          j."studentId",
          j."studentCode",
          j."fullName",
          j."enrolledAt",
          j."completedLessonCount",
          j."totalLessonCount",
          j."progressPercent",
          j."averageExamScore",
          j.last_act AS "lastActivityAt",
          CASE
            WHEN j.completed_at IS NOT NULL THEN 'COMPLETED'
            WHEN j.last_act IS NULL THEN 'NOT_STARTED'
            WHEN EXTRACT(EPOCH FROM (NOW() - j.last_act)) > ${inactiveSeconds} THEN 'INACTIVE'
            ELSE 'IN_PROGRESS'
          END AS status
        FROM joined j
      )
    `;

    const [countResult, rows] = await Promise.all([
      prisma.$queryRaw<{ total: number }[]>`
        ${baseCte}
        SELECT COUNT(*)::int AS total FROM computed ${whereStatus}
      `,
      prisma.$queryRaw<
        {
          studentId: string;
          studentCode: string | null;
          fullName: string;
          enrolledAt: Date;
          completedLessonCount: number;
          totalLessonCount: number;
          progressPercent: number;
          averageExamScore: Prisma.Decimal | null;
          lastActivityAt: Date | null;
          status: string;
        }[]
      >`
        ${baseCte}
        SELECT * FROM computed ${whereStatus} ${orderSql} ${limitSql}
      `,
    ]);

    return {
      total: countResult[0]?.total ?? 0,
      rows: rows.map((r) => ({
        studentId: r.studentId,
        studentCode: r.studentCode,
        fullName: r.fullName,
        enrolledAt: r.enrolledAt,
        completedLessonCount: Number(r.completedLessonCount),
        totalLessonCount: Number(r.totalLessonCount),
        progressPercent: Number(r.progressPercent),
        averageExamScore:
          r.averageExamScore !== null && r.averageExamScore !== undefined
            ? Math.round(Number(r.averageExamScore) * 100) / 100
            : null,
        lastActivityAt: r.lastActivityAt,
        status: r.status as LearningStatus,
      })),
    };
  }

  async findStudentBestExamScoresForCourse(courseId: string) {
    const rows = await prisma.$queryRaw<
      {
        studentId: string;
        examId: string;
        bestScore: Prisma.Decimal;
      }[]
    >`
      SELECT
        a.student_id AS "studentId",
        a.exam_id AS "examId",
        MAX(a.score) AS "bestScore"
      FROM attempts a
      INNER JOIN exams ex ON ex.id = a.exam_id
      WHERE ex.course_id = ${courseId}::uuid
      GROUP BY a.student_id, a.exam_id
    `;
    return rows.map((r) => ({
      studentId: r.studentId,
      examId: r.examId,
      bestScore: Number(r.bestScore),
    }));
  }
}

export const courseStudentsRepository = new CourseStudentsRepository();
