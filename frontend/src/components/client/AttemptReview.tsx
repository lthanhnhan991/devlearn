'use client';

import type { AttemptReviewDto } from '@/types';
import { cn } from '@/lib/cn';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export interface AttemptReviewProps {
  review: AttemptReviewDto;
}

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

export function AttemptReview({ review }: AttemptReviewProps) {
  const { attempt, exam, questions } = review;

  return (
    <div className="space-y-6">
      {/* Summary Header Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">{exam.courseTitle}</p>
            <h2 className="mt-1 text-xl font-bold text-slate-900">{exam.title}</h2>
            <p className="mt-1 text-xs text-slate-500">
              Lần làm {attempt.attemptNo} · Nộp lúc {formatDateTime(attempt.submittedAt)} · Điểm đạt: {exam.passScore}/10
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <div
                className={cn(
                  'text-2xl font-bold',
                  attempt.passed ? 'text-client-primary' : 'text-amber-600',
                )}
              >
                {attempt.score}/10
              </div>
              <p className="text-xs text-slate-500">
                Đúng {attempt.correctCount}/{attempt.totalQuestions} câu
              </p>
            </div>
            <span
              className={cn(
                'rounded-full px-3 py-1 text-xs font-semibold',
                attempt.passed
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-amber-100 text-amber-800',
              )}
            >
              {attempt.passed ? 'Đạt' : 'Chưa đạt'}
            </span>
          </div>
        </div>
      </div>

      {/* Question List */}
      <div className="space-y-4">
        {questions.map((q, qIdx) => {
          const isUnanswered = q.selectedOptionId === null;

          return (
            <div
              key={q.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold text-slate-500">Câu {qIdx + 1}</span>
                  <p className="mt-1 text-base font-semibold text-slate-900">{q.content}</p>
                </div>
                <span
                  className={cn(
                    'shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold',
                    q.isCorrect
                      ? 'bg-[#DCFCE7] text-emerald-800'
                      : isUnanswered
                        ? 'bg-slate-100 text-slate-600'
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
                        'flex items-center justify-between gap-3 rounded-lg border px-4 py-2.5 text-sm',
                        isCorrectOption
                          ? 'border-emerald-400 bg-[#DCFCE7] text-emerald-950 font-medium'
                          : isSelected && !isCorrectOption
                            ? 'border-rose-400 bg-[#FEE2E2] text-rose-950'
                            : 'border-slate-200 bg-white text-slate-700',
                      )}
                    >
                      <span>
                        <strong className="mr-1.5">{letter}.</strong>
                        {opt.content}
                      </span>

                      <span className="shrink-0 text-xs font-semibold">
                        {isCorrectOption && isSelected
                          ? '✓ Bạn chọn (Đúng)'
                          : isCorrectOption
                            ? '✓ Đáp án đúng'
                            : isSelected
                              ? '✕ Lựa chọn của bạn'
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
    </div>
  );
}
