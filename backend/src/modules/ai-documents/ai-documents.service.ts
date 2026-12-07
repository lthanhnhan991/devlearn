/**
 * ============================================================================
 * MODULE: AI DOCUMENTS (Tài liệu cho Trợ lý AI — màn A05, UC11)
 * ============================================================================
 * Danh sách API (mount ở /api/v1/admin/ai-documents; TEACHER chỉ thao tác trên khóa của mình, ADMIN tất cả):
 * - GET    /api/v1/admin/ai-documents                       : Danh sách tài liệu (lọc courseId, status; phân trang)
 * - POST   /api/v1/admin/ai-documents                       : Tải PDF (multipart: courseId + file) → nạp vào RAG
 * - POST   /api/v1/admin/ai-documents/:documentId/reingest  : Nạp lại (chặn khi đang xử lý: DOCUMENT_BUSY)
 * - DELETE /api/v1/admin/ai-documents/:documentId           : Xóa (RAG → Cloudinary nếu không gắn bài học → DB)
 *
 * Service này đồng thời đóng vai trò IngestDispatcher / VectorCleaner cho luồng PDF bài học
 * (modules/content) và xóa khóa học (modules/courses).
 * ============================================================================
 */

import fs from 'fs';
import { env } from '../../config/env';
import { AppError, ERROR_CODES } from '../../types/errors';
import type { DocStatus, Role } from '../../types/constants';
import type {
  AiDocumentDto,
  AiDocumentErrorCode,
  AiDocumentListMeta,
  CreateAiDocumentReq,
  ListAiDocumentsQuery,
} from '../../types/dto/admin-ai-docs';
import { ragClient } from '../../lib/rag-client';
import { isUuid } from '../../lib/uuid';
import {
  destroyFromCloudinary,
  resolveCloudinaryResourceType,
  uploadToCloudinary,
} from '../../lib/cloudinary';
import {
  AiDocumentsRepository,
  aiDocumentsRepository as defaultRepo,
} from './ai-documents.repository';

export interface AiDocumentState {
  status: DocStatus;
  errorMessage: string | null;
}

/** Cổng nạp tài liệu vào RAG (thay bản no-op của P04). */
export interface IngestDispatcher {
  /** Gọi RAG /ingest cho tài liệu đang PENDING; trả trạng thái mới nhất. Không ném lỗi khi RAG không gọi được. */
  dispatchIngest(documentId: string): Promise<AiDocumentState | null>;
}

/** Cổng dọn vector khỏi RAG (RAG trước, DB sau — lỗi RAG thì ném 502/504 và giữ nguyên dữ liệu). */
export interface VectorCleaner {
  deleteDocumentVectors(documentId: string): Promise<void>;
  /** Xóa vector của cả khóa và tệp tài liệu tải riêng (không gắn bài học) trên Cloudinary. */
  purgeCourse(courseId: string): Promise<void>;
}

interface DocWithCourse {
  id: string;
  courseId: string;
  lessonId: string | null;
  fileName: string;
  fileUrl: string;
  status: DocStatus;
  errorMessage: string | null;
  uploadedAt: Date;
  course: { id: string; title: string };
}

function toDto(doc: DocWithCourse): AiDocumentDto {
  return {
    id: doc.id,
    courseId: doc.courseId,
    courseTitle: doc.course.title,
    lessonId: doc.lessonId,
    fileName: doc.fileName,
    fileUrl: doc.fileUrl,
    status: doc.status,
    errorMessage: doc.errorMessage as AiDocumentErrorCode | null,
    uploadedAt: doc.uploadedAt.toISOString(),
  };
}

export class AiDocumentsService implements IngestDispatcher, VectorCleaner {
  constructor(private readonly repo: AiDocumentsRepository = defaultRepo) {}

  // ───────────── Phân quyền (theo guard của admin-courses) ─────────────
  private async assertCourseAccess(userId: string, userRole: Role, courseId: string) {
    const course = isUuid(courseId) ? await this.repo.findCourseOwner(courseId) : null;
    if (!course) {
      throw new AppError(ERROR_CODES.NOT_FOUND, 404, 'Không tìm thấy khóa học.');
    }
    if (userRole === 'TEACHER' && course.teacherId !== userId) {
      throw new AppError(ERROR_CODES.FORBIDDEN, 403, 'Bạn không có quyền thao tác trên khóa học này.');
    }
    return course;
  }

  private async requireOwnedDocument(userId: string, userRole: Role, documentId: string) {
    const doc = isUuid(documentId) ? await this.repo.findWithCourse(documentId) : null;
    if (!doc) {
      throw new AppError(ERROR_CODES.NOT_FOUND, 404, 'Không tìm thấy tài liệu AI.');
    }
    if (userRole === 'TEACHER' && doc.course.teacherId !== userId) {
      throw new AppError(ERROR_CODES.FORBIDDEN, 403, 'Bạn không có quyền thao tác trên tài liệu này.');
    }
    return doc;
  }

  private async getDtoOrThrow(documentId: string): Promise<AiDocumentDto> {
    const doc = await this.repo.findWithCourse(documentId);
    if (!doc) {
      throw new AppError(ERROR_CODES.NOT_FOUND, 404, 'Không tìm thấy tài liệu AI.');
    }
    return toDto(doc);
  }

  // ───────────── IngestDispatcher ─────────────
  async dispatchIngest(documentId: string): Promise<AiDocumentState | null> {
    const doc = await this.repo.findForIngest(documentId);
    if (!doc) return null;

    try {
      await ragClient.ingest({
        courseId: doc.courseId,
        documentId: doc.id,
        fileUrl: doc.fileUrl,
        fileName: doc.fileName,
      });
    } catch (err) {
      // Không gọi được RAG: giữ bản ghi để GV bấm Nạp lại (api-admin-ai-docs).
      console.error(`[ai-documents] ingest ${doc.id} thất bại, đánh dấu RAG_UNREACHABLE:`, err);
      await this.repo.transitionFromActive(doc.id, 'FAILED', 'RAG_UNREACHABLE');
      return this.repo.findStateById(doc.id);
    }

    // Chống race: callback READY/FAILED có thể về trước khi tới đây → chỉ chuyển nếu còn PENDING.
    const moved = await this.repo.markProcessingIfPending(doc.id);
    if (!moved) {
      console.info(`[ai-documents] ${doc.id} không còn PENDING sau /ingest (callback về sớm) — giữ nguyên trạng thái.`);
    }
    return this.repo.findStateById(doc.id);
  }

  // ───────────── VectorCleaner ─────────────
  async deleteDocumentVectors(documentId: string): Promise<void> {
    await ragClient.deleteDocument(documentId);
  }

  async purgeCourse(courseId: string): Promise<void> {
    const docs = await this.repo.findCourseDocumentFiles(courseId);
    if (docs.length === 0) return;

    await ragClient.deleteCourse(courseId);

    // Tệp của tài liệu gắn bài học do luồng xóa bài/khóa lo; chỉ dọn tệp tải riêng ở A05.
    for (const d of docs) {
      if (d.lessonId === null && d.filePublicId) {
        await destroyFromCloudinary(d.filePublicId, resolveCloudinaryResourceType(d.fileUrl, 'PDF'));
      }
    }
  }

  // ───────────── A05: API ─────────────
  async list(
    userId: string,
    userRole: Role,
    query: ListAiDocumentsQuery,
  ): Promise<{ data: AiDocumentDto[]; meta: AiDocumentListMeta }> {
    if (query.courseId) {
      await this.assertCourseAccess(userId, userRole, query.courseId);
    }

    const page = query.page;
    const pageSize = query.pageSize;

    const { total, items } = await this.repo.findManyAndCount({
      teacherId: userRole === 'TEACHER' ? userId : undefined,
      courseId: query.courseId,
      status: query.status,
      skip: (page - 1) * pageSize,
      take: pageSize,
    });

    return {
      data: items.map(toDto),
      meta: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) || 1 },
    };
  }

  async upload(
    userId: string,
    userRole: Role,
    input: CreateAiDocumentReq,
    file: Express.Multer.File,
  ): Promise<AiDocumentDto> {
    try {
      if (file.mimetype !== 'application/pdf') {
        throw new AppError(ERROR_CODES.UNSUPPORTED_FILE_TYPE, 415, 'Chỉ chấp nhận tệp PDF.');
      }
      if (file.size > env.MAX_PDF_MB * 1024 * 1024) {
        throw new AppError(ERROR_CODES.FILE_TOO_LARGE, 413, `Tệp PDF tối đa ${env.MAX_PDF_MB} MB.`);
      }

      await this.assertCourseAccess(userId, userRole, input.courseId);

      // PDF upload dưới resource_type 'image' + format 'pdf' (giống PDF bài học)
      const uploadRes = await uploadToCloudinary(file.path, 'devlearn/documents', 'image', 'pdf');

      const doc = await this.repo.createStandalone({
        courseId: input.courseId,
        uploadedBy: userId,
        fileName: file.originalname.slice(0, 255),
        fileUrl: uploadRes.secure_url,
        filePublicId: uploadRes.public_id,
      });

      await this.dispatchIngest(doc.id);
      return await this.getDtoOrThrow(doc.id);
    } finally {
      fs.unlink(file.path, () => {});
    }
  }

  async reingest(userId: string, userRole: Role, documentId: string): Promise<AiDocumentDto> {
    const doc = await this.requireOwnedDocument(userId, userRole, documentId);

    const reset = await this.repo.resetToPendingIfIdle(doc.id);
    if (!reset) {
      throw new AppError(
        ERROR_CODES.DOCUMENT_BUSY,
        409,
        'Tài liệu đang được xử lý. Vui lòng thử lại sau khi hoàn tất.',
      );
    }

    await this.dispatchIngest(doc.id);
    return this.getDtoOrThrow(doc.id);
  }

  /** Thứ tự: RAG → Cloudinary (chỉ khi không gắn bài học) → DB. Lỗi RAG ⇒ 502/504, giữ nguyên bản ghi. */
  async remove(userId: string, userRole: Role, documentId: string): Promise<void> {
    const doc = await this.requireOwnedDocument(userId, userRole, documentId);

    await ragClient.deleteDocument(doc.id);

    if (doc.lessonId === null && doc.filePublicId) {
      await destroyFromCloudinary(doc.filePublicId, resolveCloudinaryResourceType(doc.fileUrl, 'PDF'));
    }

    await this.repo.deleteById(doc.id);
  }
}

export const aiDocumentsService = new AiDocumentsService();
