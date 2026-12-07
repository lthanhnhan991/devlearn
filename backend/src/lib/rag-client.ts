import { env } from '../config/env';
import { AppError, ERROR_CODES } from '../types/errors';

export interface RagIngestPayload {
  courseId: string;
  documentId: string;
  fileUrl: string;
  fileName: string;
}

export interface RagQueryPayload {
  courseId: string;
  question: string;
  topK?: number;
}

export interface RagSourceItem {
  documentId: string;
  fileName: string;
  page: number;
  snippet: string;
  score: number;
}

export interface RagQueryResult {
  answer: string;
  found: boolean;
  sources: RagSourceItem[];
}

// Bảng timeout & thử lại: xem api-internal-rag
const CONTROL_TIMEOUT_MS = 10_000; // /ingest (chỉ chờ 202) và DELETE
const DELETE_ATTEMPTS = 2; // 1 lần gọi + 1 lần thử lại

interface RagHttpResult<T> {
  ok: boolean;
  status: number;
  body: T | null;
}

function getBaseUrl(): string {
  return env.RAG_BASE_URL.replace(/\/+$/, '');
}

function internalHeaders(withJsonBody: boolean): Record<string, string> {
  const headers: Record<string, string> = { 'X-Internal-Key': env.RAG_INTERNAL_KEY };
  if (withJsonBody) headers['Content-Type'] = 'application/json';
  return headers;
}

/** Lấy `detail.code` của lỗi FastAPI để ghi log (không đưa ra FE). */
function ragErrorCode(body: unknown): string {
  if (body && typeof body === 'object' && 'detail' in body) {
    const detail = (body as { detail?: unknown }).detail;
    if (detail && typeof detail === 'object' && 'code' in detail) {
      return String((detail as { code?: unknown }).code);
    }
  }
  return 'UNKNOWN';
}

function unavailable(operation: string, result: RagHttpResult<unknown>, message: string): AppError {
  console.error(
    `[rag-client] ${operation} thất bại: status=${result.status} code=${ragErrorCode(result.body)}`,
  );
  return new AppError(ERROR_CODES.AI_UNAVAILABLE, 502, message);
}

/**
 * Gọi RAG, đọc cả body JSON trong cùng cửa sổ timeout.
 * - Quá hạn → AI_TIMEOUT (504); không kết nối được → AI_UNAVAILABLE (502).
 * - Body rỗng / không phải JSON → body = null (nơi gọi quyết định xử lý).
 */
async function requestRag<T>(
  operation: string,
  path: string,
  init: RequestInit,
  timeoutMs: number,
): Promise<RagHttpResult<T>> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(`${getBaseUrl()}${path}`, { ...init, signal: controller.signal });
    const text = await res.text();
    let body: T | null = null;
    if (text) {
      try {
        body = JSON.parse(text) as T;
      } catch {
        body = null;
      }
    }
    return { ok: res.ok, status: res.status, body };
  } catch (err: unknown) {
    if (err instanceof Error && err.name === 'AbortError') {
      console.error(`[rag-client] ${operation} quá thời gian (${timeoutMs} ms)`);
      throw new AppError(ERROR_CODES.AI_TIMEOUT, 504, 'Trợ lý AI phản hồi quá thời gian cho phép.');
    }
    console.error(
      `[rag-client] ${operation} không kết nối được RAG: ${err instanceof Error ? err.message : String(err)}`,
    );
    throw new AppError(ERROR_CODES.AI_UNAVAILABLE, 502, 'Không thể kết nối tới dịch vụ RAG.');
  } finally {
    clearTimeout(timer);
  }
}

function isRagQueryResult(value: unknown): value is RagQueryResult {
  if (!value || typeof value !== 'object') return false;
  const v = value as Partial<RagQueryResult>;
  return typeof v.answer === 'string' && typeof v.found === 'boolean' && Array.isArray(v.sources);
}

/** DELETE idempotent (RAG trả 204 kể cả khi không có vector): chỉ coi 2xx là thành công. */
async function deleteWithRetry(operation: string, path: string): Promise<void> {
  let lastError: AppError | null = null;

  for (let attempt = 1; attempt <= DELETE_ATTEMPTS; attempt++) {
    try {
      const res = await requestRag<unknown>(
        operation,
        path,
        { method: 'DELETE', headers: internalHeaders(false) },
        CONTROL_TIMEOUT_MS,
      );
      if (res.ok) return;
      lastError = unavailable(operation, res, 'Không thể xóa vector trên dịch vụ RAG.');
    } catch (err) {
      lastError =
        err instanceof AppError
          ? err
          : new AppError(ERROR_CODES.AI_UNAVAILABLE, 502, 'Không thể xóa vector trên dịch vụ RAG.');
    }
  }

  throw lastError ?? new AppError(ERROR_CODES.AI_UNAVAILABLE, 502, 'Không thể xóa vector trên dịch vụ RAG.');
}

export const ragClient = {
  /** I1 — chỉ chờ 202; kết quả xử lý đến sau qua callback. Không thử lại. */
  async ingest(payload: RagIngestPayload): Promise<{ accepted: boolean; documentId: string }> {
    const res = await requestRag<{ accepted?: boolean; documentId?: string }>(
      'ingest',
      '/ingest',
      { method: 'POST', headers: internalHeaders(true), body: JSON.stringify(payload) },
      CONTROL_TIMEOUT_MS,
    );

    if (!res.ok || !res.body || res.body.accepted !== true) {
      throw unavailable('ingest', res, `Dịch vụ RAG từ chối yêu cầu nạp tài liệu (${res.status}).`);
    }

    return { accepted: true, documentId: res.body.documentId ?? payload.documentId };
  },

  /** I2 — đồng bộ, timeout RAG_TIMEOUT_MS. Không thử lại (tránh nhân đôi chi phí LLM). */
  async query(payload: RagQueryPayload): Promise<RagQueryResult> {
    const res = await requestRag<unknown>(
      'query',
      '/query',
      { method: 'POST', headers: internalHeaders(true), body: JSON.stringify(payload) },
      env.RAG_TIMEOUT_MS,
    );

    if (!res.ok || !isRagQueryResult(res.body)) {
      throw unavailable('query', res, `Trợ lý AI hiện không khả dụng (${res.status}).`);
    }

    return res.body;
  },

  /** I3 */
  async deleteDocument(documentId: string): Promise<void> {
    await deleteWithRetry('deleteDocument', `/documents/${encodeURIComponent(documentId)}`);
  },

  /** I4 */
  async deleteCourse(courseId: string): Promise<void> {
    await deleteWithRetry('deleteCourse', `/courses/${encodeURIComponent(courseId)}`);
  },
};
