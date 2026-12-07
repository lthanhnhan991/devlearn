/**
 * ============================================================================
 * MODULE: AI DOCUMENTS (Tài liệu cho Trợ lý AI) — repository
 * ============================================================================
 * Mọi chuyển trạng thái đều là CẬP NHẬT CÓ ĐIỀU KIỆN (một câu lệnh, nguyên tử)
 * để tránh ghi đè trạng thái đã kết thúc (READY / FAILED) khi có race.
 * Mốc `updatedAt` được đặt lại ở mỗi lần chuyển trạng thái.
 * ============================================================================
 */

import { prisma } from '../../lib/prisma';
import type { DocStatus, Prisma } from '@prisma/client';

const ACTIVE_STATUSES: DocStatus[] = ['PENDING', 'PROCESSING'];
const IDLE_STATUSES: DocStatus[] = ['READY', 'FAILED'];

export class AiDocumentsRepository {
  // ───────────── Đọc ─────────────
  async findStatusById(id: string) {
    return prisma.aiDocument.findUnique({
      where: { id },
      select: { id: true, status: true },
    });
  }

  async findStateById(id: string) {
    return prisma.aiDocument.findUnique({
      where: { id },
      select: { status: true, errorMessage: true },
    });
  }

  async findForIngest(id: string) {
    return prisma.aiDocument.findUnique({
      where: { id },
      select: { id: true, courseId: true, fileUrl: true, fileName: true },
    });
  }

  async findWithCourse(id: string) {
    return prisma.aiDocument.findUnique({
      where: { id },
      include: { course: { select: { id: true, title: true, teacherId: true } } },
    });
  }

  async findCourseOwner(courseId: string) {
    return prisma.course.findUnique({
      where: { id: courseId },
      select: { id: true, title: true, teacherId: true },
    });
  }

  async findManyAndCount(params: {
    teacherId?: string | undefined;
    courseId?: string | undefined;
    status?: DocStatus | undefined;
    skip: number;
    take: number;
  }) {
    const where: Prisma.AiDocumentWhereInput = {};
    if (params.courseId) where.courseId = params.courseId;
    if (params.status) where.status = params.status;
    if (params.teacherId) where.course = { teacherId: params.teacherId };

    const [total, items] = await prisma.$transaction([
      prisma.aiDocument.count({ where }),
      prisma.aiDocument.findMany({
        where,
        orderBy: { uploadedAt: 'desc' },
        skip: params.skip,
        take: params.take,
        include: { course: { select: { id: true, title: true, teacherId: true } } },
      }),
    ]);

    return { total, items };
  }

  async findCourseDocumentFiles(courseId: string) {
    return prisma.aiDocument.findMany({
      where: { courseId },
      select: { id: true, lessonId: true, fileUrl: true, filePublicId: true },
    });
  }

  // ───────────── Ghi ─────────────
  /** Tài liệu tải riêng ở A05 (không gắn bài học). */
  async createStandalone(data: {
    courseId: string;
    uploadedBy: string;
    fileName: string;
    fileUrl: string;
    filePublicId: string;
  }) {
    return prisma.aiDocument.create({
      data: {
        courseId: data.courseId,
        lessonId: null,
        uploadedBy: data.uploadedBy,
        fileName: data.fileName,
        fileUrl: data.fileUrl,
        filePublicId: data.filePublicId,
        status: 'PENDING',
      },
    });
  }

  /** READY|FAILED → PENDING (Nạp lại). Trả false nếu đang PENDING|PROCESSING (hoặc đã bị xóa). */
  async resetToPendingIfIdle(id: string): Promise<boolean> {
    const result = await prisma.aiDocument.updateMany({
      where: { id, status: { in: IDLE_STATUSES } },
      data: { status: 'PENDING', errorMessage: null, updatedAt: new Date() },
    });
    return result.count === 1;
  }

  /**
   * PENDING → PROCESSING, chỉ khi bản ghi vẫn đang PENDING.
   * Trả false nếu callback đã kịp chuyển sang READY/FAILED (hoặc bản ghi đã bị xóa) → không ghi đè.
   */
  async markProcessingIfPending(id: string): Promise<boolean> {
    const result = await prisma.aiDocument.updateMany({
      where: { id, status: 'PENDING' },
      data: { status: 'PROCESSING', errorMessage: null, updatedAt: new Date() },
    });
    return result.count === 1;
  }

  /**
   * PENDING|PROCESSING → READY|FAILED. Trả false nếu bản ghi không còn ở trạng thái đang xử lý
   * (đã kết thúc hoặc không tồn tại).
   */
  async transitionFromActive(
    id: string,
    status: Extract<DocStatus, 'READY' | 'FAILED'>,
    errorMessage: string | null,
  ): Promise<boolean> {
    const result = await prisma.aiDocument.updateMany({
      where: { id, status: { in: ACTIVE_STATUSES } },
      data: { status, errorMessage, updatedAt: new Date() },
    });
    return result.count === 1;
  }

  /** Đánh dấu FAILED/TIMEOUT mọi bản ghi còn đang xử lý mà `updatedAt` cũ hơn mốc `cutoff`. */
  async failStuckSince(cutoff: Date): Promise<number> {
    const result = await prisma.aiDocument.updateMany({
      where: { status: { in: ACTIVE_STATUSES }, updatedAt: { lt: cutoff } },
      data: { status: 'FAILED', errorMessage: 'TIMEOUT', updatedAt: new Date() },
    });
    return result.count;
  }

  async deleteById(id: string): Promise<void> {
    await prisma.aiDocument.deleteMany({ where: { id } });
  }
}

export const aiDocumentsRepository = new AiDocumentsRepository();
