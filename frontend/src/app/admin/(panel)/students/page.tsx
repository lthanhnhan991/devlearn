import { Suspense } from 'react';
import { AdminOnlyGuard } from '@/features/auth/guards';
import { AdminStudentsView } from './AdminStudentsView';

export const instant = false;

export default function AdminStudentsPage() {
  return (
    <AdminOnlyGuard>
      <Suspense
        fallback={
          <div className="p-8 text-center text-sm text-slate-500">
            Đang tải danh sách sinh viên…
          </div>
        }
      >
        <AdminStudentsView />
      </Suspense>
    </AdminOnlyGuard>
  );
}
