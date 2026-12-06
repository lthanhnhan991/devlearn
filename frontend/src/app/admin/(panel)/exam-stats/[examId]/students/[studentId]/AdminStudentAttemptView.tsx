'use client';

import { useEffect, useState, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  getAdminStudentExamAttempts,
  getAdminAttemptReview,
} from '@/services';
import type {
  StudentAttemptsDto,
  AdminAttemptReviewDto,
} from '@/types';
import { ApiError } from '@/lib/api-error';
import { ErrorState } from '@/components/ui/ErrorState';
import { cn } from '@/lib/cn';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

function formatDateTime(iso: string): string {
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

export function AdminStudentAttemptView({
  examId,
  studentId,
}: {
  examId: string;
  studentId: string;
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialAttemptId = searchParams.get('attemptId');

  const [attemptsData, setAttemptsData] = useState<StudentAttemptsDto | null>(null);
  const [selectedAttemptId, setSelectedAttemptId] = useState<string>(initialAttemptId ?? '');
  const [review, setReview] = useState<AdminAttemptReviewDto | null>(null);

  const [loadingList, setLoadingList] = useState(true);
  const [loadingReview, setLoadingReview] = useState(false);
  const [forbiddenError, setForbiddenError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // 1. Load attempts of student
  useEffect(() => {
    async function loadAttempts() {
      try {
        setLoadingList(true);
        setForbiddenError(null);
        setError(null);
        const data = await getAdminStudentExamAttempts(examId, studentId);
        setAttemptsData(data);

        const bestAttempt = data.attempts.find((a) => a.isBest) ?? data.attempts[0];
        const targetId =
          initialAttemptId && data.attempts.some((a) => a.id === initialAttemptId)
            ? initialAttemptId
            : bestAttempt?.id ?? '';
        setSelectedAttemptId(targetId);
      } catch (err: unknown) {
        if (err instanceof ApiError && err.status === 403) {
          setForbiddenError(err.message);
        } else {
          setError(err instanceof Error ? err.message : 'Không thể tải danh sách lượt làm bài.');
        }
      } finally {
        setLoadingList(false);
      }
    }
    void loadAttempts();
  }, [examId, studentId, initialAttemptId]);

  // 2. Load selected attempt review
  const fetchReview = useCallback(async (attemptId: string) => {
    if (!attemptId) return;
    try {
      setLoadingReview(true);
      setError(null);
      const data = await getAdminAttemptReview(attemptId);
      setReview(data);
    } catch (err: unknown) {
      if (err instanceof ApiError && err.status === 403) {
        setForbiddenError(err.message);
      } else {
        setError(err instanceof Error ? err.message : 'Không thể tải chi tiết bài làm.');
      }
    } finally {
      setLoadingReview(false);
    }
  }, []);

  useEffect(() => {
    if (selectedAttemptId) {
      void fetchReview(selectedAttemptId);
    }
  }, [selectedAttemptId, fetchReview]);

  function handleSelectAttempt(attemptId: string) {
    setSelectedAttemptId(attemptId);
    router.replace(`/admin/exam-stats/${examId}/students/${studentId}?attemptId=${attemptId}`);
  }

  if (loadingList) {
    return (
      <div className="p-8 text-center text-sm text-slate-500">
        Đang tải thông tin bài làm…
      </div>
    );
  }

  if (forbiddenError) {
    return (
      <ErrorState
        tone="admin"
        title="Không có quyền xem chi tiết bài làm"
        message={forbiddenError}
      />
    );
  }

  if (error || !attemptsData) {
    return (
      <div className="space-y-4">
        <Link
          href={`/admin/exam-stats?examId=${examId}`}
          className="inline-block text-xs font-medium text-slate-600 hover:text-admin-primary"
        >
          ← Danh sách sinh viên
        </Link>
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-800">
          {error ?? 'Không tìm thấy dữ liệu bài làm.'}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        href={`/admin/exam-stats?examId=${examId}`}
        className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-admin-primary"
      >
        ← Danh sách sinh viên
      </Link>

      {/* Header card theo ADMIN · 08 */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-3">
            <div>
              <h1 className="text-2xl font-bold text-admin-navy">
                {attemptsData.student.fullName}
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                MSSV {attemptsData.student.studentCode ?? '—'} · {attemptsData.exam.title}
                {review ? ` · Nộp lúc ${formatDateTime(review.attempt.submittedAt)}` : ''}
              </p>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-700">Lần làm</label>
              <select
                value={selectedAttemptId}
                onChange={(e) => handleSelectAttempt(e.target.value)}
                className="h-9 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-800 focus-visible:border-admin-primary focus-visible:outline-none"
              >
                {attemptsData.attempts.map((a) => (
                  <option key={a.id} value={a.id}>
                    Lần {a.attemptNo}
                    {a.isBest ? ' (điểm cao nhất)' : ''}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {review && (
            <div className="text-right space-y-1">
              <div className="text-2xl font-bold text-slate-900 tabular-nums">
                {review.attempt.score}/10
              </div>
              <div>
                <span
                  className={cn(
                    'inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold',
                    review.attempt.passed
                      ? 'bg-[#DCFCE7] text-emerald-800'
                      : 'bg-[#FEF3C7] text-amber-800',
                  )}
                >
                  {review.attempt.passed ? 'Đạt' : 'Chưa đạt'}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Đúng {review.attempt.correctCount}/{review.attempt.totalQuestions} câu
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Question Review Cards */}
      {loadingReview ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-400">
          Đang tải chi tiết câu trả lời…
        </div>
      ) : review ? (
        <div className="space-y-4">
          {review.questions.map((q, qIdx) => {
            const isUnanswered = q.selectedOptionId === null;

            return (
              <div
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3.5"
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="text-sm font-bold text-slate-900">
                    Câu {qIdx + 1}: {q.content}
                  </p>
                  <span
                    className={cn(
                      'shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                      q.isCorrect
                        ? 'bg-[#DCFCE7] text-emerald-800'
                        : isUnanswered
                          ? 'bg-[#FEF3C7] text-amber-800'
                          : 'bg-[#FEE2E2] text-rose-800',
                    )}
                  >
                    {q.isCorrect ? 'Đúng' : isUnanswered ? 'Chưa trả lời' : 'Sai'}
                  </span>
                </div>

                <div className="space-y-2">
                  {q.options.map((opt, oIdx) => {
                    const letter = OPTION_LETTERS[oIdx] ?? String.fromCharCode(65 + oIdx);
                    const isSelected = q.selectedOptionId === opt.id;
                    const isCorrectOption = opt.isCorrect;

                    return (
                      <div
                        key={opt.id}
                        className={cn(
                          'flex items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-xs',
                          isCorrectOption
                            ? 'border-emerald-300 bg-[#DCFCE7] text-emerald-950 font-medium'
                            : isSelected && !isCorrectOption
                              ? 'border-rose-300 bg-[#FEE2E2] text-rose-950 font-medium'
                              : 'border-slate-200 bg-white text-slate-700',
                        )}
                      >
                        <span>
                          Đáp án {letter}: {opt.content}
                        </span>

                        <span className="shrink-0 font-semibold">
                          {isCorrectOption && isSelected
                            ? 'Đáp án đúng Sinh viên chọn'
                            : isCorrectOption
                              ? 'Đáp án đúng'
                              : isSelected
                                ? 'Sinh viên chọn'
                                : ''}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
