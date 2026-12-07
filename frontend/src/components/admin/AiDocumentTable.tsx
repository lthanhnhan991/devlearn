'use client';

import { useState } from 'react';
import { LABELS } from '@/types';
import type { AiDocumentDto, DocStatus } from '@/types';
import { cn } from '@/lib/cn';
import { isAiDocumentActive } from '@/features/ai/useAiDocuments';

export interface AiDocumentTableProps {
  documents: AiDocumentDto[];
  loading?: boolean;
  /** Ẩn cột Khóa học khi bảng nằm trong tab của một khóa. */
  showCourseColumn?: boolean;
  /** Id tài liệu đang có thao tác (nạp lại / xóa) chạy. */
  busyIds?: ReadonlySet<string>;
  onReingest: (doc: AiDocumentDto) => void;
  onDelete: (doc: AiDocumentDto) => void;
}

const STATUS_STYLE: Record<DocStatus, string> = {
  PENDING: 'bg-[#FEF3C7] text-amber-800',
  PROCESSING: 'bg-blue-50 text-admin-primary',
  READY: 'bg-[#DCFCE7] text-emerald-800',
  FAILED: 'bg-rose-50 text-rose-700',
};

function formatDateTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function errorLabel(code: AiDocumentDto['errorMessage']): string | null {
  if (code === null) return null;
  return LABELS.aiDocError[code] ?? 'Xử lý tài liệu thất bại.';
}

/** Bảng tài liệu AI dùng chung cho A05 và tab `ai-documents` của chi tiết khóa học. */
export function AiDocumentTable({
  documents,
  loading = false,
  showCourseColumn = true,
  busyIds,
  onReingest,
  onDelete,
}: AiDocumentTableProps) {
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const columnCount = showCourseColumn ? 6 : 5;

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-700">
            <tr>
              <th className="px-4 py-3">Tài liệu</th>
              {showCourseColumn ? <th className="px-4 py-3">Khóa học</th> : null}
              <th className="px-4 py-3">Nguồn</th>
              <th className="px-4 py-3">Trạng thái</th>
              <th className="px-4 py-3">Tải lên lúc</th>
              <th className="px-4 py-3 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              <tr>
                <td colSpan={columnCount} className="p-8 text-center text-xs text-slate-400">
                  Đang tải danh sách tài liệu AI…
                </td>
              </tr>
            ) : documents.length === 0 ? (
              <tr>
                <td colSpan={columnCount} className="p-8 text-center text-xs text-slate-500">
                  Chưa có tài liệu AI nào phù hợp.
                </td>
              </tr>
            ) : (
              documents.map((doc) => {
                const active = isAiDocumentActive(doc.status);
                const busy = busyIds?.has(doc.id) === true;
                const confirming = confirmId === doc.id;
                const failureText = doc.status === 'FAILED' ? errorLabel(doc.errorMessage) : null;

                return (
                  <tr key={doc.id} className="transition-colors hover:bg-slate-50/60">
                    <td className="max-w-[18rem] px-4 py-3.5">
                      <a
                        href={doc.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block truncate font-semibold text-slate-900 hover:text-admin-primary"
                        title={doc.fileName}
                      >
                        {doc.fileName}
                      </a>
                    </td>
                    {showCourseColumn ? (
                      <td className="px-4 py-3.5 text-xs text-slate-700">{doc.courseTitle}</td>
                    ) : null}
                    <td className="px-4 py-3.5 text-xs text-slate-600">
                      {doc.lessonId ? 'Từ bài học' : 'Tải riêng'}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                          STATUS_STYLE[doc.status],
                        )}
                      >
                        {active ? (
                          <span aria-hidden="true" className="size-1.5 animate-pulse rounded-full bg-current" />
                        ) : null}
                        {LABELS.aiDocStatus[doc.status]}
                      </span>
                      {failureText ? (
                        <p className="mt-1 max-w-[16rem] text-[11px] text-rose-700">{failureText}</p>
                      ) : null}
                    </td>
                    <td className="px-4 py-3.5 text-xs tabular-nums text-slate-500">
                      {formatDateTime(doc.uploadedAt)}
                    </td>
                    <td className="px-4 py-3.5">
                      {confirming ? (
                        <div className="flex flex-col items-end gap-1.5">
                          <p className="max-w-[14rem] text-right text-[11px] text-slate-600">
                            {doc.lessonId
                              ? 'Chỉ xóa dữ liệu AI; tệp của bài học được giữ lại.'
                              : 'Xóa tài liệu và tệp PDF đã tải lên?'}
                          </p>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => {
                                setConfirmId(null);
                                onDelete(doc);
                              }}
                              className="rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-60"
                            >
                              Xác nhận xóa
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmId(null)}
                              className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                            >
                              Hủy
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            disabled={active || busy}
                            title={active ? 'Tài liệu đang được xử lý' : undefined}
                            onClick={() => onReingest(doc)}
                            className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            Nạp lại
                          </button>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => setConfirmId(doc.id)}
                            className="rounded-lg border border-rose-200 px-2.5 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            Xóa
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
