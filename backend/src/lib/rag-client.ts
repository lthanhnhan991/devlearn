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

const DEFAULT_CONTROL_TIMEOUT_MS = 10_000;

function getBaseUrl(): string {
  return env.RAG_BASE_URL.replace(/\/+$/, '');
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number,
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(url, {
      ...init,
      signal: controller.signal,
    });
  } catch (err: unknown) {
    if (err instanceof Error && err.name === 'AbortError') {
      throw new AppError(ERROR_CODES.AI_TIMEOUT, 504, 'Trợ lý AI phản hồi quá thời gian cho phép.');
    }
    throw new AppError(ERROR_CODES.AI_UNAVAILABLE, 502, 'Không thể kết nối tới dịch vụ RAG.');
  } finally {
    clearTimeout(timer);
  }
}

export const ragClient = {
  async ingest(payload: RagIngestPayload): Promise<{ accepted: boolean; documentId: string }> {
    const res = await fetchWithTimeout(
      `${getBaseUrl()}/ingest`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Internal-Key': env.RAG_INTERNAL_KEY,
        },
        body: JSON.stringify(payload),
      },
      DEFAULT_CONTROL_TIMEOUT_MS,
    );

    if (!res.ok) {
      throw new AppError(
        ERROR_CODES.AI_UNAVAILABLE,
        502,
        `Dịch vụ RAG từ chối yêu cầu nạp tài liệu (${res.status}).`,
      );
    }

    return (await res.json()) as { accepted: boolean; documentId: string };
  },

  async query(payload: RagQueryPayload): Promise<RagQueryResult> {
    const res = await fetchWithTimeout(
      `${getBaseUrl()}/query`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Internal-Key': env.RAG_INTERNAL_KEY,
        },
        body: JSON.stringify(payload),
      },
      env.RAG_TIMEOUT_MS,
    );

    if (!res.ok) {
      throw new AppError(
        ERROR_CODES.AI_UNAVAILABLE,
        502,
        `Trợ lý AI hiện không khả dụng (${res.status}).`,
      );
    }

    return (await res.json()) as RagQueryResult;
  },

  async deleteDocument(documentId: string): Promise<void> {
    await this.deleteWithRetry(`${getBaseUrl()}/documents/${documentId}`);
  },

  async deleteCourse(courseId: string): Promise<void> {
    await this.deleteWithRetry(`${getBaseUrl()}/courses/${courseId}`);
  },

  async deleteWithRetry(url: string): Promise<void> {
    let lastError: unknown;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const res = await fetchWithTimeout(
          url,
          {
            method: 'DELETE',
            headers: {
              'X-Internal-Key': env.RAG_INTERNAL_KEY,
            },
          },
          DEFAULT_CONTROL_TIMEOUT_MS,
        );
        if (res.ok || res.status === 404) {
          return;
        }
        lastError = new AppError(
          ERROR_CODES.AI_UNAVAILABLE,
          502,
          `Xóa vector RAG thất bại (${res.status}).`,
        );
      } catch (err) {
        lastError = err;
      }
    }
    throw lastError instanceof AppError
      ? lastError
      : new AppError(ERROR_CODES.AI_UNAVAILABLE, 502, 'Không thể xóa vector trên dịch vụ RAG.');
  },
};
