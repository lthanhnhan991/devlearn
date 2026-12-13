'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  OPTION_CONTENT_MAX,
  QUESTION_CONTENT_MAX,
  QUESTION_MAX_OPTIONS,
  QUESTION_MIN_OPTIONS,
  type AdminQuestionDto,
  type QuestionInput,
} from '@/types';
import { ApiError } from '@/lib/api-error';
import { buttonStyles } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

export interface QuestionEditorDrawerProps {
  open: boolean;
  examTitle: string;
  questionNumber: number;
  initialQuestion: AdminQuestionDto | null;
  examHasAttempts: boolean;
  onClose: () => void;
  onSubmit: (input: QuestionInput, saveAndContinue: boolean) => Promise<void>;
}

interface OptionDraft {
  content: string;
  isCorrect: boolean;
}

function createInitialOptions(q: AdminQuestionDto | null): OptionDraft[] {
  if (!q) {
    return [
      { content: '', isCorrect: true },
      { content: '', isCorrect: false },
      { content: '', isCorrect: false },
      { content: '', isCorrect: false },
    ];
  }
  return q.options.map((o) => ({
    content: o.content,
    isCorrect: o.isCorrect,
  }));
}

export function QuestionEditorDrawer({
  open,
  examTitle,
  questionNumber,
  initialQuestion,
  examHasAttempts,
  onClose,
  onSubmit,
}: QuestionEditorDrawerProps) {
  const isEditing = initialQuestion !== null;
  const [content, setContent] = useState('');
  const [options, setOptions] = useState<OptionDraft[]>(() => createInitialOptions(null));
  const [touched, setTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [serverDetails, setServerDetails] = useState<string[]>([]);

  useEffect(() => {
    if (!open) return;
    setContent(initialQuestion?.content ?? '');
    setOptions(createInitialOptions(initialQuestion));
    setTouched(false);
    setSaving(false);
    setServerError(null);
    setServerDetails([]);
  }, [open, initialQuestion]);

  const validation = useMemo(() => {
    const errors: string[] = [];
    const optionErrors: Record<number, string> = {};

    const trimmedContent = content.trim();
    if (!trimmedContent) {
      errors.push('Nội dung câu hỏi không được để trống.');
    } else if (trimmedContent.length > QUESTION_CONTENT_MAX) {
      errors.push(`Nội dung câu hỏi tối đa ${QUESTION_CONTENT_MAX} ký tự.`);
    }

    if (options.length < QUESTION_MIN_OPTIONS) {
      errors.push(`Cần tối thiểu ${QUESTION_MIN_OPTIONS} lựa chọn.`);
    }
    if (options.length > QUESTION_MAX_OPTIONS) {
      errors.push(`Tối đa ${QUESTION_MAX_OPTIONS} lựa chọn.`);
    }

    const correctCount = options.filter((o) => o.isCorrect).length;
    if (correctCount === 0) {
      errors.push('Chưa chọn đáp án đúng.');
    } else if (correctCount > 1) {
      errors.push('Chỉ được chọn 1 đáp án đúng.');
    }

    const seen = new Map<string, number>();
    options.forEach((opt, idx) => {
      const letter = String.fromCharCode(65 + idx);
      const trimmed = opt.content.trim();
      if (!trimmed) {
        const msg = `Lựa chọn ${letter} đang trống`;
        optionErrors[idx] = msg;
        errors.push(msg);
        return;
      }
      if (trimmed.length > OPTION_CONTENT_MAX) {
        const msg = `Lựa chọn ${letter} vượt quá ${OPTION_CONTENT_MAX} ký tự`;
        optionErrors[idx] = msg;
        errors.push(msg);
        return;
      }
      const norm = trimmed.toLowerCase();
      const dupIdx = seen.get(norm);
      if (dupIdx !== undefined) {
        const dupLetter = String.fromCharCode(65 + dupIdx);
        const msg = `Trùng với lựa chọn ${dupLetter}`;
        optionErrors[idx] = msg;
        errors.push(`Lựa chọn ${letter} trùng lựa chọn ${dupLetter}`);
      } else {
        seen.set(norm, idx);
      }
    });

    return { errors, optionErrors };
  }, [content, options]);

  if (!open) return null;

  const canSave = validation.errors.length === 0 && !saving;

  function handleOptionContentChange(index: number, value: string) {
    setTouched(true);
    setOptions((prev) => prev.map((o, idx) => (idx === index ? { ...o, content: value } : o)));
  }

  function handleSelectCorrect(index: number) {
    setTouched(true);
    setOptions((prev) => prev.map((o, idx) => ({ ...o, isCorrect: idx === index })));
  }

  function handleAddOption() {
    if (options.length >= QUESTION_MAX_OPTIONS) return;
    setOptions((prev) => [...prev, { content: '', isCorrect: false }]);
  }

  function handleRemoveOption(index: number) {
    if (options.length <= QUESTION_MIN_OPTIONS) return;
    setTouched(true);
    setOptions((prev) => {
      const next = prev.filter((_, idx) => idx !== index);
      if (!next.some((o) => o.isCorrect) && next[0]) {
        next[0] = { ...next[0], isCorrect: true };
      }
      return next;
    });
  }

  async function submitForm(saveAndContinue: boolean) {
    setTouched(true);
    setServerError(null);
    setServerDetails([]);
    if (validation.errors.length > 0) return;

    setSaving(true);
    try {
      await onSubmit(
        {
          content: content.trim(),
          options: options.map((o) => ({
            content: o.content.trim(),
            isCorrect: o.isCorrect,
          })),
        },
        saveAndContinue,
      );
      if (saveAndContinue) {
        setContent('');
        setOptions(createInitialOptions(null));
        setTouched(false);
      }
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setServerError(err.message);
        setServerDetails(err.details.map((d) => d.message));
      } else {
        setServerError(err instanceof Error ? err.message : 'Không thể lưu câu hỏi.');
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isEditing ? 'Sửa câu hỏi' : 'Thêm câu hỏi'}
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/40"
    >
      <div className="flex h-full w-full max-w-xl flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {isEditing ? `Sửa câu hỏi #${questionNumber}` : 'Thêm câu hỏi'}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              {examTitle} · Câu số {questionNumber}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="rounded-lg border border-slate-200 px-2.5 py-1 text-sm text-slate-500 hover:bg-slate-50"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {isEditing && (initialQuestion.isExposed || examHasAttempts) && (
            <div className="rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2.5 text-xs text-blue-900">
              {initialQuestion.isExposed
                ? 'Câu hỏi này đã có sinh viên nộp bài. Khi lưu, hệ thống sẽ giữ nguyên bản cũ trong lịch sử và tạo phiên bản mới cho các lượt làm sau.'
                : 'Bài kiểm tra đã có lượt nộp. Thay đổi câu hỏi chỉ áp dụng cho lượt làm mới.'}
            </div>
          )}

          {serverError && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800 space-y-1">
              <p className="font-semibold">{serverError}</p>
              {serverDetails.length > 0 && (
                <ul className="list-disc pl-4 space-y-0.5">
                  {serverDetails.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-700">
                Nội dung câu hỏi *
              </label>
              <span className="text-[11px] text-slate-400">
                {content.trim().length}/{QUESTION_CONTENT_MAX}
              </span>
            </div>
            <textarea
              rows={3}
              value={content}
              onChange={(e) => {
                setTouched(true);
                setContent(e.target.value);
              }}
              placeholder="Nhập nội dung câu hỏi..."
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none focus:border-admin-primary focus:ring-2 focus:ring-admin-primary/15"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-700">
                Các lựa chọn * (tối thiểu {QUESTION_MIN_OPTIONS}, tối đa {QUESTION_MAX_OPTIONS})
              </label>
              <span className="text-xs font-semibold text-slate-500">
                {options.length}/{QUESTION_MAX_OPTIONS}
              </span>
            </div>

            <div className="space-y-2.5">
              {options.map((opt, idx) => {
                const letter = String.fromCharCode(65 + idx);
                const optErr = touched ? validation.optionErrors[idx] : undefined;
                const disableRemove = options.length <= QUESTION_MIN_OPTIONS;

                return (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="correct-option-radio"
                        checked={opt.isCorrect}
                        onChange={() => handleSelectCorrect(idx)}
                        aria-label={`Chọn ${letter} là đáp án đúng`}
                        className="size-4 accent-admin-primary shrink-0 cursor-pointer"
                      />
                      <span
                        className={cn(
                          'flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                          opt.isCorrect
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-100 text-slate-600',
                        )}
                      >
                        {letter}
                      </span>
                      <input
                        type="text"
                        value={opt.content}
                        onChange={(e) => handleOptionContentChange(idx, e.target.value)}
                        placeholder={`Lựa chọn ${letter}`}
                        className={cn(
                          'flex-1 rounded-lg border px-3 py-1.5 text-sm text-slate-900 outline-none focus:ring-2',
                          optErr
                            ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/15'
                            : 'border-slate-200 focus:border-admin-primary focus:ring-admin-primary/15',
                        )}
                      />
                      <button
                        type="button"
                        disabled={disableRemove}
                        onClick={() => handleRemoveOption(idx)}
                        title={
                          disableRemove
                            ? `Tối thiểu ${QUESTION_MIN_OPTIONS} lựa chọn`
                            : `Xóa lựa chọn ${letter}`
                        }
                        className={cn(
                          'flex size-8 shrink-0 items-center justify-center rounded-lg border text-sm font-bold transition-colors',
                          disableRemove
                            ? 'border-slate-200 text-slate-300 cursor-not-allowed'
                            : 'border-slate-200 text-slate-600 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700',
                        )}
                      >
                        −
                      </button>
                    </div>
                    {optErr && <p className="pl-14 text-xs text-rose-600">{optErr}</p>}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                disabled={options.length >= QUESTION_MAX_OPTIONS}
                onClick={handleAddOption}
                className={cn(
                  'rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors',
                  options.length >= QUESTION_MAX_OPTIONS
                    ? 'border-slate-200 text-slate-400 cursor-not-allowed'
                    : 'border-admin-primary text-admin-primary hover:bg-admin-primary/5',
                )}
              >
                + Thêm lựa chọn
              </button>
              <span className="text-[11px] text-slate-500">
                {options.length >= QUESTION_MAX_OPTIONS
                  ? `Đã đạt tối đa ${QUESTION_MAX_OPTIONS} lựa chọn`
                  : options.length <= QUESTION_MIN_OPTIONS
                    ? `Tối thiểu ${QUESTION_MIN_OPTIONS} lựa chọn`
                    : 'Chọn đáp án đúng bằng nút tròn bên trái'}
              </span>
            </div>
          </div>

          {touched && validation.errors.length > 0 && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800 space-y-1">
              <p className="font-semibold">
                Cần sửa {validation.errors.length} lỗi trước khi lưu:
              </p>
              <ul className="list-disc pl-4 space-y-0.5">
                {validation.errors.map((err, i) => (
                  <li key={i}>{err}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2.5 border-t border-slate-200 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
          >
            Hủy
          </button>
          {!isEditing && (
            <button
              type="button"
              disabled={!canSave}
              onClick={() => void submitForm(true)}
              className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
            >
              {saving ? 'Đang lưu…' : 'Lưu và thêm câu tiếp'}
            </button>
          )}
          <button
            type="button"
            disabled={!canSave}
            onClick={() => void submitForm(false)}
            className={buttonStyles({ variant: 'admin-primary', size: 'md' })}
          >
            {saving ? 'Đang lưu…' : 'Lưu'}
          </button>
        </div>
      </div>
    </div>
  );
}
