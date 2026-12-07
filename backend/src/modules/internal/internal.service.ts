/**
 * ============================================================================
 * MODULE: INTERNAL (callback RAG → Backend) — KHÔNG thuộc /api/v1 công khai
 * ============================================================================
 * Danh sách API (mount ở /internal, header X-Internal-Key, chặn ở reverse proxy):
 * - POST /internal/ai-documents/:documentId/status : RAG báo kết quả nạp tài liệu
 * ============================================================================
 */

import { AppError, ERROR_CODES } from '../../types/errors';
import {
  AI_DOCUMENT_ERROR_CODES,
  type AiDocumentErrorCode,
} from '../../types/dto/admin-ai-docs';
import {
  AiDocumentsRepository,
  aiDocumentsRepository as defaultRepo,
} from '../ai-documents/ai-documents.repository';
import type { RagStatusCallbackReq } from './internal.schema';

const UUID_REGEX = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;

/**
 * Chuẩn hóa mã lỗi từ RAG về 5 mã chuẩn. Mã lạ (ví dụ `INGEST_FAILED` mà rag-service
 * phát ra cho lỗi chưa phân loại) được quy về EMBEDDING_FAILED và ghi log cảnh báo.
 */
export function normalizeRagErrorCode(raw: string | undefined): AiDocumentErrorCode {
  if (raw && (AI_DOCUMENT_ERROR_CODES as readonly string[]).includes(raw)) {
    return raw as AiDocumentErrorCode;
  }
  console.warn(`[internal] Mã lỗi RAG ngoài danh sách chuẩn: "${raw ?? ''}" → EMBEDDING_FAILED`);
  return 'EMBEDDING_FAILED';
}

export class InternalService {
  constructor(private readonly repo: AiDocumentsRepository = defaultRepo) {}

  /**
   * Quy tắc (api-internal-rag): chỉ chấp nhận PENDING|PROCESSING → READY|FAILED.
   * - Bản ghi không tồn tại (đã xóa) hoặc id sai định dạng → 404 (RAG bỏ qua, không retry).
   * - Bản ghi đã READY/FAILED (callback lặp / đến muộn sau khi job quét đã đánh dấu TIMEOUT)
   *   → bỏ qua, vẫn trả 200 để RAG không retry vô ích; không ghi đè.
   * `chunkCount` chỉ ghi log (chưa có cột lưu).
   */
  async applyRagStatusCallback(documentId: string, input: RagStatusCallbackReq): Promise<{ ok: true }> {
    if (!UUID_REGEX.test(documentId)) {
      throw new AppError(ERROR_CODES.NOT_FOUND, 404, 'Không tìm thấy tài liệu AI.');
    }

    const errorMessage = input.status === 'FAILED' ? normalizeRagErrorCode(input.errorMessage) : null;
    const changed = await this.repo.transitionFromActive(documentId, input.status, errorMessage);

    if (changed) {
      console.info(
        `[internal] ai-document ${documentId} → ${input.status}` +
          (input.chunkCount !== undefined ? ` chunks=${input.chunkCount}` : '') +
          (errorMessage ? ` error=${errorMessage}` : ''),
      );
      return { ok: true };
    }

    const current = await this.repo.findStatusById(documentId);
    if (!current) {
      throw new AppError(ERROR_CODES.NOT_FOUND, 404, 'Không tìm thấy tài liệu AI.');
    }

    console.warn(
      `[internal] Bỏ qua callback ${input.status} cho ai-document ${documentId}: trạng thái hiện tại ${current.status}`,
    );
    return { ok: true };
  }
}

export const internalService = new InternalService();
