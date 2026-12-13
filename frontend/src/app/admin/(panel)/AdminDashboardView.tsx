'use client';

import { ActivityTable } from '@/components/admin/ActivityTable';
import { CompletionBarChart } from '@/components/admin/CompletionBarChart';
import { StatCard } from '@/components/admin/StatCard';
import { ErrorState } from '@/components/ui/ErrorState';
import { Skeleton } from '@/components/ui/Skeleton';
import { useDashboard } from '@/features/admin/useDashboard';
import { formatNumber, formatPercent } from '@/lib/format';
import type { DashboardScope } from '@/types';

const SCOPE_TEXT: Record<DashboardScope, { chip: string; note: string }> = {
  ALL: {
    chip: 'Toàn hệ thống',
    note: 'Số liệu tổng hợp trên tất cả khóa học và tài khoản sinh viên.',
  },
  OWN: {
    chip: 'Khóa học của tôi',
    note: 'Số liệu chỉ tính các khóa học do bạn phụ trách và sinh viên đã ghi danh các khóa đó.',
  },
};

function DashboardSkeleton() {
  return (
    <div role="status" aria-busy="true" className="space-y-6">
      <span className="sr-only">Đang tải dữ liệu Dashboard…</span>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-28" />
        ))}
      </div>
      <Skeleton className="h-80" />
      <Skeleton className="h-64" />
    </div>
  );
}

/** A01 — Dashboard quản trị: ADMIN (scope ALL) và TEACHER (scope OWN). */
export function AdminDashboardView() {
  const { data, status, error, refetch } = useDashboard();

  if (status === 'loading') return <DashboardSkeleton />;

  if (status === 'forbidden') {
    return (
      <ErrorState
        tone="admin"
        title="Không có quyền truy cập"
        message="Tài khoản của bạn không được phép xem Dashboard quản trị."
      />
    );
  }

  if (status === 'error' || data === null) {
    return (
      <ErrorState
        tone="admin"
        message={error ?? 'Không thể tải dữ liệu Dashboard.'}
        onRetry={() => void refetch()}
      />
    );
  }

  const scope = SCOPE_TEXT[data.scope];
  const isAllScope = data.scope === 'ALL';
  const { summary } = data;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-admin-navy">Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500">{scope.note}</p>
        </div>
        <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-admin-primary">
          Phạm vi dữ liệu: {scope.chip}
        </span>
      </div>

      <section aria-label="Số liệu tổng quan" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Sinh viên"
          value={formatNumber(summary.studentCount)}
          hint={isAllScope ? 'Tài khoản sinh viên trong hệ thống' : 'Sinh viên đã ghi danh khóa của bạn'}
        />
        <StatCard
          label="Khóa học"
          value={formatNumber(summary.courseCount)}
          hint={isAllScope ? 'Gồm cả khóa bản nháp' : 'Khóa do bạn phụ trách, gồm cả bản nháp'}
        />
        <StatCard
          label="Tỷ lệ hoàn thành"
          value={formatPercent(summary.completionRate)}
          hint="Ghi danh đã hoàn thành ÷ tổng ghi danh"
        />
        <StatCard
          label="Lượt nộp bài kiểm tra"
          value={formatNumber(summary.attemptCount)}
          hint={isAllScope ? 'Tổng số lượt nộp bài trên toàn hệ thống' : 'Lượt nộp bài kiểm tra của khóa bạn phụ trách'}
        />
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="text-base font-bold text-admin-navy">Tỷ lệ hoàn thành theo khóa học</h2>
        <p className="mb-4 mt-1 text-xs text-slate-500">
          Tối đa 10 khóa có nhiều sinh viên ghi danh nhất. Rê chuột vào cột để xem số sinh viên hoàn thành.
        </p>
        <CompletionBarChart items={data.completionByCourse} />
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="mb-2 text-base font-bold text-admin-navy">Hoạt động gần đây</h2>
        <ActivityTable rows={data.recentActivities} />
      </section>
    </div>
  );
}
