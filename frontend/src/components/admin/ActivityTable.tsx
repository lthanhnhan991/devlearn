import type { DashboardActivityDto, DashboardActivityType } from '@/types';
import { formatDateTime } from '@/lib/format';

export interface ActivityTableProps {
  rows: DashboardActivityDto[];
}

const ACTION_PREFIX: Record<DashboardActivityType, string> = {
  COURSE_COMPLETED: 'Hoàn thành khóa học',
  EXAM_SUBMITTED: 'Nộp bài kiểm tra',
};

/** Bảng "Hoạt động gần đây" của Dashboard (Người dùng · Hành động · Thời gian). */
export function ActivityTable({ rows }: ActivityTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-slate-200 text-xs font-semibold text-slate-600">
          <tr>
            <th className="px-4 py-3">Người dùng</th>
            <th className="px-4 py-3">Hành động</th>
            <th className="px-4 py-3">Thời gian</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.length === 0 ? (
            <tr>
              <td colSpan={3} className="px-4 py-8 text-center text-xs text-slate-500">
                Chưa có hoạt động nào gần đây.
              </td>
            </tr>
          ) : (
            rows.map((row, index) => (
              <tr key={`${row.type}-${row.userEmail}-${row.occurredAt}-${index}`}>
                <td className="px-4 py-3 text-slate-700">{row.userEmail}</td>
                <td className="px-4 py-3 text-slate-700">
                  {ACTION_PREFIX[row.type]}{' '}
                  <span className="font-semibold text-admin-navy">{row.targetName}</span>
                </td>
                <td className="px-4 py-3 tabular-nums text-slate-500">{formatDateTime(row.occurredAt)}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
