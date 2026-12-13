'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import Link from 'next/link';
import { getExam, getExamQuestions, submitAttempt } from '@/services';
import {
  ERROR_CODES,
  type ExamInfoDto,
  type ExamQuestionsDto,
  type SubmitAttemptResultDto,
} from '@/types';
import { ApiError } from '@/lib/api-error';
import { useExamTimer } from '@/features/exam/useExamTimer';
import { cn } from '@/lib/cn';

const MAX_AUTO_RESUBMIT = 2;

export function ExamView({ examId }: { examId: string }) {
  const [examInfo, setExamInfo] = useState<ExamInfoDto | null>(null);
  const [questionsData, setQuestionsData] = useState<ExamQuestionsDto | null>(null);
  const [expectedQuestionIds, setExpectedQuestionIds] = useState<string[]>([]);
  const [changedQuestionIds, setChangedQuestionIds] = useState<Set<string>>(new Set());
  const [contentChangeBanner, setContentChangeBanner] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<{ code?: string; message: string } | null>(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<SubmitAttemptResultDto | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const answersRef = useRef(answers);
  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  const expectedIdsRef = useRef(expectedQuestionIds);
  useEffect(() => {
    expectedIdsRef.current = expectedQuestionIds;
  }, [expectedQuestionIds]);

  const loadExamData = useCallback(async () => {
    try {
      setLoading(true);
      setLoadError(null);
      const info = await getExam(examId);
      setExamInfo(info);

      if (info.status !== 'OPEN') {
        setLoadError({
          code: 'EXAM_NOT_OPEN',
          message: 'Bài kiểm tra hiện đang đóng, không thể làm bài lúc này.',
        });
        return;
      }

      const qData = await getExamQuestions(examId);
      setQuestionsData(qData);
      const ids = qData.questions.map((q) => q.id);
      setExpectedQuestionIds(ids);
      expectedIdsRef.current = ids;
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setLoadError({ code: err.code, message: err.message });
      } else {
        setLoadError({
          message: err instanceof Error ? err.message : 'Không thể tải bài kiểm tra.',
        });
      }
    } finally {
      setLoading(false);
    }
  }, [examId]);

  useEffect(() => {
    loadExamData();
  }, [loadExamData]);

  const performSubmit = useCallback(
    async (isAutoSubmit = false, retryAttempt = 0) => {
      if ((submitting && retryAttempt === 0) || result) return;
      setSubmitting(true);
      setSubmitError(null);
      setShowConfirmModal(false);

      const currentAnswers = answersRef.current;
      const currentExpectedIds = expectedIdsRef.current;
      const payload = {
        expectedQuestionIds: currentExpectedIds,
        answers: Object.entries(currentAnswers).map(([questionId, optionId]) => ({
          questionId,
          optionId,
        })),
      };

      try {
        const res = await submitAttempt(examId, payload);
        setContentChangeBanner(null);
        setChangedQuestionIds(new Set());
        setResult(res);
        setSubmitting(false);
      } catch (err: unknown) {
        if (err instanceof ApiError && err.code === ERROR_CODES.EXAM_CONTENT_CHANGED) {
          try {
            const freshData = await getExamQuestions(examId);
            const prevIdSet = new Set(currentExpectedIds);
            const newIds = freshData.questions.map((q) => q.id);
            const changedSet = new Set<string>();

            const nextAnswers: Record<string, string> = {};
            for (const q of freshData.questions) {
              if (!prevIdSet.has(q.id)) {
                changedSet.add(q.id);
              }
              const selectedOptId = currentAnswers[q.id];
              if (selectedOptId && q.options.some((o) => o.id === selectedOptId)) {
                nextAnswers[q.id] = selectedOptId;
              }
            }

            setQuestionsData(freshData);
            setExpectedQuestionIds(newIds);
            expectedIdsRef.current = newIds;
            setAnswers(nextAnswers);
            answersRef.current = nextAnswers;
            setChangedQuestionIds(changedSet);
            setCurrentIndex((prev) =>
              freshData.questions.length === 0
                ? 0
                : Math.min(prev, freshData.questions.length - 1),
            );

            if (isAutoSubmit && retryAttempt < MAX_AUTO_RESUBMIT) {
              // Hết giờ: tự nộp lại tối đa 2 lần với expectedQuestionIds mới
              await performSubmit(true, retryAttempt + 1);
              return;
            }

            setContentChangeBanner(
              changedSet.size > 0
                ? `Đề vừa được cập nhật: có ${changedSet.size} câu mới hoặc đã thay đổi. Hãy làm các câu được đánh dấu rồi nộp lại.`
                : 'Đề vừa được cập nhật (một số câu đã được gỡ). Vui lòng kiểm tra lại bài làm rồi nộp lại.',
            );
          } catch {
            setSubmitError('Đề kiểm tra vừa thay đổi nhưng không thể tải lại đề mới. Vui lòng thử lại.');
          } finally {
            setSubmitting(false);
          }
          return;
        }

        const msg =
          err instanceof Error
            ? err.message
            : 'Không thể nộp bài kiểm tra. Vui lòng thử lại.';
        setSubmitError(
          isAutoSubmit
            ? `Hết giờ làm bài nhưng nộp bài gặp lỗi: ${msg}. Đáp án của bạn vẫn được giữ nguyên, vui lòng bấm Nộp bài lại.`
            : `${msg} Đáp án của bạn vẫn được giữ nguyên.`,
        );
        setSubmitting(false);
      }
    },
    [examId, result, submitting],
  );

  const timerEnabled = Boolean(questionsData && !result && !loadError);
  const { formatted: timeFormatted, isWarning, reset: resetTimer } = useExamTimer({
    durationMinutes: questionsData?.durationMinutes ?? examInfo?.durationMinutes ?? 15,
    enabled: timerEnabled,
    onExpire: () => {
      void performSubmit(true, 0);
    },
  });

  // Cảnh báo beforeunload khi đang làm bài chưa nộp
  useEffect(() => {
    if (!timerEnabled) return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [timerEnabled]);

  const handleSelectOption = useCallback(
    (questionId: string, optionId: string) => {
      if (result) return;
      setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
      setChangedQuestionIds((prev) => {
        if (!prev.has(questionId)) return prev;
        const next = new Set(prev);
        next.delete(questionId);
        return next;
      });
    },
    [result],
  );

  // Phím tắt 1..8 để chọn đáp án A..H
  useEffect(() => {
    if (!questionsData || result) return;
    const currentQ = questionsData.questions[currentIndex];
    if (!currentQ) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        if (target.tagName !== 'INPUT' || (target as HTMLInputElement).type !== 'radio') {
          return;
        }
      }
      const num = Number(e.key);
      if (num >= 1 && num <= 8) {
        const opt = currentQ.options[num - 1];
        if (opt) {
          handleSelectOption(currentQ.id, opt.id);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [questionsData, currentIndex, result, handleSelectOption]);

  function handleClickSubmit() {
    if (!questionsData || result || submitting) return;
    const unansweredCount = questionsData.questions.length - Object.keys(answers).length;
    if (unansweredCount > 0) {
      setShowConfirmModal(true);
    } else {
      void performSubmit(false, 0);
    }
  }

  function handleRetake() {
    setAnswers({});
    setCurrentIndex(0);
    setResult(null);
    setSubmitError(null);
    setContentChangeBanner(null);
    setChangedQuestionIds(new Set());
    void loadExamData().then(() => {
      resetTimer(questionsData?.durationMinutes ?? examInfo?.durationMinutes ?? 15);
    });
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-8">
        <div className="rounded-xl border border-slate-200 bg-white px-8 py-6 text-sm text-slate-500 shadow-xs">
          Đang tải đề kiểm tra…
        </div>
      </div>
    );
  }

  if (loadError || !examInfo || !questionsData) {
    const backHref = examInfo?.courseId ? `/courses/${examInfo.courseId}` : '/my-courses';
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs space-y-4">
          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-rose-50 text-rose-600 text-xl">
            !
          </div>
          <h1 className="text-lg font-bold text-slate-900">
            {loadError?.code === 'EXAM_NOT_OPEN'
              ? 'Bài kiểm tra chưa mở'
              : loadError?.code === 'NOT_ENROLLED'
                ? 'Bạn chưa đăng ký khóa học'
                : 'Không thể mở bài kiểm tra'}
          </h1>
          <p className="text-sm text-slate-600">
            {loadError?.message ?? 'Đã xảy ra lỗi khi tải bài kiểm tra.'}
          </p>
          <div className="pt-2">
            <Link
              href={backHref}
              className="inline-flex items-center justify-center rounded-full bg-client-primary px-6 py-2.5 text-sm font-semibold text-white hover:bg-client-primary-hover transition-colors"
            >
              Quay lại
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const questions = questionsData.questions;
  const totalQuestions = questions.length;
  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const unansweredCount = totalQuestions - answeredCount;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header theo CLIENT · 06 Làm bài kiểm tra.png */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-4 min-w-0">
            <Link
              href={`/courses/${examInfo.courseId}`}
              className="text-xl font-bold tracking-tight text-client-primary shrink-0"
            >
              DevLearn
            </Link>
            <h1 className="truncate text-base font-bold text-slate-900">
              {examInfo.title}
            </h1>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div
              className={cn(
                'text-sm font-bold tabular-nums',
                result
                  ? 'text-slate-500'
                  : isWarning
                    ? 'text-rose-600 animate-pulse'
                    : 'text-slate-900',
              )}
              aria-live="polite"
            >
              Còn lại {result ? '00:00' : timeFormatted}
            </div>
            <Link
              href={`/courses/${examInfo.courseId}`}
              className="rounded-full border border-slate-200 px-3.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Thoát
            </Link>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
        {contentChangeBanner && (
          <div
            role="status"
            className="mb-6 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900"
          >
            {contentChangeBanner}
          </div>
        )}

        {submitError && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
          >
            {submitError}
          </div>
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Column (8 cols): Question & Options */}
          <section className="lg:col-span-8 space-y-6">
            {currentQuestion ? (
              <>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-medium text-slate-500">
                      Câu {currentIndex + 1} / {totalQuestions}
                    </p>
                    {changedQuestionIds.has(currentQuestion.id) && (
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                        Mới / Đã sửa
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl font-bold leading-snug text-slate-900">
                    {currentQuestion.content}
                  </h2>
                </div>

                {/* 2–8 OptionRadio cards */}
                <div className="space-y-3" role="radiogroup" aria-label={`Câu hỏi ${currentIndex + 1}`}>
                  {currentQuestion.options.map((opt, oIdx) => {
                    const letter = String.fromCharCode(65 + (opt.position ?? oIdx));
                    const isSelected = answers[currentQuestion.id] === opt.id;

                    return (
                      <label
                        key={opt.id}
                        className={cn(
                          'flex items-center gap-3.5 rounded-xl border px-4 py-3.5 text-sm transition-all',
                          result ? 'cursor-default' : 'cursor-pointer',
                          isSelected
                            ? 'border-client-primary bg-emerald-50/50 text-slate-900 ring-1 ring-client-primary'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50/60',
                        )}
                      >
                        <input
                          type="radio"
                          name={`question-${currentQuestion.id}`}
                          value={opt.id}
                          checked={isSelected}
                          disabled={Boolean(result)}
                          onChange={() => handleSelectOption(currentQuestion.id, opt.id)}
                          className="size-4 accent-client-primary shrink-0"
                        />
                        <span>
                          <span className="font-semibold">Đáp án {letter}:</span> {opt.content}
                        </span>
                      </label>
                    );
                  })}
                </div>

                {/* Navigation & Submit Buttons */}
                <div className="flex items-center justify-between pt-4">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      disabled={currentIndex === 0}
                      onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                      className={cn(
                        'rounded-full border px-6 py-2.5 text-sm font-semibold transition-colors',
                        currentIndex === 0
                          ? 'border-slate-200 text-slate-300 cursor-not-allowed'
                          : 'border-client-primary text-client-primary hover:bg-emerald-50',
                      )}
                    >
                      Câu trước
                    </button>

                    {currentIndex < totalQuestions - 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setCurrentIndex((prev) => Math.min(totalQuestions - 1, prev + 1))
                        }
                        className="rounded-full border border-slate-200 px-6 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                      >
                        Câu tiếp theo
                      </button>
                    )}
                  </div>

                  {!result && (
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={handleClickSubmit}
                      className="rounded-full bg-client-primary px-7 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-client-primary-hover disabled:opacity-60 transition-colors"
                    >
                      {submitting ? 'Đang nộp…' : 'Nộp bài'}
                    </button>
                  )}
                </div>
              </>
            ) : (
              <div className="rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">
                Bài kiểm tra chưa có câu hỏi nào.
              </div>
            )}
          </section>

          {/* Right Column (4 cols): Danh sách câu + Kết quả sau khi nộp */}
          <aside className="lg:col-span-4 space-y-5">
            {/* Danh sách câu */}
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-sm font-bold text-slate-900 mb-4">Danh sách câu</h3>
              <div className="grid grid-cols-6 gap-2">
                {questions.map((q, idx) => {
                  const isCurrent = idx === currentIndex;
                  const isAnswered = Boolean(answers[q.id]);
                  const isChanged = changedQuestionIds.has(q.id);

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={cn(
                        'relative flex h-9 w-full items-center justify-center rounded-lg border text-xs font-semibold transition-colors',
                        isCurrent
                          ? 'border-client-primary bg-client-primary text-white'
                          : isChanged
                            ? 'border-amber-400 bg-amber-50 text-amber-900 ring-1 ring-amber-300'
                            : isAnswered
                              ? 'border-emerald-300 bg-emerald-50 text-client-primary'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
                      )}
                      aria-label={`Câu ${idx + 1}${isChanged ? ' (mới hoặc đã thay đổi)' : isAnswered ? ' (đã trả lời)' : ''}`}
                    >
                      {idx + 1}
                      {isChanged && (
                        <span
                          aria-hidden="true"
                          className="absolute -top-1 -right-1 size-2.5 rounded-full bg-amber-500 ring-2 ring-white"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
              {changedQuestionIds.size > 0 && (
                <p className="mt-3 text-[11px] text-amber-700">
                  ● Chấm vàng: câu mới hoặc vừa cập nhật, cần làm bổ sung.
                </p>
              )}
            </div>

            {/* Kết quả sau khi nộp — chỉ hiện sau khi nộp */}
            {result && (
              <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900">Kết quả sau khi nộp</h3>
                  <span
                    className={cn(
                      'rounded-full px-2.5 py-0.5 text-xs font-semibold',
                      result.passed
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-amber-100 text-amber-800',
                    )}
                  >
                    {result.passed ? 'Đạt' : 'Chưa đạt'}
                  </span>
                </div>

                <div
                  className={cn(
                    'text-3xl font-bold',
                    result.passed ? 'text-client-primary' : 'text-amber-600',
                  )}
                >
                  {result.score}/10
                </div>

                <p className="text-xs text-slate-600">
                  Đúng {result.correctCount}/{result.totalQuestions} câu · Lần làm {result.attemptNo}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href={`/my-results/${result.attemptId}`}
                    className="rounded-full bg-client-primary px-4 py-2 text-xs font-semibold text-white hover:bg-client-primary-hover transition-colors"
                  >
                    Xem lại đáp án
                  </Link>

                  {examInfo.status === 'OPEN' && (
                    <button
                      type="button"
                      onClick={handleRetake}
                      className="rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      Làm lại
                    </button>
                  )}
                </div>
              </div>
            )}
          </aside>
        </div>
      </main>

      {/* Modal xác nhận nộp bài khi còn câu trống */}
      {showConfirmModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Xác nhận nộp bài</h3>
            <p className="text-sm text-slate-600">
              Bạn còn <strong>{unansweredCount} câu</strong> chưa trả lời. Các câu bỏ trống sẽ được tính là sai. Bạn vẫn muốn nộp bài chứ?
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="rounded-full border border-slate-200 px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Làm tiếp
              </button>
              <button
                type="button"
                onClick={() => void performSubmit(false, 0)}
                className="rounded-full bg-client-primary px-5 py-2 text-sm font-semibold text-white hover:bg-client-primary-hover"
              >
                Nộp bài ngay
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
