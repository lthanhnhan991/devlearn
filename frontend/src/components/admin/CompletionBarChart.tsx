import type { CSSProperties } from 'react';
import type { DashboardCourseCompletionDto } from '@/types';
import { formatNumber, formatPercent } from '@/lib/format';

export interface CompletionBarChartProps {
  items: DashboardCourseCompletionDto[];
}

const GRID_LINES = [100, 75, 50, 25, 0] as const;

/**
 * Biểu đồ cột "Tỷ lệ hoàn thành theo khóa học" bằng CSS thuần (không thêm thư viện).
 * Chiều cao cột đi qua biến CSS `--bar` (giá trị động, coding-standards-frontend).
 */
export function CompletionBarChart({ items }: CompletionBarChartProps) {
  if (items.length === 0) {
    return (
      <p className="py-10 text-center text-sm text-slate-500">
        Chưa có khóa học nào để thống kê.
      </p>
    );
  }

  return (
    <div className="flex gap-3">
      {/* Trục tung */}
      <div
        aria-hidden="true"
        className="mt-6 flex h-56 flex-col justify-between pb-0.5 text-right text-[11px] tabular-nums text-slate-400"
      >
        {GRID_LINES.map((line) => (
          <span key={line}>{line}%</span>
        ))}
      </div>

      <div className="relative min-w-0 flex-1 overflow-x-auto">
        <div className="relative pt-6">
          {/* Đường kẻ ngang */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-6 flex h-56 flex-col justify-between">
            {GRID_LINES.map((line) => (
              <div key={line} className="border-t border-dashed border-slate-200" />
            ))}
          </div>

          <ul role="list" className="relative flex min-w-max items-end gap-4">
            {items.map((item) => {
              const rate = Math.min(100, Math.max(0, item.completionRate));
              const summary = `${item.title}: ${formatPercent(item.completionRate)} (${formatNumber(item.completedCount)}/${formatNumber(item.enrolledCount)} sinh viên hoàn thành)`;
              return (
                <li
                  key={item.courseId}
                  aria-label={summary}
                  title={summary}
                  className="flex w-24 shrink-0 flex-col items-center"
                >
                  <div className="flex h-56 w-full flex-col items-center justify-end">
                    <span className="mb-1 text-xs font-semibold tabular-nums text-admin-navy">
                      {formatPercent(item.completionRate)}
                    </span>
                    <div
                      style={{ '--bar': `${rate}%` } as CSSProperties}
                      className="min-h-0.5 w-9 rounded-t-md bg-admin-primary h-[var(--bar)]"
                    />
                  </div>
                  <span className="mt-2 line-clamp-2 w-full text-center text-xs text-slate-600">
                    {item.title}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
