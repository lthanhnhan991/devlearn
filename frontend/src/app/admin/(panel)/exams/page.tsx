import { Suspense } from 'react';
import { AdminExamsView } from './AdminExamsView';

export const instant = false;

export default function AdminExamsPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center text-sm text-slate-500">
          Đang tải giao diện quản lý bài kiểm tra…
        </div>
      }
    >
      <AdminExamsView />
    </Suspense>
  );
}
