/**
 * ============================================================================
 * MODULE: AI CHAT (Trợ lý AI phía sinh viên — màn C07, UC07)
 * ============================================================================
 * Danh sách API (mount ở /api/v1/ai, chỉ STUDENT):
 * - GET  /api/v1/ai/courses                       : Các khóa đã ghi danh (kèm hasReadyDocuments)
 * - GET  /api/v1/ai/courses/:courseId/messages    : Lịch sử hỏi đáp (limit gần nhất, cũ → mới)
 * - POST /api/v1/ai/courses/:courseId/ask         : Đặt câu hỏi (rate limit 10 request/phút/người dùng)
 *
 * Trình tự ask: ghi danh? → có tài liệu READY? → RAG /query → lưu ai_messages → trả.
 * Lỗi 502 AI_UNAVAILABLE / 504 AI_TIMEOUT KHÔNG lưu lượt hỏi; found=false vẫn lưu.
 * ============================================================================
 */

import { AppError, ERROR_CODES } from '../../types/errors';
import type { AiCourseOptionDto, AiMessageDto, SourceDto } from '../../types/dto/ai';
import { ragClient } from '../../lib/rag-client';
import { isUuid } from '../../lib/uuid';
import { AiChatRepository, aiChatRepository as defaultRepo } from './ai-chat.repository';

function parseSources(raw: unknown): SourceDto[] {
  if (!Array.isArray(raw)) return [];
  const sources: SourceDto[] = [];
  for (const item of raw) {
    if (item && typeof item === 'object') {
      const s = item as Record<string, unknown>;
      if (
        typeof s.documentId === 'string' &&
        typeof s.fileName === 'string' &&
        typeof s.page === 'number' &&
        typeof s.snippet === 'string'
      ) {
        sources.push({ documentId: s.documentId, fileName: s.fileName, page: s.page, snippet: s.snippet });
      }
    }
  }
  return sources;
}

function toMessageDto(m: {
  id: string;
  question: string;
  answer: string;
  sources: unknown;
  createdAt: Date;
}): AiMessageDto {
  const sources = parseSources(m.sources);
  return {
    id: m.id,
    question: m.question,
    answer: m.answer,
    found: sources.length > 0,
    sources,
    createdAt: m.createdAt.toISOString(),
  };
}

export class AiChatService {
  constructor(private readonly repo: AiChatRepository = defaultRepo) {}

  private async assertEnrolled(userId: string, courseId: string): Promise<void> {
    if (!isUuid(courseId)) {
      throw new AppError(ERROR_CODES.NOT_FOUND, 404, 'Không tìm thấy khóa học.');
    }
    const enrolled = await this.repo.isEnrolled(userId, courseId);
    if (!enrolled) {
      throw new AppError(ERROR_CODES.NOT_ENROLLED, 403, 'Bạn chưa ghi danh khóa học này.');
    }
  }

  async listCourses(userId: string): Promise<AiCourseOptionDto[]> {
    const rows = await this.repo.findEnrolledCourses(userId);
    return rows.map(({ course }) => ({
      id: course.id,
      title: course.title,
      hasReadyDocuments: course.aiDocuments.length > 0,
    }));
  }

  async listMessages(userId: string, courseId: string, limit: number): Promise<AiMessageDto[]> {
    await this.assertEnrolled(userId, courseId);
    const recent = await this.repo.findRecentMessages(userId, courseId, limit);
    return recent.reverse().map(toMessageDto);
  }

  async ask(userId: string, courseId: string, question: string): Promise<AiMessageDto> {
    await this.assertEnrolled(userId, courseId);

    const hasReady = await this.repo.hasReadyDocument(courseId);
    if (!hasReady) {
      throw new AppError(
        ERROR_CODES.NO_READY_DOCUMENTS,
        409,
        'Khóa học này chưa có tài liệu nào để Trợ lý AI trả lời.',
      );
    }

    // AppError 502 AI_UNAVAILABLE / 504 AI_TIMEOUT được ném ở đây → không lưu ai_messages
    const result = await ragClient.query({ courseId, question });

    // Bỏ `score` trước khi lưu và trả cho FE
    const sources: SourceDto[] = result.sources.map((s) => ({
      documentId: s.documentId,
      fileName: s.fileName,
      page: s.page,
      snippet: s.snippet,
    }));

    const saved = await this.repo.createMessage({
      userId,
      courseId,
      question,
      answer: result.answer,
      sources,
    });

    return toMessageDto(saved);
  }
}

export const aiChatService = new AiChatService();
