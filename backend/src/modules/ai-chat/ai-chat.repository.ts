import { prisma } from '../../lib/prisma';
import type { Prisma } from '@prisma/client';

export class AiChatRepository {
  /** Các khóa đã ghi danh kèm cờ có tài liệu READY (cho ô chọn khóa ở C07). */
  async findEnrolledCourses(userId: string) {
    return prisma.enrollment.findMany({
      where: { userId },
      orderBy: { course: { title: 'asc' } },
      select: {
        course: {
          select: {
            id: true,
            title: true,
            aiDocuments: { where: { status: 'READY' }, select: { id: true }, take: 1 },
          },
        },
      },
    });
  }

  async isEnrolled(userId: string, courseId: string): Promise<boolean> {
    const enrollment = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId, courseId } },
      select: { userId: true },
    });
    return enrollment !== null;
  }

  async hasReadyDocument(courseId: string): Promise<boolean> {
    const doc = await prisma.aiDocument.findFirst({
      where: { courseId, status: 'READY' },
      select: { id: true },
    });
    return doc !== null;
  }

  /** `limit` lượt gần nhất, mới → cũ (service đảo lại thành cũ → mới). */
  async findRecentMessages(userId: string, courseId: string, limit: number) {
    return prisma.aiMessage.findMany({
      where: { userId, courseId },
      orderBy: { createdAt: 'desc' },
      take: limit,
    });
  }

  async createMessage(data: {
    userId: string;
    courseId: string;
    question: string;
    answer: string;
    sources: object[];
  }) {
    return prisma.aiMessage.create({
      data: { ...data, sources: data.sources as unknown as Prisma.InputJsonValue },
    });
  }
}

export const aiChatRepository = new AiChatRepository();
