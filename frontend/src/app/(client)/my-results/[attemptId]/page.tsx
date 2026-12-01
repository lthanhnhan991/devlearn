import { Suspense } from 'react';
import { AttemptReviewPageClient } from './AttemptReviewPageClient';

export const instant = false;

export default async function AttemptReviewPage({
  params,
}: {
  params: Promise<{ attemptId: string }>;
}) {
  const { attemptId } = await params;
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-6 py-8">
          <div className="rounded-xl border border-slate-200 bg-white p-12 text-center text-slate-400">
            Đang tải chi tiết bài làm…
          </div>
        </div>
      }
    >
      <AttemptReviewPageClient attemptId={attemptId} />
    </Suspense>
  );
}
