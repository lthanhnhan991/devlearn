import { Suspense } from 'react';
import { MyResultsView } from '@/components/client/MyResultsView';

export const instant = false;

export default function MyResultsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-6 py-8">
          <div className="rounded-xl border border-slate-200 bg-white p-12 text-center text-slate-400">
            Đang tải kết quả kiểm tra…
          </div>
        </div>
      }
    >
      <MyResultsView />
    </Suspense>
  );
}
