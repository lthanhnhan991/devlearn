import { prisma } from '../../lib/prisma';
import type { Prisma, ExamStatus } from '@prisma/client';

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
        _count: { select: { questions: true, attempts: true } },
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
      include: {
        course: { select: { id: true, title: true, teacherId: true } },
        module: { select: { id: true, title: true } },
        questions: {
          orderBy: { position: 'asc' },
          include: { options: { orderBy: { position: 'asc' } } },
        },
        _count: { select: { attempts: true } },
      },
    });
  }

  async findExamByIdWithDetails(examId: string) {
    return prisma.exam.findUnique({
      where: { id: examId },
      include: {
        course: { select: { id: true, title: true, teacherId: true } },
        module: { select: { id: true, title: true } },
        questions: {
          orderBy: { position: 'asc' },
          include: { options: { orderBy: { position: 'asc' } } },
        },
        _count: { select: { attempts: true } },
      },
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
      include: {
        course: { select: { id: true, title: true, teacherId: true } },
        module: { select: { id: true, title: true } },
        questions: {
          orderBy: { position: 'asc' },
          include: { options: { orderBy: { position: 'asc' } } },
        },
        _count: { select: { attempts: true } },
      },
    });
  }

  async updateExamStatus(examId: string, status: ExamStatus) {
    return prisma.exam.update({
      where: { id: examId },
      data: { status },
      include: {
        course: { select: { id: true, title: true, teacherId: true } },
        module: { select: { id: true, title: true } },
        questions: {
          orderBy: { position: 'asc' },
          include: { options: { orderBy: { position: 'asc' } } },
        },
        _count: { select: { attempts: true } },
      },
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

  async findMaxQuestionPosition(examId: string): Promise<number | null> {
    const maxQ = await prisma.question.findFirst({
      where: { examId },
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

  async replaceQuestionWithOptions(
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

  async deleteQuestion(questionId: string): Promise<void> {
    await prisma.question.delete({ where: { id: questionId } });
  }

  async countQuestions(examId: string): Promise<number> {
    return prisma.question.count({ where: { examId } });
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
}

export const adminExamsRepository = new AdminExamsRepository();
