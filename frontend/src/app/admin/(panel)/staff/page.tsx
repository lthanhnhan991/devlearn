import { Suspense } from 'react';
import { AdminOnlyGuard } from '@/features/auth/guards';
import { AdminStaffView } from './AdminStaffView';

export const instant = false;

export default function AdminStaffPage() {
  return (
    <AdminOnlyGuard>
      <Suspense
        fallback={<div className="p-8 text-center text-sm text-slate-500">Đang tải danh sách nhân sự…</div>}
      >
        <AdminStaffView />
      </Suspense>
    </AdminOnlyGuard>
  );
}
