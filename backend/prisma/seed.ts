import { PrismaClient, Role, UserStatus, CourseStatus, ContentType, ExamStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { SEED_IDS } from '../src/types/seed-ids';

const prisma = new PrismaClient();

const PASSWORD = 'Passw0rd!';

async function main() {
  const hash = await bcrypt.hash(PASSWORD, 12);

  // 1. Users
  const admin = await prisma.user.upsert({
    where: { email: 'admin@edu.vn' },
    update: {},
    create: {
      id: SEED_IDS.admin,
      email: 'admin@edu.vn',
      fullName: 'Quản trị viên',
      passwordHash: hash,
      role: Role.ADMIN,
      status: UserStatus.ACTIVE,
    },
  });

  const teacher = await prisma.user.upsert({
    where: { email: 'teacher@edu.vn' },
    update: {},
    create: {
      id: SEED_IDS.teacher,
      email: 'teacher@edu.vn',
      fullName: 'Trần Minh Giảng',
      passwordHash: hash,
      role: Role.TEACHER,
      status: UserStatus.ACTIVE,
    },
  });

  const teacher2 = await prisma.user.upsert({
    where: { email: 'teacher2@edu.vn' },
    update: {},
    create: {
      id: SEED_IDS.teacher2,
      email: 'teacher2@edu.vn',
      fullName: 'Phạm Thu Hà',
      passwordHash: hash,
      role: Role.TEACHER,
      status: UserStatus.ACTIVE,
    },
  });

  const studentNa = await prisma.user.upsert({
    where: { email: 'na@stu.edu.vn' },
    update: {},
    create: {
      id: SEED_IDS.student,
      email: 'na@stu.edu.vn',
      fullName: 'Lê Thanh Nhàn',
      studentCode: 'DH52301350',
      passwordHash: hash,
      role: Role.STUDENT,
      status: UserStatus.ACTIVE,
    },
  });

  await prisma.user.upsert({
    where: { email: 'locked@stu.edu.vn' },
    update: {},
    create: {
      id: SEED_IDS.lockedStudent,
      email: 'locked@stu.edu.vn',
      fullName: 'Sinh viên bị khóa',
      studentCode: 'DH52300000',
      passwordHash: hash,
      role: Role.STUDENT,
      status: UserStatus.LOCKED,
    },
  });

  // Nhân sự mẫu cho A06 (P09): GV chưa phụ trách khóa nào + GV bị khóa
  await prisma.user.upsert({
    where: { email: 'teacher3@edu.vn' },
    update: {},
    create: {
      id: SEED_IDS.teacher3,
      email: 'teacher3@edu.vn',
      fullName: 'Ngô Bảo Trân',
      passwordHash: hash,
      role: Role.TEACHER,
      status: UserStatus.ACTIVE,
    },
  });

  await prisma.user.upsert({
    where: { email: 'teacher.locked@edu.vn' },
    update: {},
    create: {
      id: SEED_IDS.lockedTeacher,
      email: 'teacher.locked@edu.vn',
      fullName: 'Giảng viên bị khóa',
      passwordHash: hash,
      role: Role.TEACHER,
      status: UserStatus.LOCKED,
    },
  });

  const sampleStudents = [];
  for (let i = 2; i <= 12; i++) {
    const num = i.toString().padStart(2, '0');
    const sv = await prisma.user.upsert({
      where: { email: `sv${num}@stu.edu.vn` },
      update: {},
      create: {
        email: `sv${num}@stu.edu.vn`,
        fullName: `Sinh viên ${num}`,
        studentCode: `DH523013${num}`,
        passwordHash: hash,
        role: Role.STUDENT,
        status: UserStatus.ACTIVE,
      },
    });
    sampleStudents.push(sv);
  }

  // last_login_at đa dạng (P09): chỉ điền khi còn null để không ghi đè lần đăng nhập thật
  // (teacher3 để null = chưa từng đăng nhập)
  const loginDayMs = 24 * 60 * 60 * 1000;
  const loginSamples: Array<[string, number]> = [
    ['admin@edu.vn', 0],
    ['teacher@edu.vn', 1],
    ['teacher2@edu.vn', 3],
    ['teacher.locked@edu.vn', 30],
    ['na@stu.edu.vn', 0],
    ['locked@stu.edu.vn', 45],
    ['sv02@stu.edu.vn', 2],
    ['sv03@stu.edu.vn', 5],
    ['sv04@stu.edu.vn', 20],
  ];
  for (const [email, daysAgo] of loginSamples) {
    await prisma.user.updateMany({
      where: { email, lastLoginAt: null },
      data: { lastLoginAt: new Date(Date.now() - daysAgo * loginDayMs) },
    });
  }

  // 1.5 Topics (P02b — ADR-018)
  const topicsData = [
    {
      id: SEED_IDS.topicProgramming,
      name: 'Lập trình',
      slug: 'lap-trinh',
      description: 'Ngôn ngữ và tư duy lập trình căn bản đến nâng cao',
      color: '#1D5E8C',
      icon: 'code',
      isActive: true,
      displayOrder: 0,
    },
    {
      id: SEED_IDS.topicDatabase,
      name: 'Cơ sở dữ liệu',
      slug: 'co-so-du-lieu',
      description: 'Thiết kế, truy vấn và tối ưu hóa hệ thống dữ liệu',
      color: '#37474F',
      icon: 'database',
      isActive: true,
      displayOrder: 1,
    },
    {
      id: SEED_IDS.topicWeb,
      name: 'Web',
      slug: 'web',
      description: 'Phát triển ứng dụng web hiện đại',
      color: '#00796B',
      icon: 'globe',
      isActive: true,
      displayOrder: 2,
    },
    {
      id: SEED_IDS.topicSoftwareEngineering,
      name: 'Công nghệ phần mềm',
      slug: 'cong-nghe-phan-mem',
      description: 'Quy trình, kiến trúc và kiểm thử phần mềm',
      color: '#2E7D32',
      icon: 'bug',
      isActive: true,
      displayOrder: 3,
    },
    {
      id: SEED_IDS.topicAi,
      name: 'Trí tuệ nhân tạo',
      slug: 'tri-tue-nhan-tao',
      description: 'Mô hình học máy và trợ lý thông minh',
      color: '#6A1B9A',
      icon: 'cpu',
      isActive: false, // inactive sample topic
      displayOrder: 4,
    },
  ];

  for (const t of topicsData) {
    await prisma.topic.upsert({
      where: { id: t.id },
      update: {
        name: t.name,
        description: t.description,
        color: t.color,
        icon: t.icon,
        isActive: t.isActive,
        displayOrder: t.displayOrder,
      },
      create: t,
    });
  }

  // 2. Courses
  const coursesData = [
    {
      id: SEED_IDS.coursePython,
      title: 'Nhập môn Python',
      description: 'Khóa học cung cấp kiến thức nền tảng về ngôn ngữ lập trình Python, cú pháp cơ bản, xử lý chuỗi, mảng và lập trình hàm. Phù hợp cho người mới bắt đầu.',
      topicId: SEED_IDS.topicProgramming,
      level: 'BEGINNER',
      status: CourseStatus.PUBLISHED,
      teacherId: teacher.id,
    },
    {
      id: SEED_IDS.courseJava,
      title: 'Java hướng đối tượng',
      description: 'Làm chủ tư duy lập trình hướng đối tượng (OOP) với Java. Bao gồm tính đóng gói, kế thừa, đa hình, trừu tượng và các design pattern căn bản.',
      topicId: SEED_IDS.topicProgramming,
      level: 'INTERMEDIATE',
      status: CourseStatus.PUBLISHED,
      teacherId: teacher2.id,
    },
    {
      id: SEED_IDS.courseSql,
      title: 'SQL cơ bản',
      description: 'Học cách thiết kế cơ sở dữ liệu quan hệ, viết câu truy vấn SQL từ cơ bản đến nâng cao (SELECT, JOIN, GROUP BY, subquery).',
      topicId: SEED_IDS.topicDatabase,
      level: 'BEGINNER',
      status: CourseStatus.PUBLISHED,
      teacherId: teacher.id,
    },
    {
      id: SEED_IDS.courseNextjs,
      title: 'Next.js thực chiến',
      description: 'Xây dựng ứng dụng web hiện đại với Next.js App Router, React Server Components, Server Actions và tích hợp cơ sở dữ liệu.',
      topicId: SEED_IDS.topicWeb,
      level: 'INTERMEDIATE',
      status: CourseStatus.PUBLISHED,
      teacherId: teacher.id,
    },
    {
      id: SEED_IDS.coursePostgres,
      title: 'PostgreSQL nâng cao',
      description: 'Tối ưu hóa chỉ mục Indexing, phân vùng Partitioning, Full-Text Search và tối ưu hóa hiệu năng câu truy vấn trong hệ thống lớn.',
      topicId: SEED_IDS.topicDatabase,
      level: 'INTERMEDIATE',
      status: CourseStatus.PUBLISHED,
      teacherId: teacher2.id,
    },
    {
      id: SEED_IDS.courseTesting,
      title: 'Kiểm thử phần mềm',
      description: 'Phương pháp kiểm thử hộp đen, hộp trắng, viết unit test, integration test và kiểm thử tự động với Vitest / Playwright.',
      topicId: SEED_IDS.topicSoftwareEngineering,
      level: 'BEGINNER',
      status: CourseStatus.PUBLISHED,
      teacherId: teacher2.id,
    },
    {
      id: SEED_IDS.courseGit,
      title: 'Git và GitHub cơ bản',
      description: 'Quản lý phiên bản mã nguồn, quy trình làm việc theo nhánh Git flow, giải quyết xung đột conflict và cộng tác nhóm.',
      topicId: SEED_IDS.topicProgramming,
      level: 'BEGINNER',
      status: CourseStatus.DRAFT,
      teacherId: teacher.id,
    },
  ];

  for (const c of coursesData) {
    const course = await prisma.course.upsert({
      where: { id: c.id },
      update: {
        title: c.title,
        description: c.description,
        topicId: c.topicId,
        level: c.level,
        status: c.status,
      },
      create: c,
    });

    // Modules and Lessons
    const existingModules = await prisma.module.count({ where: { courseId: course.id } });
    if (existingModules === 0) {
      for (let mIdx = 0; mIdx < 3; mIdx++) {
        const moduleTitle = mIdx === 0 ? 'Làm quen & Cài đặt môi trường' : mIdx === 1 ? 'Kiến thức cốt lõi' : 'Thực hành nâng cao';
        const mod = await prisma.module.create({
          data: {
            courseId: course.id,
            title: `Module ${mIdx + 1}: ${moduleTitle}`,
            position: mIdx,
          },
        });

        // 4 lessons per module
        for (let lIdx = 0; lIdx < 4; lIdx++) {
          const isPublished = !(mIdx === 2 && lIdx === 3); // bài cuối module 3 là draft
          const contentType = lIdx % 2 === 0 ? ContentType.VIDEO : ContentType.PDF;
          await prisma.lesson.create({
            data: {
              moduleId: mod.id,
              title: `Bài ${lIdx + 1}: Nội dung bài học ${mIdx + 1}.${lIdx + 1}`,
              contentType,
              durationSeconds: (lIdx + 5) * 60, // 5 to 8 minutes
              position: lIdx,
              isPublished,
            },
          });
        }

        // Module 1 & Module 2 exams for Python
        if (c.id === SEED_IDS.coursePython && (mIdx === 0 || mIdx === 1)) {
          const examTitle =
            mIdx === 0 ? 'Kiểm tra Module 1' : 'Kiểm tra Module 2';
          const exam = await prisma.exam.create({
            data: {
              courseId: course.id,
              moduleId: mod.id,
              title: examTitle,
              durationMinutes: 15,
              passScore: 5,
              status: ExamStatus.OPEN,
            },
          });

          for (let qIdx = 0; qIdx < 10; qIdx++) {
            const question = await prisma.question.create({
              data: {
                examId: exam.id,
                content:
                  mIdx === 0
                    ? `Câu hỏi ${qIdx + 1}: Trong Python, kiểu dữ liệu nào dùng để lưu trữ danh sách có thể thay đổi?`
                    : `Câu hỏi ${qIdx + 1}: Trong Python, từ khóa nào dùng để định nghĩa một hàm?`,
                position: qIdx,
              },
            });

            const optionsData =
              mIdx === 0 && qIdx === 8
                ? [
                    { questionId: question.id, content: 'Đúng (list có thể thay đổi sau khi tạo)', isCorrect: true, position: 0 },
                    { questionId: question.id, content: 'Sai (list là kiểu bất biến)', isCorrect: false, position: 1 },
                  ]
                : mIdx === 0 && qIdx === 9
                  ? [
                      { questionId: question.id, content: 'list', isCorrect: true, position: 0 },
                      { questionId: question.id, content: 'tuple', isCorrect: false, position: 1 },
                      { questionId: question.id, content: 'str', isCorrect: false, position: 2 },
                      { questionId: question.id, content: 'frozenset', isCorrect: false, position: 3 },
                      { questionId: question.id, content: 'bytes', isCorrect: false, position: 4 },
                      { questionId: question.id, content: 'range', isCorrect: false, position: 5 },
                    ]
                  : mIdx === 0
                    ? [
                        { questionId: question.id, content: 'list', isCorrect: true, position: 0 },
                        { questionId: question.id, content: 'tuple', isCorrect: false, position: 1 },
                        { questionId: question.id, content: 'string', isCorrect: false, position: 2 },
                        { questionId: question.id, content: 'frozenset', isCorrect: false, position: 3 },
                      ]
                    : [
                        { questionId: question.id, content: 'def', isCorrect: true, position: 0 },
                        { questionId: question.id, content: 'function', isCorrect: false, position: 1 },
                        { questionId: question.id, content: 'func', isCorrect: false, position: 2 },
                        { questionId: question.id, content: 'lambda', isCorrect: false, position: 3 },
                      ];

            await prisma.option.createMany({ data: optionsData });
          }
        }
      }

      // Final exam for SQL course
      if (c.id === SEED_IDS.courseSql) {
        const finalExam = await prisma.exam.create({
          data: {
            courseId: course.id,
            moduleId: null,
            title: 'Kiểm tra cuối khóa',
            durationMinutes: 20,
            passScore: 5,
            status: ExamStatus.OPEN,
          },
        });

        for (let qIdx = 0; qIdx < 10; qIdx++) {
          const question = await prisma.question.create({
            data: {
              examId: finalExam.id,
              content: `Câu hỏi ${qIdx + 1}: Trong SQL, câu lệnh nào dùng để truy vấn dữ liệu từ bảng?`,
              position: qIdx,
            },
          });

          await prisma.option.createMany({
            data: [
              { questionId: question.id, content: 'SELECT', isCorrect: true, position: 0 },
              { questionId: question.id, content: 'INSERT', isCorrect: false, position: 1 },
              { questionId: question.id, content: 'UPDATE', isCorrect: false, position: 2 },
              { questionId: question.id, content: 'DELETE', isCorrect: false, position: 3 },
            ],
          });
        }
      }
    }
  }

  // 3. Enrollments for student Na
  const naEnrollments = [SEED_IDS.coursePython, SEED_IDS.courseSql, SEED_IDS.courseNextjs];
  for (const cId of naEnrollments) {
    await prisma.enrollment.upsert({
      where: {
        userId_courseId: {
          userId: studentNa.id,
          courseId: cId,
        },
      },
      update: {},
      create: {
        userId: studentNa.id,
        courseId: cId,
        enrolledAt: new Date(),
      },
    });
  }

  // 3.1 Sample LessonProgress for student Na (Phase 03: Python ~35%, SQL ~70%, Next.js 0%)
  const pythonLessons = await prisma.lesson.findMany({
    where: { isPublished: true, module: { courseId: SEED_IDS.coursePython } },
    orderBy: [{ module: { position: 'asc' } }, { position: 'asc' }],
  });
  for (const l of pythonLessons.slice(0, 4)) {
    await prisma.lessonProgress.upsert({
      where: {
        userId_lessonId: {
          userId: studentNa.id,
          lessonId: l.id,
        },
      },
      update: {},
      create: {
        userId: studentNa.id,
        lessonId: l.id,
        completedAt: new Date(),
      },
    });
  }

  const sqlLessons = await prisma.lesson.findMany({
    where: { isPublished: true, module: { courseId: SEED_IDS.courseSql } },
    orderBy: [{ module: { position: 'asc' } }, { position: 'asc' }],
  });
  for (const l of sqlLessons.slice(0, 8)) {
    await prisma.lessonProgress.upsert({
      where: {
        userId_lessonId: {
          userId: studentNa.id,
          lessonId: l.id,
        },
      },
      update: {},
      create: {
        userId: studentNa.id,
        lessonId: l.id,
        completedAt: new Date(),
      },
    });
  }

  // Sample enrollments from other students
  for (const sv of sampleStudents.slice(0, 8)) {
    await prisma.enrollment.upsert({
      where: {
        userId_courseId: {
          userId: sv.id,
          courseId: SEED_IDS.coursePython,
        },
      },
      update: {},
      create: {
        userId: sv.id,
        courseId: SEED_IDS.coursePython,
        enrolledAt: new Date(),
      },
    });
  }

  for (const sv of sampleStudents.slice(2, 6)) {
    await prisma.enrollment.upsert({
      where: {
        userId_courseId: {
          userId: sv.id,
          courseId: SEED_IDS.courseSql,
        },
      },
      update: {},
      create: {
        userId: sv.id,
        courseId: SEED_IDS.courseSql,
        enrolledAt: new Date(),
      },
    });
  }

  // 4. Sample Exam Attempts (Phase 05 + Phase 06 stats)
  const seedAttemptWithAnswers = async (
    studentId: string,
    examId: string,
    attemptNo: number,
    correctCount: number,
    submittedAt: Date,
    leaveBlankCount = 0,
  ) => {
    const existing = await prisma.attempt.findUnique({
      where: {
        examId_studentId_attemptNo: {
          examId,
          studentId,
          attemptNo,
        },
      },
    });
    if (existing) return;

    const questions = await prisma.question.findMany({
      where: { examId },
      orderBy: { position: 'asc' },
      include: { options: { orderBy: { position: 'asc' } } },
    });

    if (questions.length === 0) return;

    const totalQuestions = questions.length;
    const score = Math.round((correctCount / totalQuestions) * 10 * 100) / 100;

    const attempt = await prisma.attempt.create({
      data: {
        examId,
        studentId,
        attemptNo,
        correctCount,
        totalQuestions,
        score,
        submittedAt,
      },
    });

    const answersData: { attemptId: string; questionId: string; optionId: string }[] = [];
    const answeredLimit = Math.max(correctCount, questions.length - leaveBlankCount);
    for (let idx = 0; idx < answeredLimit; idx++) {
      const q = questions[idx]!;
      const shouldBeCorrect = idx < correctCount;
      const chosenOption = shouldBeCorrect
        ? q.options.find((o) => o.isCorrect) ?? q.options[0]
        : q.options.find((o) => !o.isCorrect) ?? q.options[0];
      if (chosenOption) {
        answersData.push({
          attemptId: attempt.id,
          questionId: q.id,
          optionId: chosenOption.id,
        });
      }
    }

    if (answersData.length > 0) {
      await prisma.answer.createMany({ data: answersData });
    }
  };

  const pythonExams = await prisma.exam.findMany({
    where: { courseId: SEED_IDS.coursePython },
    include: { module: { select: { position: true } } },
  });
  const pyMod1Exam = pythonExams.find((e) => e.module?.position === 0);
  const pyMod2Exam = pythonExams.find((e) => e.module?.position === 1);
  const sqlFinalExam = await prisma.exam.findFirst({
    where: { courseId: SEED_IDS.courseSql, moduleId: null },
  });

  if (pyMod1Exam) {
    await seedAttemptWithAnswers(studentNa.id, pyMod1Exam.id, 1, 6, new Date('2026-11-10T02:00:00.000Z'));
    await seedAttemptWithAnswers(studentNa.id, pyMod1Exam.id, 2, 8, new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), 1);

    // Sample attempts from other enrolled students (giữ sampleStudents[7] không có hoạt động để có trạng thái NOT_STARTED;
    // sampleStudents[2] có hoạt động cuối 20 ngày trước để có trạng thái INACTIVE;
    // sampleStudents[0] hoàn thành toàn bộ bài học Python để có trạng thái COMPLETED)
    const nowMs = Date.now();
    const dayMs = 24 * 60 * 60 * 1000;
    const sampleScores = [9, 7, 4, 8, 5, 3, 10];
    for (let i = 0; i < Math.min(sampleStudents.length, sampleScores.length); i++) {
      const sv = sampleStudents[i]!;
      const correct = sampleScores[i]!;
      const blank = correct < 9 ? 1 : 0;
      const submittedAt =
        i === 2
          ? new Date(nowMs - 20 * dayMs) // INACTIVE (> 14 ngày)
          : new Date(nowMs - (i + 1) * dayMs);
      await seedAttemptWithAnswers(sv.id, pyMod1Exam.id, 1, correct, submittedAt, blank);
    }

    // Đánh dấu sampleStudents[0] hoàn thành khóa Python (COMPLETED)
    if (sampleStudents[0] && pythonLessons.length > 0) {
      for (const l of pythonLessons) {
        await prisma.lessonProgress.upsert({
          where: {
            userId_lessonId: {
              userId: sampleStudents[0].id,
              lessonId: l.id,
            },
          },
          update: {},
          create: {
            userId: sampleStudents[0].id,
            lessonId: l.id,
            completedAt: new Date(nowMs - 1 * dayMs),
          },
        });
      }
      await prisma.enrollment.update({
        where: {
          userId_courseId: {
            userId: sampleStudents[0].id,
            courseId: SEED_IDS.coursePython,
          },
        },
        data: { completedAt: new Date(nowMs - 1 * dayMs) },
      });
    }
  }
  if (pyMod2Exam) {
    await seedAttemptWithAnswers(studentNa.id, pyMod2Exam.id, 1, 4, new Date('2026-11-16T09:15:00.000Z'), 2);
  }
  if (sqlFinalExam) {
    await seedAttemptWithAnswers(studentNa.id, sqlFinalExam.id, 1, 7, new Date('2026-11-18T14:20:00.000Z'));
  }

  console.log('Seed completed successfully for Phase 06!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
