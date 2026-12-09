'use client';

import { useEffect, useState, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  listAdminCourseStudents,
  exportAdminCourseStudentsCsv,
} from '@/services';
import type { CourseStudentRowDto, LearningStatus } from '@/types';
import { LEARNING_STATUSES, LABELS, INACTIVE_DAYS } from '@/types';
import { ApiError } from '@/lib/api-error';
import { buttonStyles } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

const STATUS_STYLE: Record<LearningStatus, string> = {
  COMPLETED: 'bg-[#DCFCE7] text-emerald-800',
  IN_PROGRESS: 'bg-blue-50 text-admin-primary',
  INACTIVE: 'bg-[#FEF3C7] text-amber-800',
  NOT_STARTED: 'bg-slate-100 text-slate-600',
};

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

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

export function CourseStudentsTab({ courseId }: { courseId: string }) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialQ = searchParams.get('q') ?? '';
  const initialStatus = (searchParams.get('status') ?? '') as LearningStatus | '';
  const initialPage = Number(searchParams.get('page') ?? '1') || 1;

  const [qInput, setQInput] = useState(initialQ);
  const [debouncedQ, setDebouncedQ] = useState(initialQ);
  const [statusFilter, setStatusFilter] = useState<LearningStatus | ''>(initialStatus);
  const [page, setPage] = useState(initialPage);

  const [students, setStudents] = useState<CourseStudentRowDto[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Debounce search input
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQ(qInput);
      setPage(1);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [qInput]);

  // Sync URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (debouncedQ.trim()) params.set('q', debouncedQ.trim());
    if (statusFilter) params.set('status', statusFilter);
    if (page > 1) params.set('page', String(page));
    const qs = params.toString();
    router.replace(
      qs
        ? `/admin/courses/${courseId}/students?${qs}`
        : `/admin/courses/${courseId}/students`,
    );
  }, [courseId, debouncedQ, statusFilter, page, router]);

  const fetchStudents = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await listAdminCourseStudents(courseId, {
        q: debouncedQ.trim() || undefined,
        status: statusFilter || undefined,
        page,
        pageSize: 20,
        sort: 'enrolledAt',
      });
      setStudents(res.data);
      setTotal(res.meta.total);
      setTotalPages(res.meta.totalPages);
    } catch (err: unknown) {
      setError(
        err instanceof ApiError
          ? err.message
          : 'Không thể tải danh sách sinh viên.',
      );
    } finally {
      setLoading(false);
    }
  }, [courseId, debouncedQ, statusFilter, page]);

  useEffect(() => {
    void fetchStudents();
  }, [fetchStudents]);

  async function handleExportCsv() {
    try {
      setExporting(true);
      setError(null);
      await exportAdminCourseStudentsCsv(courseId, {
        q: debouncedQ.trim() || undefined,
        status: statusFilter || undefined,
      });
    } catch (err: unknown) {
      setError(
        err instanceof ApiError
          ? err.message
          : 'Không thể xuất bảng điểm CSV.',
      );
    } finally {
      setExporting(false);
    }
  }

  const startRow = total === 0 ? 0 : (page - 1) * 20 + 1;
  const endRow = Math.min(total, page * 20);

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="search"
            placeholder="Tìm theo MSSV hoặc họ tên"
            value={qInput}
            onChange={(e) => setQInput(e.target.value)}
            className="h-10 w-64 rounded-lg border border-slate-300 px-3.5 text-sm placeholder:text-slate-400 focus-visible:border-admin-primary focus-visible:outline-none"
          />

          <select
            aria-label="Lọc trạng thái học tập"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as LearningStatus | '');
              setPage(1);
            }}
            className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 focus-visible:border-admin-primary focus-visible:outline-none"
          >
            <option value="">Tất cả trạng thái</option>
            {LEARNING_STATUSES.map((st) => (
              <option key={st} value={st}>
                {LABELS.learningStatus[st]}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          disabled={exporting}
          onClick={() => void handleExportCsv()}
          className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
        >
          {exporting ? 'Đang xuất CSV…' : 'Xuất bảng điểm (CSV)'}
        </button>
      </div>

      {error && (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800">
          {error}
        </div>
      )}

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-700">
              <tr>
                <th className="px-4 py-3">MSSV</th>
                <th className="px-4 py-3">Họ tên</th>
                <th className="px-4 py-3">Ngày đăng ký</th>
                <th className="px-4 py-3">Tiến độ</th>
                <th className="px-4 py-3">Bài hoàn thành</th>
                <th className="px-4 py-3">Điểm kiểm tra TB</th>
                <th className="px-4 py-3">Hoạt động gần nhất</th>
                <th className="px-4 py-3">Trạng thái</th>
                <th className="px-4 py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={9} className="p-8 text-center text-xs text-slate-400">
                    Đang tải danh sách sinh viên…
                  </td>
                </tr>
              ) : students.length === 0 ? (
                <tr>
                  <td colSpan={9} className="p-8 text-center text-xs text-slate-500">
                    Không có sinh viên nào phù hợp.
                  </td>
                </tr>
              ) : (
                students.map((st) => (
                  <tr key={st.studentId} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-4 py-3.5 font-mono text-xs text-slate-700">
                      {st.studentCode ?? '—'}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-slate-900">
                      {st.fullName}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600 tabular-nums">
                      {formatDate(st.enrolledAt)}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2 min-w-[120px]">
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-admin-primary"
                            style={{ width: `${st.progressPercent}%` }}
                          />
                        </div>
                        <span className="text-xs font-semibold text-slate-700 tabular-nums w-9 text-right">
                          {st.progressPercent}%
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-700 tabular-nums">
                      {st.completedLessonCount}/{st.totalLessonCount}
                    </td>
                    <td className="px-4 py-3.5 text-xs font-semibold text-slate-900 tabular-nums">
                      {st.averageExamScore !== null ? `${st.averageExamScore}/10` : '—'}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-500 tabular-nums">
                      {st.lastActivityAt ? formatDateTime(st.lastActivityAt) : '—'}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={cn(
                          'inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                          STATUS_STYLE[st.status],
                        )}
                      >
                        {LABELS.learningStatus[st.status]}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <Link
                        href={`/admin/students/${st.studentId}?courseId=${courseId}`}
                        className="text-xs font-semibold text-admin-primary hover:underline"
                      >
                        Xem hồ sơ
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-4 py-3 text-xs text-slate-500">
          <span>
            Hiển thị {startRow}–{endRow} / {total} sinh viên
          </span>

          {totalPages > 1 && (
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
          )}
        </div>
      </div>

      {/* Chân trang theo concept-course-student-monitoring §4 */}
      <p className="text-xs text-slate-500">
        Giảng viên chỉ thấy sinh viên của khóa mình phụ trách. &quot;Xem hồ sơ&quot; mở phần học tập của sinh viên trong khóa này. Không hoạt động = không có hoạt động trong {INACTIVE_DAYS} ngày.
      </p>
    </div>
  );
}
