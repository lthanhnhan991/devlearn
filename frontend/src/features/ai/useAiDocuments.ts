'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { listAdminAiDocuments } from '@/services';
import type { AiDocumentDto, AiDocumentListMeta, DocStatus } from '@/types';
import { getAdminAiErrorMessage } from './ai-errors';

/** Chu kỳ làm mới (3–5 giây) khi còn tài liệu đang xử lý. */
export const AI_DOC_POLL_INTERVAL_MS = 4000;

const ACTIVE_STATUSES: readonly DocStatus[] = ['PENDING', 'PROCESSING'];

export function isAiDocumentActive(status: DocStatus): boolean {
  return ACTIVE_STATUSES.includes(status);
}

export interface UseAiDocumentsParams {
  courseId?: string | undefined;
  status?: DocStatus | undefined;
  page: number;
  pageSize?: number | undefined;
  pollIntervalMs?: number | undefined;
}

export interface UseAiDocumentsResult {
  documents: AiDocumentDto[];
  meta: AiDocumentListMeta | null;
  loading: boolean;
  error: string | null;
  /** Đang tự làm mới vì còn tài liệu PENDING/PROCESSING. */
  isPolling: boolean;
  /** Tải lại ngay (không hiện trạng thái loading), dùng sau khi tải lên / nạp lại / xóa. */
  refresh: () => Promise<void>;
}

type LoadMode = 'initial' | 'silent' | 'refresh';

/**
 * Danh sách tài liệu AI (A05 và tab `ai-documents` của khóa học).
 * Khi còn ít nhất một bản ghi PENDING/PROCESSING, tự gọi lại mỗi `pollIntervalMs`;
 * khi tất cả đã READY/FAILED thì tự dừng. Tạm dừng khi tab trình duyệt bị ẩn.
 */
export function useAiDocuments({
  courseId,
  status,
  page,
  pageSize = 20,
  pollIntervalMs = AI_DOC_POLL_INTERVAL_MS,
}: UseAiDocumentsParams): UseAiDocumentsResult {
  const [documents, setDocuments] = useState<AiDocumentDto[]>([]);
  const [meta, setMeta] = useState<AiDocumentListMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const requestIdRef = useRef(0);
  const inFlightRef = useRef(false);

  const load = useCallback(
    async (mode: LoadMode): Promise<void> => {
      // Lượt polling bỏ qua nếu request trước chưa xong (tránh chồng request)
      if (mode === 'silent' && inFlightRef.current) return;

      const requestId = ++requestIdRef.current;
      inFlightRef.current = true;
      if (mode === 'initial') setLoading(true);

      try {
        const res = await listAdminAiDocuments({ courseId, status, page, pageSize });
        if (requestId !== requestIdRef.current) return; // đã có request mới hơn
        setDocuments(res.data);
        setMeta(res.meta);
        setError(null);
      } catch (err: unknown) {
        if (requestId !== requestIdRef.current) return;
        setError(getAdminAiErrorMessage(err, 'Không thể tải danh sách tài liệu AI.'));
      } finally {
        if (requestId === requestIdRef.current) {
          inFlightRef.current = false;
          setLoading(false);
        }
      }
    },
    [courseId, status, page, pageSize],
  );

  useEffect(() => {
    void load('initial');
  }, [load]);

  const hasActive = documents.some((d) => isAiDocumentActive(d.status));

  useEffect(() => {
    if (!hasActive) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        void load('silent');
      }
    }, pollIntervalMs);
    return () => window.clearInterval(timer);
  }, [hasActive, load, pollIntervalMs]);

  const refresh = useCallback(() => load('refresh'), [load]);

  return { documents, meta, loading, error, isPolling: hasActive, refresh };
}
