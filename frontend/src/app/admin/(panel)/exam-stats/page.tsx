import { Suspense } from 'react';
import { AdminExamStatsView } from './AdminExamStatsView';

export const instant = false;

export default function AdminExamStatsPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center text-sm text-slate-500">
          Đang tải thống kê bài kiểm tra…
        </div>
      }
    >
      <AdminExamStatsView />
    </Suspense>
  );
}
