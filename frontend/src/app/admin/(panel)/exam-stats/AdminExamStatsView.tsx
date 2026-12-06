'use client';

import { useEffect, useState, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  listAdminCourses,
  listAdminCourseExams,
  getAdminExamStats,
} from '@/services';
import type {
  AdminCourseRowDto,
  AdminExamRowDto,
  ExamStatsDto,
} from '@/types';
import { ApiError } from '@/lib/api-error';
import { ErrorState } from '@/components/ui/ErrorState';
import { cn } from '@/lib/cn';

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

export function AdminExamStatsView() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialCourseId = searchParams.get('courseId');
  const initialExamId = searchParams.get('examId');

  const [courses, setCourses] = useState<AdminCourseRowDto[]>([]);
  const [selectedCourseId, setSelectedCourseId] = useState<string>(initialCourseId ?? '');
  const [exams, setExams] = useState<AdminExamRowDto[]>([]);
  const [selectedExamId, setSelectedExamId] = useState<string>(initialExamId ?? '');

  const [stats, setStats] = useState<ExamStatsDto | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [loadingCourses, setLoadingCourses] = useState(true);
  const [loadingStats, setLoadingStats] = useState(false);
  const [forbiddenError, setForbiddenError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // 1. Load courses
  useEffect(() => {
    async function loadCourses() {
      try {
        setLoadingCourses(true);
        const res = await listAdminCourses({ page: 1, pageSize: 100, sort: 'newest' });
        const list = res.data ?? [];
        setCourses(list);
        if (!selectedCourseId && list.length > 0 && list[0]) {
          setSelectedCourseId(list[0].id);
        }
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Không thể tải danh sách khóa học.');
      } finally {
        setLoadingCourses(false);
      }
    }
    void loadCourses();
  }, [selectedCourseId]);

  // 2. Load exams when course changes
  useEffect(() => {
    if (!selectedCourseId) return;

    async function loadExams() {
      try {
        setForbiddenError(null);
        setError(null);
        const list = await listAdminCourseExams(selectedCourseId);
        setExams(list);

        if (initialExamId && list.some((e) => e.id === initialExamId)) {
          setSelectedExamId(initialExamId);
        } else if (list.length > 0 && list[0]) {
          setSelectedExamId(list[0].id);
        } else {
          setSelectedExamId('');
          setStats(null);
        }
      } catch (err: unknown) {
        if (err instanceof ApiError && err.status === 403) {
          setForbiddenError(err.message);
        } else {
          setError(err instanceof Error ? err.message : 'Không thể tải danh sách bài kiểm tra.');
        }
      }
    }
    void loadExams();
  }, [selectedCourseId, initialExamId]);

  // 3. Load stats when examId or page changes
  const fetchStats = useCallback(async (examId: string, targetPage: number) => {
    if (!examId) return;
    try {
      setLoadingStats(true);
      setForbiddenError(null);
      setError(null);
      const res = await getAdminExamStats(examId, {
        page: targetPage,
        pageSize: 50,
        sort: 'lastSubmittedAt',
      });
      setStats(res.data);
      setTotalPages(res.meta.totalPages);
    } catch (err: unknown) {
      if (err instanceof ApiError && err.status === 403) {
        setForbiddenError(err.message);
        setStats(null);
      } else {
        setError(err instanceof Error ? err.message : 'Không thể tải thống kê bài kiểm tra.');
      }
    } finally {
      setLoadingStats(false);
    }
  }, []);

  useEffect(() => {
    if (selectedExamId) {
      void fetchStats(selectedExamId, page);
    }
  }, [selectedExamId, page, fetchStats]);

  function handleCourseChange(newCourseId: string) {
    setSelectedCourseId(newCourseId);
    setSelectedExamId('');
    setPage(1);
    router.replace(`/admin/exam-stats?courseId=${newCourseId}`);
  }

  function handleExamChange(newExamId: string) {
    setSelectedExamId(newExamId);
    setPage(1);
    router.replace(`/admin/exam-stats?courseId=${selectedCourseId}&examId=${newExamId}`);
  }

  if (loadingCourses) {
    return (
      <div className="p-8 text-center text-sm text-slate-500">
        Đang tải danh sách khóa học…
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* InfoBanner theo ADMIN · 07 */}
      <div className="inline-flex items-center rounded-lg border border-blue-200 bg-blue-50/70 px-3.5 py-2 text-xs font-medium text-blue-900">
        Quản lý nội dung hiển thị ở CLIENT · Kết quả kiểm tra của tôi
      </div>

      <h1 className="text-2xl font-bold tracking-tight text-admin-navy">
        Thống kê bài kiểm tra
      </h1>

      {/* 2 Selects: Khóa học -> Bài kiểm tra */}
      <div className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Khóa học
          </label>
          <select
            value={selectedCourseId}
            onChange={(e) => handleCourseChange(e.target.value)}
            className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800 focus-visible:border-admin-primary focus-visible:outline-none"
          >
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Bài kiểm tra
          </label>
          <select
            value={selectedExamId}
            onChange={(e) => handleExamChange(e.target.value)}
            disabled={exams.length === 0}
            className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800 disabled:bg-slate-50 focus-visible:border-admin-primary focus-visible:outline-none"
          >
            {exams.length === 0 ? (
              <option value="">Chưa có bài kiểm tra</option>
            ) : (
              exams.map((ex) => (
                <option key={ex.id} value={ex.id}>
                  {ex.title}
                </option>
              ))
            )}
          </select>
        </div>
      </div>

      {forbiddenError ? (
        <ErrorState
          tone="admin"
          title="Không có quyền xem thống kê"
          message={forbiddenError}
        />
      ) : error ? (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
          {error}
        </div>
      ) : loadingStats ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-400">
          Đang tải số liệu thống kê…
        </div>
      ) : stats ? (
        <>
          {/* 4 StatCard */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <p className="text-xs font-medium text-slate-500">Đã đăng ký khóa học</p>
              <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
                {stats.summary.enrolledCount}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <p className="text-xs font-medium text-slate-500">Đã nộp bài</p>
              <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
                {stats.summary.submittedCount}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <p className="text-xs font-medium text-slate-500">Tỷ lệ hoàn thành</p>
              <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
                {stats.summary.completionRate}%
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <p className="text-xs font-medium text-slate-500">Điểm trung bình</p>
              <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
                {stats.summary.averageScore !== null ? stats.summary.averageScore : '—'}
              </p>
            </div>
          </div>

          {/* Thanh tỷ lệ hoàn thành + công thức */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
            <h2 className="text-sm font-bold text-slate-900">Tỷ lệ hoàn thành</h2>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-admin-primary transition-all duration-300"
                style={{ width: `${Math.min(100, stats.summary.completionRate)}%` }}
              />
            </div>
            <p className="text-xs text-slate-500">
              = số sinh viên đã nộp bài ÷ số sinh viên đã đăng ký khóa học × 100%
            </p>
          </div>

          {/* Bảng Sinh viên đã làm bài */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            <div className="border-b border-slate-100 px-5 py-4">
              <h2 className="text-sm font-bold text-slate-900">Sinh viên đã làm bài</h2>
            </div>

            {stats.students.length === 0 ? (
              <div className="p-10 text-center text-sm text-slate-500">
                Chưa có sinh viên nào nộp bài kiểm tra này.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-700">
                    <tr>
                      <th className="px-5 py-3">MSSV</th>
                      <th className="px-5 py-3">Họ tên</th>
                      <th className="px-5 py-3">Số lần nộp</th>
                      <th className="px-5 py-3">Điểm cao nhất</th>
                      <th className="px-5 py-3">Nộp lần cuối</th>
                      <th className="px-5 py-3">Kết quả</th>
                      <th className="px-5 py-3">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {stats.students.map((st) => (
                      <tr key={st.studentId} className="hover:bg-slate-50/60 transition-colors">
                        <td className="px-5 py-3.5 text-slate-700 font-mono text-xs">
                          {st.studentCode ?? '—'}
                        </td>
                        <td className="px-5 py-3.5 font-medium text-slate-900">
                          {st.fullName}
                        </td>
                        <td className="px-5 py-3.5 text-slate-700 tabular-nums">
                          {st.attemptCount}
                        </td>
                        <td className="px-5 py-3.5 font-semibold text-slate-900 tabular-nums">
                          {st.bestScore}/10
                        </td>
                        <td className="px-5 py-3.5 text-xs text-slate-500 tabular-nums">
                          {formatDateTime(st.lastSubmittedAt)}
                        </td>
                        <td className="px-5 py-3.5">
                          <span
                            className={cn(
                              'inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold',
                              st.passed
                                ? 'bg-[#DCFCE7] text-emerald-800'
                                : 'bg-[#FEF3C7] text-amber-800',
                            )}
                          >
                            {st.passed ? 'Đạt' : 'Chưa đạt'}
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <Link
                            href={`/admin/exam-stats/${selectedExamId}/students/${st.studentId}`}
                            className="text-xs font-semibold text-admin-primary hover:underline"
                          >
                            Xem chi tiết
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex items-center justify-end gap-2 border-t border-slate-100 px-5 py-3 text-xs">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="rounded-lg border border-slate-200 px-3 py-1 disabled:opacity-50"
                >
                  Trước
                </button>
                <span className="text-slate-600">
                  Trang {page} / {totalPages}
                </span>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="rounded-lg border border-slate-200 px-3 py-1 disabled:opacity-50"
                >
                  Sau
                </button>
              </div>
            )}
          </div>

          <p className="text-xs text-slate-500">
            Chỉ giảng viên phụ trách khóa học xem được. Quản trị viên xem số liệu tổng hợp ở Dashboard.
          </p>
        </>
      ) : null}
    </div>
  );
}
