'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/features/auth/auth-context';
import { getMyExamResults } from '@/services';
import type { ExamResultRowDto } from '@/types';
import { cn } from '@/lib/cn';

function formatSubmittedAt(iso: string): string {
  try {
    return new Intl.DateTimeFormat('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function MyResultsView() {
  const router = useRouter();
  const { status } = useAuth();
  const [rows, setRows] = useState<ExamResultRowDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (status === 'anonymous') {
      router.replace('/login?next=/my-results');
    }
  }, [status, router]);

  useEffect(() => {
    if (status !== 'authenticated') return;

    async function load() {
      try {
        setLoading(true);
        setError(null);
        const data = await getMyExamResults();
        setRows(data);
      } catch (err: unknown) {
        setError(
          err instanceof Error ? err.message : 'Không thể tải kết quả kiểm tra.',
        );
      } finally {
        setLoading(false);
      }
    }
    void load();
  }, [status]);

  if (status === 'loading' || status === 'anonymous') {
    return (
      <div className="mx-auto max-w-6xl px-6 py-12 text-center text-slate-400">
        Đang tải thông tin…
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-8 space-y-6">
      {/* Breadcrumb theo CLIENT · 09 */}
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex items-center gap-1.5">
        <Link href="/my-courses" className="hover:text-client-primary transition-colors">
          Khóa học của tôi
        </Link>
        <span>›</span>
        <span className="text-slate-700 font-medium">Kết quả kiểm tra</span>
      </nav>

      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Kết quả kiểm tra của tôi
      </h1>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
        >
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-400">
          Đang tải kết quả kiểm tra…
        </div>
      ) : rows.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-12 text-center space-y-4">
          <p className="text-sm text-slate-500">Bạn chưa hoàn thành bài kiểm tra nào.</p>
          <Link
            href="/my-courses"
            className="inline-block rounded-full bg-client-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-client-primary-hover transition-colors"
          >
            Về khóa học của tôi
          </Link>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-700">
                <tr>
                  <th className="px-5 py-3.5">Khóa học</th>
                  <th className="px-5 py-3.5">Bài kiểm tra</th>
                  <th className="px-5 py-3.5">Lần làm</th>
                  <th className="px-5 py-3.5">Điểm (cao nhất)</th>
                  <th className="px-5 py-3.5">Kết quả</th>
                  <th className="px-5 py-3.5">Nộp lúc</th>
                  <th className="px-5 py-3.5">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((row) => (
                  <tr key={row.exam.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-5 py-4 text-slate-800 font-medium">
                      {row.course.title}
                    </td>
                    <td className="px-5 py-4 text-slate-700">{row.exam.title}</td>
                    <td className="px-5 py-4 text-slate-600 tabular-nums">{row.attemptCount}</td>
                    <td className="px-5 py-4 font-bold text-slate-900 tabular-nums">
                      {row.bestScore}/10
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={cn(
                          'inline-flex rounded-full px-3 py-0.5 text-xs font-semibold',
                          row.passed
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-100 text-amber-800',
                        )}
                      >
                        {row.passed ? 'Đạt' : 'Chưa đạt'}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-500 text-xs tabular-nums">
                      {formatSubmittedAt(row.lastSubmittedAt)}
                    </td>
                    <td className="px-5 py-4">
                      <Link
                        href={`/my-results/${row.bestAttemptId}`}
                        className="text-sm font-medium text-sky-600 hover:underline"
                      >
                        Xem lại
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <p className="text-xs text-slate-500">Bạn chỉ xem được kết quả của chính mình.</p>
    </div>
  );
}
