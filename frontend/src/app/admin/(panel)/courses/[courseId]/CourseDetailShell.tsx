'use client';

import { useEffect, useState, useCallback, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  getAdminCourseOverview,
  updateCourse,
  updateCourseStatus,
  listAdminTopics,
} from '@/services';
import type { AdminCourseOverviewDto, AdminTopicDto, CourseLevel } from '@/types';
import { COURSE_LEVELS, LABELS } from '@/types';
import { ApiError } from '@/lib/api-error';
import { ErrorState } from '@/components/ui/ErrorState';
import { buttonStyles } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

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

export function CourseDetailShell({
  courseId,
  children,
}: {
  courseId: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [overview, setOverview] = useState<AdminCourseOverviewDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [forbiddenError, setForbiddenError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Edit modal state
  const [showEditModal, setShowEditModal] = useState(false);
  const [topics, setTopics] = useState<AdminTopicDto[]>([]);
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editTopicId, setEditTopicId] = useState('');
  const [editLevel, setEditLevel] = useState<CourseLevel>('BEGINNER');
  const [savingEdit, setSavingEdit] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);

  // Status confirm modal
  const [showStatusConfirm, setShowStatusConfirm] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [togglingStatus, setTogglingStatus] = useState(false);

  const fetchOverview = useCallback(async () => {
    try {
      setLoading(true);
      setForbiddenError(null);
      setError(null);
      const data = await getAdminCourseOverview(courseId);
      setOverview(data);
    } catch (err: unknown) {
      if (err instanceof ApiError && err.status === 403) {
        setForbiddenError(err.message);
      } else {
        setError(
          err instanceof Error ? err.message : 'Không thể tải thông tin khóa học.',
        );
      }
    } finally {
      setLoading(false);
    }
  }, [courseId]);

  useEffect(() => {
    void fetchOverview();
  }, [fetchOverview]);

  async function handleOpenEdit() {
    if (!overview) return;
    setEditTitle(overview.course.title);
    setEditDesc(overview.course.description);
    setEditTopicId(overview.course.topic.id);
    setEditLevel(overview.course.level);
    setEditError(null);
    setShowEditModal(true);
    try {
      const topicList = await listAdminTopics({ isActive: true });
      setTopics(topicList);
    } catch {
      // ignore
    }
  }

  async function handleSaveEdit(e: React.FormEvent) {
    e.preventDefault();
    setSavingEdit(true);
    setEditError(null);
    try {
      await updateCourse(courseId, {
        title: editTitle.trim(),
        description: editDesc.trim(),
        topicId: editTopicId,
        level: editLevel,
      });
      setShowEditModal(false);
      await fetchOverview();
    } catch (err: unknown) {
      setEditError(err instanceof ApiError ? err.message : 'Không thể cập nhật khóa học.');
    } finally {
      setSavingEdit(false);
    }
  }

  async function handleConfirmStatusToggle() {
    if (!overview) return;
    const nextStatus = overview.course.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED';
    setTogglingStatus(true);
    setStatusError(null);
    try {
      await updateCourseStatus(courseId, nextStatus);
      setShowStatusConfirm(false);
      await fetchOverview();
    } catch (err: unknown) {
      setStatusError(
        err instanceof ApiError ? err.message : 'Không thể chuyển trạng thái khóa học.',
      );
    } finally {
      setTogglingStatus(false);
    }
  }

  if (loading) {
    return (
      <div className="p-8 text-center text-sm text-slate-500">
        Đang tải thông tin khóa học…
      </div>
    );
  }

  if (forbiddenError) {
    return (
      <ErrorState
        tone="admin"
        title="Không có quyền truy cập"
        message={forbiddenError}
        action={
          <Link
            href="/admin/courses"
            className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
          >
            Về danh sách khóa học
          </Link>
        }
      />
    );
  }

  if (error || !overview) {
    return (
      <ErrorState
        tone="admin"
        title="Không thể tải khóa học"
        message={error ?? 'Không tìm thấy khóa học.'}
        action={
          <Link
            href="/admin/courses"
            className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
          >
            Về danh sách khóa học
          </Link>
        }
      />
    );
  }

  const { course } = overview;
  const isPublished = course.status === 'PUBLISHED';
  const durationHours = (course.totalDurationMinutes / 60).toFixed(1);
  const isStudentsTab = pathname.startsWith(`/admin/courses/${courseId}/students`);

  const tabs = [
    { href: `/admin/courses/${courseId}`, label: 'Tổng quan', exact: true },
    { href: `/admin/courses/${courseId}/content`, label: 'Nội dung', exact: false },
    {
      href: `/admin/courses/${courseId}/students`,
      label: `Sinh viên (${course.enrollmentCount})`,
      exact: false,
    },
    { href: `/admin/courses/${courseId}/exams`, label: 'Bài kiểm tra', exact: false },
    { href: `/admin/courses/${courseId}/ai-documents`, label: 'Tài liệu AI', exact: false },
  ];

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex items-center gap-1.5">
        <Link href="/admin/courses" className="hover:text-admin-primary">
          Khóa học
        </Link>
        <span>›</span>
        <span className="text-slate-700 font-medium">{course.title}</span>
        {isStudentsTab && (
          <>
            <span>›</span>
            <span className="text-slate-700 font-medium">Sinh viên</span>
          </>
        )}
      </nav>

      {/* InfoBanner theo ADMIN · 13 / 14 */}
      <div className="inline-flex items-center rounded-lg border border-blue-200 bg-blue-50/70 px-3.5 py-2 text-xs font-medium text-blue-900">
        {isStudentsTab
          ? 'Quản lý nội dung hiển thị ở CLIENT · Danh sách đăng ký học (Khóa học của tôi)'
          : 'Quản lý nội dung hiển thị ở CLIENT · Chi tiết khóa học (Chi tiết khóa học, Danh mục)'}
      </div>

      {/* Course Header Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-bold text-admin-navy">{course.title}</h1>
              <span
                className={cn(
                  'rounded-full px-2.5 py-0.5 text-xs font-semibold',
                  isPublished
                    ? 'bg-[#DCFCE7] text-emerald-800'
                    : 'bg-[#FEF3C7] text-amber-800',
                )}
              >
                {isPublished ? 'Đã xuất bản' : 'Bản nháp'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <span className="rounded-md bg-blue-50 px-2 py-0.5 font-semibold text-admin-primary">
                {course.topic.name}
              </span>
              <span className="rounded-md bg-slate-100 px-2 py-0.5 font-semibold text-slate-700">
                {LABELS.level[course.level]}
              </span>
              <span>
                GV: {course.teacher.fullName} · {durationHours} giờ · tạo{' '}
                {formatDate(course.createdAt)}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {isPublished ? (
              <Link
                href={`/courses/${courseId}`}
                className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
              >
                Xem ở client
              </Link>
            ) : (
              <button
                type="button"
                disabled
                title="Khóa học đang ở bản nháp, chưa hiển thị ở Client"
                className={cn(
                  buttonStyles({ variant: 'admin-outline', size: 'md' }),
                  'opacity-50 cursor-not-allowed',
                )}
              >
                Xem ở client
              </button>
            )}

            <Link
              href={`/admin/lessons?courseId=${courseId}`}
              className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
            >
              Soạn bài học
            </Link>

            <button
              type="button"
              onClick={() => void handleOpenEdit()}
              className={buttonStyles({ variant: 'admin-primary', size: 'md' })}
            >
              Sửa thông tin
            </button>

            <button
              type="button"
              onClick={() => {
                setStatusError(null);
                setShowStatusConfirm(true);
              }}
              className={cn(
                'rounded-lg border px-4 py-2 text-xs font-semibold transition-colors',
                isPublished
                  ? 'border-rose-400 text-rose-600 hover:bg-rose-50'
                  : 'border-emerald-500 text-emerald-700 hover:bg-emerald-50',
              )}
            >
              {isPublished ? 'Gỡ xuất bản' : 'Xuất bản'}
            </button>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="border-b border-slate-200 flex flex-wrap gap-6">
        {tabs.map((tab) => {
          const active = tab.exact
            ? pathname === tab.href
            : pathname.startsWith(tab.href);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                'pb-3 text-sm font-semibold border-b-2 transition-colors -mb-px',
                active
                  ? 'border-admin-primary text-admin-primary'
                  : 'border-transparent text-slate-500 hover:text-slate-800',
              )}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      {/* Tab Body */}
      <div>{children}</div>

      {/* Modal Sửa thông tin khóa học */}
      {showEditModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
        >
          <form
            onSubmit={handleSaveEdit}
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl space-y-4"
          >
            <h3 className="text-lg font-bold text-admin-navy">Sửa thông tin khóa học</h3>
            {editError && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
                {editError}
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tên khóa học *
              </label>
              <input
                type="text"
                required
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Mô tả *
              </label>
              <textarea
                rows={3}
                required
                value={editDesc}
                onChange={(e) => setEditDesc(e.target.value)}
                className="w-full rounded-lg border border-slate-300 p-2.5 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Chủ đề
                </label>
                <select
                  value={editTopicId}
                  onChange={(e) => setEditTopicId(e.target.value)}
                  className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm"
                >
                  {topics.length === 0 && (
                    <option value={course.topic.id}>{course.topic.name}</option>
                  )}
                  {topics.map((tp) => (
                    <option key={tp.id} value={tp.id}>
                      {tp.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Cấp độ
                </label>
                <select
                  value={editLevel}
                  onChange={(e) => setEditLevel(e.target.value as CourseLevel)}
                  className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm"
                >
                  {COURSE_LEVELS.map((lv) => (
                    <option key={lv} value={lv}>
                      {LABELS.level[lv]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowEditModal(false)}
                className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={savingEdit}
                className={buttonStyles({ variant: 'admin-primary', size: 'md' })}
              >
                {savingEdit ? 'Đang lưu…' : 'Lưu thay đổi'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Confirm Xuất bản / Gỡ xuất bản */}
      {showStatusConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              {isPublished ? 'Gỡ xuất bản khóa học' : 'Xuất bản khóa học'}
            </h3>
            {statusError && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
                {statusError}
              </div>
            )}
            <p className="text-xs text-slate-600">
              {isPublished
                ? 'Khóa học sẽ chuyển về Bản nháp và ẩn khỏi danh mục Client.'
                : 'Khóa học sẽ được công khai cho sinh viên đăng ký học (yêu cầu có ít nhất 1 bài học đã xuất bản).'}
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowStatusConfirm(false)}
                className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
              >
                Hủy
              </button>
              <button
                type="button"
                disabled={togglingStatus}
                onClick={() => void handleConfirmStatusToggle()}
                className={cn(
                  'rounded-lg px-4 py-2 text-xs font-semibold text-white',
                  isPublished
                    ? 'bg-rose-600 hover:bg-rose-700'
                    : 'bg-admin-primary hover:bg-admin-primary/90',
                )}
              >
                {togglingStatus ? 'Đang xử lý…' : 'Xác nhận'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
