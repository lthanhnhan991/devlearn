'use client';

import { useEffect, useState, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  getAdminStudentSummary,
  listAdminStudents,
  exportAdminStudentsCsv,
  listAdminCourses,
  updateAdminUser,
} from '@/services';
import type {
  AdminStudentSummaryDto,
  AdminStudentRowDto,
  AdminCourseRowDto,
} from '@/types';
import { ApiError } from '@/lib/api-error';
import { getAdminUserErrorMessage } from '@/features/admin/staff-errors';
import { AdminPager } from '@/components/admin/AdminPager';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';
import {
  ResetPasswordDialog,
  type ResetPasswordTarget,
} from '@/components/admin/ResetPasswordDialog';
import { buttonStyles } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

function formatDateTime(iso: string | null): string {
  if (!iso) return '—';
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

export function AdminStudentsView() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialQ = searchParams.get('q') ?? '';
  const initialCourseId = searchParams.get('courseId') ?? '';
  const initialStatus = (searchParams.get('status') ?? '') as 'ACTIVE' | 'LOCKED' | '';
  const initialPage = Number(searchParams.get('page') ?? '1') || 1;

  const [qInput, setQInput] = useState(initialQ);
  const [debouncedQ, setDebouncedQ] = useState(initialQ);
  const [courseFilter, setCourseFilter] = useState(initialCourseId);
  const [statusFilter, setStatusFilter] = useState<'ACTIVE' | 'LOCKED' | ''>(initialStatus);
  const [page, setPage] = useState(initialPage);

  const [summary, setSummary] = useState<AdminStudentSummaryDto | null>(null);
  const [courses, setCourses] = useState<AdminCourseRowDto[]>([]);
  const [students, setStudents] = useState<AdminStudentRowDto[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Lock / Unlock state
  const [lockingStudent, setLockingStudent] = useState<AdminStudentRowDto | null>(null);
  const [lockBusy, setLockBusy] = useState(false);
  const [lockError, setLockError] = useState<string | null>(null);

  // Reset password state
  const [resetTarget, setResetTarget] = useState<ResetPasswordTarget | null>(null);

  // Debounce search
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
    if (courseFilter) params.set('courseId', courseFilter);
    if (statusFilter) params.set('status', statusFilter);
    if (page > 1) params.set('page', String(page));
    const qs = params.toString();
    router.replace(qs ? `/admin/students?${qs}` : '/admin/students');
  }, [debouncedQ, courseFilter, statusFilter, page, router]);

  // Load summary & courses
  const fetchMeta = useCallback(async () => {
    try {
      const [sum, courseRes] = await Promise.all([
        getAdminStudentSummary(),
        listAdminCourses({ page: 1, pageSize: 100, sort: 'title' }),
      ]);
      setSummary(sum);
      setCourses(courseRes.data ?? []);
    } catch {
      // ignore meta load error
    }
  }, []);

  useEffect(() => {
    void fetchMeta();
  }, [fetchMeta]);

  const fetchStudents = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await listAdminStudents({
        q: debouncedQ.trim() || undefined,
        courseId: courseFilter || undefined,
        status: statusFilter || undefined,
        page,
        pageSize: 20,
        sort: 'createdAt',
      });
      setStudents(res.data);
      setTotal(res.meta.total);
      setTotalPages(res.meta.totalPages);
    } catch (err: unknown) {
      setError(err instanceof ApiError ? err.message : 'Không thể tải danh sách sinh viên.');
    } finally {
      setLoading(false);
    }
  }, [debouncedQ, courseFilter, statusFilter, page]);

  useEffect(() => {
    void fetchStudents();
  }, [fetchStudents]);

  async function handleExportCsv() {
    try {
      setExporting(true);
      setError(null);
      await exportAdminStudentsCsv({
        q: debouncedQ.trim() || undefined,
        courseId: courseFilter || undefined,
        status: statusFilter || undefined,
      });
    } catch (err: unknown) {
      setError(err instanceof ApiError ? err.message : 'Không thể xuất danh sách CSV.');
    } finally {
      setExporting(false);
    }
  }

  async function handleUnlock(student: AdminStudentRowDto) {
    setError(null);
    try {
      await updateAdminUser(student.id, { status: 'ACTIVE' });
      await Promise.all([fetchStudents(), fetchMeta()]);
    } catch (err: unknown) {
      setError(getAdminUserErrorMessage(err, 'Không thể mở khóa tài khoản.'));
    }
  }

  async function handleConfirmLock() {
    if (!lockingStudent) return;
    setLockBusy(true);
    setLockError(null);
    try {
      await updateAdminUser(lockingStudent.id, { status: 'LOCKED' });
      setLockingStudent(null);
      await Promise.all([fetchStudents(), fetchMeta()]);
    } catch (err: unknown) {
      setLockError(getAdminUserErrorMessage(err, 'Không thể khóa tài khoản.'));
    } finally {
      setLockBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-admin-navy">
          Quản lý sinh viên
        </h1>

        <button
          type="button"
          disabled={exporting}
          onClick={() => void handleExportCsv()}
          className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
        >
          {exporting ? 'Đang xuất CSV…' : 'Xuất danh sách (CSV)'}
        </button>
      </div>

      {/* 4 KPI StatCards theo ADMIN · 15 */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Tổng sinh viên</p>
          <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
            {summary ? summary.totalCount : '—'}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Hoạt động 30 ngày qua</p>
          <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
            {summary ? summary.activeLast30DaysCount : '—'}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Chưa đăng ký khóa nào</p>
          <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
            {summary ? summary.notEnrolledCount : '—'}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Tài khoản bị khóa</p>
          <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
            {summary ? summary.lockedCount : '—'}
          </p>
        </div>
      </div>

      {error && (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800">
          {error}
        </div>
      )}

      {/* Filter + Table Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="search"
            placeholder="Tìm theo họ tên, MSSV hoặc email"
            value={qInput}
            onChange={(e) => setQInput(e.target.value)}
            className="h-10 w-72 rounded-lg border border-slate-300 px-3.5 text-sm placeholder:text-slate-400 focus-visible:border-admin-primary focus-visible:outline-none"
          />

          <select
            aria-label="Lọc theo khóa học"
            value={courseFilter}
            onChange={(e) => {
              setCourseFilter(e.target.value);
              setPage(1);
            }}
            className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 focus-visible:border-admin-primary focus-visible:outline-none"
          >
            <option value="">Tất cả khóa học</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>

          <select
            aria-label="Lọc theo trạng thái tài khoản"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as 'ACTIVE' | 'LOCKED' | '');
              setPage(1);
            }}
            className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 focus-visible:border-admin-primary focus-visible:outline-none"
          >
            <option value="">Tất cả trạng thái</option>
            <option value="ACTIVE">Hoạt động</option>
            <option value="LOCKED">Bị khóa</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-700">
              <tr>
                <th className="px-4 py-3">MSSV</th>
                <th className="px-4 py-3">Họ tên</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Khóa đã đăng ký</th>
                <th className="px-4 py-3">Tiến độ trung bình</th>
                <th className="px-4 py-3">Đăng nhập gần nhất</th>
                <th className="px-4 py-3">Tài khoản</th>
                <th className="px-4 py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-xs text-slate-400">
                    Đang tải danh sách sinh viên…
                  </td>
                </tr>
              ) : students.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-xs text-slate-500">
                    Không có sinh viên nào phù hợp.
                  </td>
                </tr>
              ) : (
                students.map((st) => (
                  <tr key={st.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-4 py-3.5 font-mono text-xs text-slate-700">
                      {st.studentCode ?? '—'}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-slate-900">
                      {st.fullName}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-600">{st.email}</td>
                    <td className="px-4 py-3.5 text-xs text-slate-700 tabular-nums">
                      {st.enrolledCourseCount}
                    </td>
                    <td className="px-4 py-3.5">
                      {st.averageProgress !== null ? (
                        <div className="flex items-center gap-2 min-w-[110px]">
                          <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full bg-admin-primary"
                              style={{ width: `${st.averageProgress}%` }}
                            />
                          </div>
                          <span className="text-xs font-semibold text-slate-700 tabular-nums w-8 text-right">
                            {st.averageProgress}%
                          </span>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-500 tabular-nums">
                      {formatDateTime(st.lastLoginAt)}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={cn(
                          'inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                          st.status === 'ACTIVE'
                            ? 'bg-[#DCFCE7] text-emerald-800'
                            : 'bg-[#FEF3C7] text-amber-800',
                        )}
                      >
                        {st.status === 'ACTIVE' ? 'Hoạt động' : 'Bị khóa'}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2 text-xs font-medium">
                        <Link
                          href={`/admin/students/${st.id}`}
                          className="text-admin-primary hover:underline"
                        >
                          Xem hồ sơ
                        </Link>
                        <span className="text-slate-300">·</span>
                        {st.status === 'ACTIVE' ? (
                          <button
                            type="button"
                            onClick={() => {
                              setLockError(null);
                              setLockingStudent(st);
                            }}
                            className="text-admin-primary hover:underline"
                          >
                            Khóa
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => void handleUnlock(st)}
                            className="text-admin-primary hover:underline"
                          >
                            Mở khóa
                          </button>
                        )}
                        <span className="text-slate-300">·</span>
                        <button
                          type="button"
                          onClick={() =>
                            setResetTarget({
                              id: st.id,
                              fullName: st.fullName,
                              email: st.email,
                            })
                          }
                          className="text-admin-primary hover:underline"
                        >
                          Đặt lại mật khẩu
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <AdminPager
          page={page}
          pageSize={20}
          total={total}
          totalPages={totalPages}
          noun="sinh viên"
          onPageChange={setPage}
        />
      </div>

      {/* Chân trang theo ADMIN · 15 */}
      <p className="text-xs text-slate-500">
        Sinh viên tự đăng ký tài khoản ở khu vực client; Quản trị viên quản lý tại đây. Chỉ Quản trị viên truy cập mục này.
      </p>

      {/* Confirm khóa tài khoản */}
      {lockingStudent && (
        <ConfirmDialog
          title="Khóa tài khoản sinh viên"
          confirmLabel="Khóa tài khoản"
          confirmVariant="admin-danger"
          busy={lockBusy}
          error={lockError}
          onConfirm={() => void handleConfirmLock()}
          onCancel={() => setLockingStudent(null)}
        >
          <p>
            Bạn có chắc chắn muốn khóa tài khoản{' '}
            <strong className="text-slate-800">{lockingStudent.fullName}</strong> (
            {lockingStudent.email})?
          </p>
          <p>
            Sinh viên sẽ bị chặn đăng nhập và các phiên đang hoạt động sẽ mất hiệu lực ngay lập tức.
          </p>
        </ConfirmDialog>
      )}

      {/* Đặt lại mật khẩu */}
      {resetTarget && (
        <ResetPasswordDialog
          key={resetTarget.id}
          target={resetTarget}
          onClose={() => setResetTarget(null)}
        />
      )}
    </div>
  );
}
