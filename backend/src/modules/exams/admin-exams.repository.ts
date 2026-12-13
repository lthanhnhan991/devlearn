import { prisma } from '../../lib/prisma';
import type { Prisma, ExamStatus } from '@prisma/client';

const examDetailsInclude = {
  course: { select: { id: true, title: true, teacherId: true } },
  module: { select: { id: true, title: true } },
  questions: {
    where: { retiredAt: null },
    orderBy: { position: 'asc' as const },
    include: { options: { orderBy: { position: 'asc' as const } } },
  },
  attempts: {
    orderBy: { submittedAt: 'desc' as const },
    take: 1,
    select: { submittedAt: true },
  },
  _count: { select: { attempts: true } },
} satisfies Prisma.ExamInclude;

export class AdminExamsRepository {
  async findCourseOwner(courseId: string) {
    return prisma.course.findUnique({
      where: { id: courseId },
      select: { id: true, title: true, teacherId: true },
    });
  }

  async findCourseExams(courseId: string) {
    return prisma.exam.findMany({
      where: { courseId },
      include: {
        module: { select: { id: true, title: true, position: true } },
        _count: {
          select: {
            questions: { where: { retiredAt: null } },
            attempts: true,
          },
        },
      },
    });
  }

  async findModuleInCourse(moduleId: string, courseId: string) {
    return prisma.module.findFirst({
      where: { id: moduleId, courseId },
      select: { id: true, title: true },
    });
  }

  async findDuplicateExam(courseId: string, moduleId: string | null) {
    return prisma.exam.findFirst({
      where: { courseId, moduleId },
      select: { id: true },
    });
  }

  async createExam(data: {
    courseId: string;
    moduleId: string | null;
    title: string;
    durationMinutes: number;
    passScore: number;
  }) {
    return prisma.exam.create({
      data: {
        courseId: data.courseId,
        moduleId: data.moduleId,
        title: data.title,
        durationMinutes: data.durationMinutes,
        passScore: data.passScore,
        status: 'DRAFT',
      },
      include: examDetailsInclude,
    });
  }

  async findExamByIdWithDetails(examId: string) {
    return prisma.exam.findUnique({
      where: { id: examId },
      include: examDetailsInclude,
    });
  }

  async updateExam(
    examId: string,
    data: {
      title?: string | undefined;
      durationMinutes?: number | undefined;
      passScore?: number | undefined;
    },
  ) {
    const updateData: Prisma.ExamUpdateInput = {};
    if (data.title !== undefined) updateData.title = data.title;
    if (data.durationMinutes !== undefined) updateData.durationMinutes = data.durationMinutes;
    if (data.passScore !== undefined) updateData.passScore = data.passScore;

    return prisma.exam.update({
      where: { id: examId },
      data: updateData,
      include: examDetailsInclude,
    });
  }

  async updateExamStatus(examId: string, status: ExamStatus) {
    return prisma.exam.update({
      where: { id: examId },
      data: { status },
      include: examDetailsInclude,
    });
  }

  async deleteExam(examId: string): Promise<void> {
    await prisma.exam.delete({ where: { id: examId } });
  }

  async findQuestionWithExam(questionId: string) {
    return prisma.question.findUnique({
      where: { id: questionId },
      include: {
        exam: {
          include: {
            course: { select: { id: true, teacherId: true } },
          },
        },
      },
    });
  }

  async isQuestionExposed(examId: string, questionCreatedAt: Date): Promise<boolean> {
    const hit = await prisma.attempt.findFirst({
      where: {
        examId,
        submittedAt: { gte: questionCreatedAt },
      },
      select: { id: true },
    });
    return hit !== null;
  }

  async findMaxQuestionPosition(examId: string): Promise<number | null> {
    const maxQ = await prisma.question.findFirst({
      where: { examId, retiredAt: null },
      orderBy: { position: 'desc' },
      select: { position: true },
    });
    return maxQ ? maxQ.position : null;
  }

  async createQuestionWithOptions(data: {
    examId: string;
    position: number;
    content: string;
    options: { content: string; isCorrect: boolean }[];
  }) {
    return prisma.question.create({
      data: {
        examId: data.examId,
        position: data.position,
        content: data.content,
        options: {
          create: data.options.map((o, idx) => ({
            content: o.content,
            isCorrect: o.isCorrect,
            position: idx,
          })),
        },
      },
      include: {
        options: { orderBy: { position: 'asc' } },
      },
    });
  }

  async replaceQuestionInPlace(
    questionId: string,
    data: {
      content: string;
      options: { content: string; isCorrect: boolean }[];
    },
  ) {
    return prisma.$transaction(async (tx) => {
      await tx.option.deleteMany({ where: { questionId } });
      return tx.question.update({
        where: { id: questionId },
        data: {
          content: data.content,
          options: {
            create: data.options.map((o, idx) => ({
              content: o.content,
              isCorrect: o.isCorrect,
              position: idx,
            })),
          },
        },
        include: {
          options: { orderBy: { position: 'asc' } },
        },
      });
    });
  }

  async versionQuestion(
    questionId: string,
    data: {
      examId: string;
      position: number;
      content: string;
      options: { content: string; isCorrect: boolean }[];
    },
  ) {
    const now = new Date();
    return prisma.$transaction(async (tx) => {
      await tx.question.update({
        where: { id: questionId },
        data: { retiredAt: now },
      });

      return tx.question.create({
        data: {
          examId: data.examId,
          position: data.position,
          content: data.content,
          createdAt: now,
          options: {
            create: data.options.map((o, idx) => ({
              content: o.content,
              isCorrect: o.isCorrect,
              position: idx,
            })),
          },
        },
        include: {
          options: { orderBy: { position: 'asc' } },
        },
      });
    });
  }

  async retireQuestion(questionId: string): Promise<void> {
    await prisma.question.update({
      where: { id: questionId },
      data: { retiredAt: new Date() },
    });
  }

  async deleteQuestion(questionId: string): Promise<void> {
    await prisma.question.delete({ where: { id: questionId } });
  }

  async countQuestions(examId: string): Promise<number> {
    return prisma.question.count({ where: { examId, retiredAt: null } });
  }

  async reorderQuestions(orderedIds: string[]): Promise<void> {
    await prisma.$transaction(async (tx) => {
      for (let i = 0; i < orderedIds.length; i++) {
        const id = orderedIds[i];
        if (id) {
          await tx.question.update({
            where: { id },
            data: { position: i },
          });
        }
      }
    });
  }

  async importQuestions(
    examId: string,
    params: {
      retireIds: string[];
      deleteIds: string[];
      startPosition: number;
      questions: { content: string; options: { content: string; isCorrect: boolean }[] }[];
    },
  ) {
    const now = new Date();
    return prisma.$transaction(async (tx) => {
      if (params.retireIds.length > 0) {
        await tx.question.updateMany({
          where: { id: { in: params.retireIds } },
          data: { retiredAt: now },
        });
      }
      if (params.deleteIds.length > 0) {
        await tx.question.deleteMany({
          where: { id: { in: params.deleteIds } },
        });
      }

      const created = [];
      for (let i = 0; i < params.questions.length; i++) {
        const q = params.questions[i]!;
        const inserted = await tx.question.create({
          data: {
            examId,
            position: params.startPosition + i,
            content: q.content,
            createdAt: now,
            options: {
              create: q.options.map((o, idx) => ({
                content: o.content,
                isCorrect: o.isCorrect,
                position: idx,
              })),
            },
          },
          include: {
            options: { orderBy: { position: 'asc' } },
          },
        });
        created.push(inserted);
      }

      return created;
    });
  }
}

export const adminExamsRepository = new AdminExamsRepository();
