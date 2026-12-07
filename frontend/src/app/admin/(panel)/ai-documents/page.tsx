import { Suspense } from 'react';
import { AiDocumentsManager } from '@/components/admin/AiDocumentsManager';

export const instant = false;

export default function AdminAiDocumentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-admin-navy">Tài liệu AI</h1>
        <p className="mt-1 text-sm text-slate-500">
          Quản lý tài liệu PDF làm nguồn tri thức cho Trợ lý AI của từng khóa học.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="p-8 text-center text-sm text-slate-500">Đang tải danh sách tài liệu AI…</div>
        }
      >
        <AiDocumentsManager />
      </Suspense>
    </div>
  );
}
