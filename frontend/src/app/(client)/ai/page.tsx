import { Suspense } from 'react';
import { AiAssistantView } from '@/components/client/AiAssistantView';

export const instant = false;

export default function AiAssistantPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-6 py-8">
          <div className="rounded-xl border border-slate-200 bg-white p-12 text-center text-slate-400">
            Đang tải Trợ lý AI…
          </div>
        </div>
      }
    >
      <AiAssistantView />
    </Suspense>
  );
}
