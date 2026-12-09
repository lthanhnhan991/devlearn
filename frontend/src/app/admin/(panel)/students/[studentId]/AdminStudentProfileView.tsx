'use client';

import { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/features/auth/auth-context';
import {
  getAdminStudentProfile,
  getCourseStudentProfile,
  updateAdminUser,
} from '@/services';
import type {
  StudentProfileDto,
  StudentProfileActivityDto,
  LearningStatus,
} from '@/types';
import { LABELS } from '@/types';
import { ApiError } from '@/lib/api-error';
import { getAdminUserErrorMessage } from '@/features/admin/staff-errors';
import { ErrorState } from '@/components/ui/ErrorState';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';
import {
  ResetPasswordDialog,
  type ResetPasswordTarget,
} from '@/components/admin/ResetPasswordDialog';
import { buttonStyles } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

const LEARNING_STATUS_STYLE: Record<LearningStatus, string> = {
  COMPLETED: 'bg-[#DCFCE7] text-emerald-800',
  IN_PROGRESS: 'bg-blue-50 text-admin-primary',
  INACTIVE: 'bg-[#FEF3C7] text-amber-800',
  NOT_STARTED: 'bg-slate-100 text-slate-600',
};

function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 0) return 'SV';
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]![0] ?? ''}${parts[parts.length - 1]![0] ?? ''}`.toUpperCase();
}

function formatDate(iso: string | null): string {
  if (!iso) return '—';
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

function formatActivityText(act: StudentProfileActivityDto): string {
  switch (act.type) {
    case 'LESSON_COMPLETED':
      return `Hoàn thành bài ${act.targetName ?? ''} · ${act.courseTitle}`;
    case 'EXAM_SUBMITTED':
      return `Nộp bài kiểm tra ${act.targetName ?? ''} · ${act.score ?? 0}/10`;
    case 'COURSE_ENROLLED':
      return `Đăng ký khóa ${act.courseTitle}`;
    case 'COURSE_COMPLETED':
      return `Hoàn thành khóa ${act.courseTitle}`;
    case 'AI_QUESTION':
      return `Hỏi Trợ lý AI ở khóa ${act.courseTitle}`;
  }
}

export function AdminStudentProfileView({ studentId }: { studentId: string }) {
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const courseId = searchParams.get('courseId');

  const [profile, setProfile] = useState<StudentProfileDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [showLockConfirm, setShowLockConfirm] = useState(false);
  const [lockBusy, setLockBusy] = useState(false);
  const [lockError, setLockError] = useState<string | null>(null);
  const [resetTarget, setResetTarget] = useState<ResetPasswordTarget | null>(null);

  const fetchProfile = useCallback(async () => {
    if (!user) return;
    try {
      setLoading(true);
      setError(null);
      const data =
        user.role === 'TEACHER' && courseId
          ? await getCourseStudentProfile(courseId, studentId)
          : await getAdminStudentProfile(studentId);
      setProfile(data);
    } catch (err: unknown) {
      setError(
        err instanceof ApiError ? err.message : 'Không thể tải hồ sơ sinh viên.',
      );
    } finally {
      setLoading(false);
    }
  }, [user, courseId, studentId]);

  useEffect(() => {
    void fetchProfile();
  }, [fetchProfile]);

  async function handleToggleStatus() {
    if (!profile || profile.student.status === null) return;
    const nextStatus = profile.student.status === 'ACTIVE' ? 'LOCKED' : 'ACTIVE';
    setLockBusy(true);
    setLockError(null);
    try {
      await updateAdminUser(profile.student.id, { status: nextStatus });
      setShowLockConfirm(false);
      await fetchProfile();
    } catch (err: unknown) {
      setLockError(getAdminUserErrorMessage(err, 'Không thể cập nhật trạng thái tài khoản.'));
    } finally {
      setLockBusy(false);
    }
  }

  if (loading) {
    return (
      <div className="p-8 text-center text-sm text-slate-500">
        Đang tải hồ sơ sinh viên…
      </div>
    );
  }

  if (error || !profile) {
    const backHref = courseId ? `/admin/courses/${courseId}/students` : '/admin/students';
    return (
      <ErrorState
        tone="admin"
        title="Không thể mở hồ sơ sinh viên"
        message={error ?? 'Không tìm thấy thông tin sinh viên.'}
        action={
          <Link href={backHref} className={buttonStyles({ variant: 'admin-outline', size: 'md' })}>
            Quay lại
          </Link>
        }
      />
    );
  }

  const { scope, student, summary, enrollments, examResults, recentActivities } = profile;
  const isAllScope = scope === 'ALL';
  const backHref = courseId ? `/admin/courses/${courseId}/students` : '/admin/students';

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex items-center gap-1.5">
          {courseId ? (
            <>
              <Link href="/admin/courses" className="hover:text-admin-primary">
                Khóa học
              </Link>
              <span>›</span>
              <Link href={`/admin/courses/${courseId}/students`} className="hover:text-admin-primary">
                Sinh viên
              </Link>
            </>
          ) : (
            <Link href="/admin/students" className="hover:text-admin-primary">
              Sinh viên
            </Link>
          )}
          <span>›</span>
          <span className="text-slate-700 font-medium">{student.fullName}</span>
        </nav>

        <Link
          href={backHref}
          className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
        >
          ← Quay lại
        </Link>
      </div>

      {/* Header Card theo ADMIN · 16 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-admin-navy text-lg font-bold text-white">
              {getInitials(student.fullName)}
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl font-bold text-admin-navy">{student.fullName}</h1>
                {isAllScope && student.status && (
                  <span
                    className={cn(
                      'rounded-full px-2.5 py-0.5 text-xs font-semibold',
                      student.status === 'ACTIVE'
                        ? 'bg-[#DCFCE7] text-emerald-800'
                        : 'bg-[#FEF3C7] text-amber-800',
                    )}
                  >
                    {student.status === 'ACTIVE' ? 'Hoạt động' : 'Bị khóa'}
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-600">
                MSSV {student.studentCode ?? '—'}
                {isAllScope && student.email ? ` · ${student.email}` : ''}
              </p>

              {isAllScope && (
                <p className="text-xs text-slate-500">
                  Tạo tài khoản {formatDate(student.createdAt)} · Đăng nhập gần nhất{' '}
                  {student.lastLoginAt ? formatDateTime(student.lastLoginAt) : 'Chưa từng'}
                </p>
              )}
            </div>
          </div>

          {isAllScope && student.email && student.status && (
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  setResetTarget({
                    id: student.id,
                    fullName: student.fullName,
                    email: student.email!,
                  })
                }
                className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
              >
                Đặt lại mật khẩu
              </button>

              {student.status === 'ACTIVE' ? (
                <button
                  type="button"
                  onClick={() => {
                    setLockError(null);
                    setShowLockConfirm(true);
                  }}
                  className="rounded-lg border border-rose-400 px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
                >
                  Khóa tài khoản
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void handleToggleStatus()}
                  className="rounded-lg border border-emerald-500 px-4 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 transition-colors"
                >
                  Mở khóa tài khoản
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 5 StatCards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Khóa đã đăng ký</p>
          <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
            {summary.enrolledCourseCount}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Khóa đã hoàn thành</p>
          <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
            {summary.completedCourseCount}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Bài học đã hoàn thành</p>
          <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
            {summary.completedLessonCount}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Điểm kiểm tra TB</p>
          <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
            {summary.averageExamScore !== null ? `${summary.averageExamScore}/10` : '—'}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Lượt hỏi Trợ lý AI</p>
          <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
            {summary.aiQuestionCount}
          </p>
        </div>
      </div>

      {/* Bảng Khóa học đã đăng ký */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="border-b border-slate-100 px-6 py-4">
          <h2 className="text-sm font-bold text-slate-900">Khóa học đã đăng ký</h2>
        </div>

        {enrollments.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-500">
            Sinh viên chưa đăng ký khóa học nào.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-700">
                <tr>
                  <th className="px-6 py-3">Khóa học</th>
                  <th className="px-6 py-3">Ngày đăng ký</th>
                  <th className="px-6 py-3">Tiến độ</th>
                  <th className="px-6 py-3">Bài hoàn thành</th>
                  <th className="px-6 py-3">Hoạt động gần nhất</th>
                  <th className="px-6 py-3">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {enrollments.map((enr) => {
                  const isHighlighted = courseId === enr.course.id;
                  return (
                    <tr
                      key={enr.course.id}
                      className={cn(
                        'transition-colors',
                        isHighlighted ? 'bg-blue-50/50' : 'hover:bg-slate-50/60',
                      )}
                    >
                      <td className="px-6 py-3.5 font-semibold text-slate-900">
                        {enr.course.title}
                      </td>
                      <td className="px-6 py-3.5 text-xs text-slate-600 tabular-nums">
                        {formatDate(enr.enrolledAt)}
                      </td>
                      <td className="px-6 py-3.5">
                        <div className="flex items-center gap-2 min-w-[120px]">
                          <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full bg-admin-primary"
                              style={{ width: `${enr.progressPercent}%` }}
                            />
                          </div>
                          <span className="text-xs font-semibold text-slate-700 tabular-nums w-9 text-right">
                            {enr.progressPercent}%
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-3.5 text-xs text-slate-700 tabular-nums">
                        {enr.completedLessonCount}/{enr.totalLessonCount}
                      </td>
                      <td className="px-6 py-3.5 text-xs text-slate-500 tabular-nums">
                        {formatDateTime(enr.lastActivityAt)}
                      </td>
                      <td className="px-6 py-3.5">
                        <span
                          className={cn(
                            'inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                            LEARNING_STATUS_STYLE[enr.status],
                          )}
                        >
                          {LABELS.learningStatus[enr.status]}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Bảng Kết quả bài kiểm tra */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="border-b border-slate-100 px-6 py-4">
          <h2 className="text-sm font-bold text-slate-900">Kết quả bài kiểm tra</h2>
        </div>

        {examResults.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-500">
            Sinh viên chưa nộp bài kiểm tra nào.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-700">
                <tr>
                  <th className="px-6 py-3">Khóa học</th>
                  <th className="px-6 py-3">Bài kiểm tra</th>
                  <th className="px-6 py-3">Số lần nộp</th>
                  <th className="px-6 py-3">Điểm cao nhất</th>
                  <th className="px-6 py-3">Kết quả</th>
                  <th className="px-6 py-3">Nộp lần cuối</th>
                  <th className="px-6 py-3 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {examResults.map((res) => (
                  <tr key={res.exam.id} className="hover:bg-slate-50/60">
                    <td className="px-6 py-3.5 text-slate-700">{res.course.title}</td>
                    <td className="px-6 py-3.5 font-medium text-slate-900">{res.exam.title}</td>
                    <td className="px-6 py-3.5 text-xs text-slate-700 tabular-nums">
                      {res.attemptCount}
                    </td>
                    <td className="px-6 py-3.5 font-semibold text-slate-900 tabular-nums">
                      {res.bestScore}/10
                    </td>
                    <td className="px-6 py-3.5">
                      <span
                        className={cn(
                          'inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                          res.passed
                            ? 'bg-[#DCFCE7] text-emerald-800'
                            : 'bg-[#FEF3C7] text-amber-800',
                        )}
                      >
                        {res.passed ? 'Đạt' : 'Chưa đạt'}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-xs text-slate-500 tabular-nums">
                      {formatDateTime(res.lastSubmittedAt)}
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      {res.canReviewAttempts ? (
                        <Link
                          href={`/admin/exam-stats/${res.exam.id}/students/${student.id}`}
                          className="text-xs font-semibold text-admin-primary hover:underline"
                        >
                          Xem chi tiết
                        </Link>
                      ) : (
                        <span className="text-xs text-slate-400">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="border-t border-slate-100 px-6 py-3 text-xs text-slate-500">
          Xem từng câu của một bài làm chỉ dành cho giảng viên phụ trách khóa (F3.5).
        </div>
      </div>

      {/* Hoạt động học tập gần đây */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
        <h2 className="text-sm font-bold text-slate-900">Hoạt động học tập gần đây</h2>

        {recentActivities.length === 0 ? (
          <p className="text-xs text-slate-500">Chưa có hoạt động học tập nào.</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {recentActivities.map((act, idx) => (
              <li key={`${act.type}-${act.occurredAt}-${idx}`} className="py-3 space-y-0.5">
                <p className="text-sm font-medium text-slate-800">{formatActivityText(act)}</p>
                <p className="text-xs text-slate-500 tabular-nums">
                  {formatDateTime(act.occurredAt)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Confirm Khóa tài khoản */}
      {showLockConfirm && (
        <ConfirmDialog
          title="Khóa tài khoản sinh viên"
          confirmLabel="Khóa tài khoản"
          confirmVariant="admin-danger"
          busy={lockBusy}
          error={lockError}
          onConfirm={() => void handleToggleStatus()}
          onCancel={() => setShowLockConfirm(false)}
        >
          <p>
            Bạn có chắc chắn muốn khóa tài khoản{' '}
            <strong className="text-slate-800">{student.fullName}</strong>?
          </p>
          <p>Sinh viên sẽ bị chặn đăng nhập và các phiên hiện tại mất hiệu lực ngay.</p>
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
