'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  deleteAdminAiDocument,
  listAdminCourses,
  reingestAdminAiDocument,
  uploadAdminAiDocument,
} from '@/services';
import { DOC_STATUSES, LABELS } from '@/types';
import type { AdminCourseRowDto, AiDocumentDto, DocStatus } from '@/types';
import { useAiDocuments } from '@/features/ai/useAiDocuments';
import { getAdminAiErrorMessage } from '@/features/ai/ai-errors';
import { FileDropzone } from './FileDropzone';
import { AiDocumentTable } from './AiDocumentTable';
import { cn } from '@/lib/cn';

const PAGE_SIZE = 20;

// Nhãn bộ lọc: tách PENDING / PROCESSING (LABELS.aiDocStatus gộp cả hai thành "Đang xử lý")
const FILTER_LABELS: Record<DocStatus, string> = {
  PENDING: 'Chờ xử lý',
  PROCESSING: 'Đang xử lý',
  READY: LABELS.aiDocStatus.READY,
  FAILED: LABELS.aiDocStatus.FAILED,
};

/** Thông báo sau khi tải lên / nạp lại: nếu RAG không gọi được, bản ghi trả về đã FAILED ngay. */
function describeDispatchResult(doc: AiDocumentDto, successText: string): Notice {
  if (doc.status === 'FAILED') {
    const reason = doc.errorMessage ? LABELS.aiDocError[doc.errorMessage] : 'Xử lý tài liệu thất bại.';
    return {
      tone: 'error',
      text: `Tệp đã được lưu nhưng chưa nạp được vào Trợ lý AI: ${reason} Bạn có thể bấm "Nạp lại" sau.`,
    };
  }
  return { tone: 'success', text: successText };
}

interface Notice {
  tone: 'success' | 'error';
  text: string;
}

export interface AiDocumentsManagerProps {
  /** Cố định theo khóa học (tab `ai-documents` của chi tiết khóa). Bỏ trống ở màn A05. */
  courseId?: string;
}

/**
 * Quản lý tài liệu AI (UC11) dùng chung cho A05 và tab của khóa học:
 * lọc, tải PDF lên, danh sách tự làm mới khi còn tài liệu đang xử lý, Nạp lại, Xóa.
 */
export function AiDocumentsManager({ courseId: fixedCourseId }: AiDocumentsManagerProps) {
  const [courseFilter, setCourseFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<DocStatus | ''>('');
  const [page, setPage] = useState(1);

  const [courses, setCourses] = useState<AdminCourseRowDto[]>([]);
  const [coursesError, setCoursesError] = useState<string | null>(null);

  const [uploadPercent, setUploadPercent] = useState<number | null>(null);
  const [busyIds, setBusyIds] = useState<ReadonlySet<string>>(new Set());
  const [notice, setNotice] = useState<Notice | null>(null);

  const activeCourseId = fixedCourseId ?? (courseFilter || undefined);

  const { documents, meta, loading, error, isPolling, refresh } = useAiDocuments({
    courseId: activeCourseId,
    status: statusFilter || undefined,
    page,
    pageSize: PAGE_SIZE,
  });

  // Danh sách khóa học cho bộ lọc / chọn khóa tải lên (chỉ cần ở màn A05)
  useEffect(() => {
    if (fixedCourseId !== undefined) return;
    let cancelled = false;
    listAdminCourses({ pageSize: 100, sort: 'title' })
      .then((res) => {
        if (!cancelled) setCourses(res.data);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setCoursesError(getAdminAiErrorMessage(err, 'Không thể tải danh sách khóa học.'));
        }
      });
    return () => {
      cancelled = true;
    };
  }, [fixedCourseId]);

  // Sau khi xóa hết bản ghi của trang cuối thì lùi về trang trước
  useEffect(() => {
    if (meta && page > meta.totalPages) {
      setPage(meta.totalPages);
    }
  }, [meta, page]);

  const setBusy = useCallback((id: string, busy: boolean) => {
    setBusyIds((prev) => {
      const next = new Set(prev);
      if (busy) next.add(id);
      else next.delete(id);
      return next;
    });
  }, []);

  async function handleUpload(file: File) {
    if (!activeCourseId) return;
    setNotice(null);
    setUploadPercent(0);
    try {
      const doc = await uploadAdminAiDocument(activeCourseId, file, setUploadPercent);
      setNotice(
        describeDispatchResult(
          doc,
          `Đã tải "${file.name}" lên. Hệ thống đang xử lý tài liệu, trạng thái sẽ tự cập nhật.`,
        ),
      );
      setPage(1);
      await refresh();
    } catch (err: unknown) {
      setNotice({ tone: 'error', text: getAdminAiErrorMessage(err, 'Không thể tải tệp lên.') });
    } finally {
      setUploadPercent(null);
    }
  }

  async function handleReingest(doc: AiDocumentDto) {
    setNotice(null);
    setBusy(doc.id, true);
    try {
      const result = await reingestAdminAiDocument(doc.id);
      setNotice(describeDispatchResult(result, `Đã gửi yêu cầu nạp lại "${doc.fileName}".`));
    } catch (err: unknown) {
      setNotice({ tone: 'error', text: getAdminAiErrorMessage(err, 'Không thể nạp lại tài liệu.') });
    } finally {
      setBusy(doc.id, false);
      await refresh();
    }
  }

  async function handleDelete(doc: AiDocumentDto) {
    setNotice(null);
    setBusy(doc.id, true);
    try {
      await deleteAdminAiDocument(doc.id);
      setNotice({ tone: 'success', text: `Đã xóa "${doc.fileName}".` });
    } catch (err: unknown) {
      setNotice({ tone: 'error', text: getAdminAiErrorMessage(err, 'Không thể xóa tài liệu.') });
    } finally {
      setBusy(doc.id, false);
      await refresh();
    }
  }

  const total = meta?.total ?? 0;
  const totalPages = meta?.totalPages ?? 1;
  const startRow = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const endRow = Math.min(total, page * PAGE_SIZE);
  const uploading = uploadPercent !== null;

  return (
    <div className="space-y-4">
      {/* Bộ lọc */}
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        {fixedCourseId === undefined ? (
          <select
            aria-label="Lọc theo khóa học"
            value={courseFilter}
            onChange={(e) => {
              setCourseFilter(e.target.value);
              setPage(1);
            }}
            className="h-10 min-w-56 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 focus-visible:border-admin-primary focus-visible:outline-none"
          >
            <option value="">Tất cả khóa học</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        ) : null}

        <select
          aria-label="Lọc theo trạng thái"
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value as DocStatus | '');
            setPage(1);
          }}
          className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 focus-visible:border-admin-primary focus-visible:outline-none"
        >
          <option value="">Tất cả trạng thái</option>
          {DOC_STATUSES.map((st) => (
            <option key={st} value={st}>
              {FILTER_LABELS[st]}
            </option>
          ))}
        </select>

        {isPolling ? (
          <span className="text-xs text-slate-500" aria-live="polite">
            Đang tự cập nhật trạng thái…
          </span>
        ) : null}
      </div>

      {coursesError ? (
        <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
          {coursesError}
        </div>
      ) : null}

      {/* Tải PDF lên */}
      <FileDropzone
        onSelect={(file) => void handleUpload(file)}
        disabled={uploading || !activeCourseId}
        uploadPercent={uploadPercent}
        disabledHint="Chọn một khóa học ở bộ lọc phía trên để tải tài liệu lên."
      />

      {notice ? (
        <div
          role={notice.tone === 'error' ? 'alert' : 'status'}
          className={cn(
            'rounded-xl border px-4 py-3 text-xs',
            notice.tone === 'error'
              ? 'border-rose-200 bg-rose-50 text-rose-800'
              : 'border-emerald-200 bg-emerald-50 text-emerald-800',
          )}
        >
          {notice.text}
        </div>
      ) : null}

      {error ? (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800">
          {error}
        </div>
      ) : null}

      <div>
        <AiDocumentTable
          documents={documents}
          loading={loading}
          showCourseColumn={fixedCourseId === undefined}
          busyIds={busyIds}
          onReingest={(doc) => void handleReingest(doc)}
          onDelete={(doc) => void handleDelete(doc)}
        />

        <div className="flex flex-wrap items-center justify-between gap-2 px-1 pt-3 text-xs text-slate-500">
          <span>
            Hiển thị {startRow}–{endRow} / {total} tài liệu
          </span>
          {totalPages > 1 ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded-lg border border-slate-200 px-2.5 py-1 disabled:opacity-50"
              >
                Trước
              </button>
              <span>
                Trang {page} / {totalPages}
              </span>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="rounded-lg border border-slate-200 px-2.5 py-1 disabled:opacity-50"
              >
                Sau
              </button>
            </div>
          ) : null}
        </div>
      </div>

      <p className="text-xs text-slate-500">
        Trợ lý AI chỉ trả lời dựa trên các tài liệu có trạng thái &quot;Đã nạp&quot;. PDF của bài học tải lên ở màn
        Soạn bài học cũng được tự động đưa vào danh sách này.
      </p>
    </div>
  );
}
