'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/features/auth/auth-context';
import { getMyAttempt } from '@/services';
import type { AttemptReviewDto } from '@/types';
import { AttemptReview } from '@/components/client/AttemptReview';

export function AttemptReviewPageClient({ attemptId }: { attemptId: string }) {
  const router = useRouter();
  const { status } = useAuth();
  const [review, setReview] = useState<AttemptReviewDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (status === 'anonymous') {
      router.replace(`/login?next=/my-results/${attemptId}`);
    }
  }, [status, router, attemptId]);

  useEffect(() => {
    if (status !== 'authenticated') return;

    async function load() {
      try {
        setLoading(true);
        setError(null);
        const data = await getMyAttempt(attemptId);
        setReview(data);
      } catch (err: unknown) {
        setError(
          err instanceof Error ? err.message : 'Không thể tải chi tiết bài làm.',
        );
      } finally {
        setLoading(false);
      }
    }
    void load();
  }, [attemptId, status]);

  if (status === 'loading' || status === 'anonymous') {
    return (
      <div className="mx-auto max-w-5xl px-6 py-12 text-center text-slate-400">
        Đang tải thông tin…
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex items-center gap-1.5">
          <Link href="/my-courses" className="hover:text-client-primary transition-colors">
            Khóa học của tôi
          </Link>
          <span>›</span>
          <Link href="/my-results" className="hover:text-client-primary transition-colors">
            Kết quả kiểm tra
          </Link>
          <span>›</span>
          <span className="text-slate-700 font-medium">Xem lại bài làm</span>
        </nav>

        <Link
          href="/my-results"
          className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
        >
          ← Quay lại kết quả kiểm tra
        </Link>
      </div>

      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-400">
          Đang tải chi tiết bài làm…
        </div>
      ) : error || !review ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-8 text-center space-y-3">
          <p className="text-sm font-semibold text-rose-800">
            {error ?? 'Không tìm thấy lượt làm bài.'}
          </p>
          <Link
            href="/my-results"
            className="inline-block rounded-full bg-client-primary px-5 py-2 text-xs font-semibold text-white hover:bg-client-primary-hover"
          >
            Về kết quả kiểm tra
          </Link>
        </div>
      ) : (
        <AttemptReview review={review} />
      )}
    </div>
  );
}
