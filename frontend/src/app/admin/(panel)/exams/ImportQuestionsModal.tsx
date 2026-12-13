'use client';

import { useState, type ChangeEvent } from 'react';
import { importAdminQuestions } from '@/services';
import type {
  ImportMode,
  ImportQuestionsDryRunRes,
  ImportQuestionsExecuteRes,
} from '@/types';
import { ApiError, type ApiErrorDetail } from '@/lib/api-error';
import { buttonStyles } from '@/components/ui/Button';

const SAMPLE_JSON = JSON.stringify(
  {
    questions: [
      {
        content: 'Câu lệnh nào trong Python dùng để định nghĩa hàm?',
        options: [
          { content: 'def', isCorrect: true },
          { content: 'function', isCorrect: false },
          { content: 'func', isCorrect: false },
        ],
      },
      {
        content: 'Kiểu dữ liệu list trong Python có thể thay đổi phần tử sau khi khởi tạo.',
        options: [
          { content: 'Đúng', isCorrect: true },
          { content: 'Sai', isCorrect: false },
        ],
      },
    ],
  },
  null,
  2,
);

export interface ImportQuestionsModalProps {
  open: boolean;
  examId: string;
  examTitle: string;
  currentQuestionCount: number;
  onClose: () => void;
  onImported: (result: ImportQuestionsExecuteRes) => void;
}

export function ImportQuestionsModal({
  open,
  examId,
  examTitle,
  currentQuestionCount,
  onClose,
  onImported,
}: ImportQuestionsModalProps) {
  const [rawJson, setRawJson] = useState('');
  const [mode, setMode] = useState<ImportMode>('append');
  const [confirmReplace, setConfirmReplace] = useState(false);

  const [checking, setChecking] = useState(false);
  const [importing, setImporting] = useState(false);
  const [parseError, setParseError] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<readonly ApiErrorDetail[]>([]);
  const [dryRunResult, setDryRunResult] = useState<ImportQuestionsDryRunRes | null>(null);
  const [copiedSample, setCopiedSample] = useState(false);

  if (!open) return null;

  function parseInput(): unknown | null {
    setParseError(null);
    setValidationErrors([]);
    if (!rawJson.trim()) {
      setParseError('Vui lòng dán nội dung JSON hoặc chọn tệp .json.');
      return null;
    }
    try {
      return JSON.parse(rawJson) as unknown;
    } catch (e) {
      setParseError(
        e instanceof Error
          ? `Lỗi cú pháp JSON: ${e.message}`
          : 'Nội dung JSON không hợp lệ.',
      );
      return null;
    }
  }

  async function handleFileSelect(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1024 * 1024) {
      setParseError('Kích thước tệp vượt quá giới hạn 1 MB.');
      return;
    }
    const text = await file.text();
    setRawJson(text);
    setParseError(null);
    setValidationErrors([]);
    setDryRunResult(null);
  }

  async function handleDryRun() {
    const parsed = parseInput();
    if (parsed === null) return;

    setChecking(true);
    setDryRunResult(null);
    try {
      const res = await importAdminQuestions(examId, {
        mode,
        dryRun: true,
        payload: parsed,
      });
      if ('valid' in res) {
        setDryRunResult(res);
      }
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setParseError(err.message);
        setValidationErrors(err.details);
      } else {
        setParseError(err instanceof Error ? err.message : 'Kiểm tra thất bại.');
      }
    } finally {
      setChecking(false);
    }
  }

  async function handleImport() {
    if (mode === 'replace' && currentQuestionCount > 0 && !confirmReplace) {
      setParseError('Vui lòng xác nhận thay thế toàn bộ câu hỏi hiện tại.');
      return;
    }

    const parsed = parseInput();
    if (parsed === null) return;

    setImporting(true);
    try {
      const res = await importAdminQuestions(examId, {
        mode,
        dryRun: false,
        payload: parsed,
      });
      if ('created' in res) {
        onImported(res);
      }
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        setParseError(err.message);
        setValidationErrors(err.details);
      } else {
        setParseError(err instanceof Error ? err.message : 'Nhập câu hỏi thất bại.');
      }
    } finally {
      setImporting(false);
    }
  }

  async function handleCopySample() {
    try {
      await navigator.clipboard.writeText(SAMPLE_JSON);
      setCopiedSample(true);
      setTimeout(() => setCopiedSample(false), 2000);
    } catch {
      setRawJson(SAMPLE_JSON);
    }
  }

  function handleDownloadSample() {
    const blob = new Blob([SAMPLE_JSON], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'devlearn-questions-sample.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Import câu hỏi bằng JSON"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
    >
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Import câu hỏi bằng JSON</h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Nhập vào bài «{examTitle}» (hiện có {currentQuestionCount} câu). Tối đa 200 câu / 1 MB, xử lý tất cả-hoặc-không.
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
        <div className="flex-1 overflow-y-auto px-6 py-5">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left: JSON editor + sample */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">Dán JSON</span>
                <label className="cursor-pointer rounded-lg border border-admin-primary/40 bg-admin-primary/5 px-3 py-1 text-xs font-semibold text-admin-primary hover:bg-admin-primary/10">
                  Chọn tệp .json
                  <input
                    type="file"
                    accept=".json,application/json"
                    onChange={(e) => void handleFileSelect(e)}
                    className="hidden"
                  />
                </label>
              </div>

              <textarea
                rows={10}
                value={rawJson}
                onChange={(e) => {
                  setRawJson(e.target.value);
                  setDryRunResult(null);
                }}
                placeholder='{ "questions": [ ... ] }'
                className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3 font-mono text-xs text-slate-100 outline-none focus:ring-2 focus:ring-admin-primary/30"
              />

              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-700">Mẫu chuẩn</p>
                <pre className="max-h-40 overflow-auto rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-[11px] text-slate-700">
                  {SAMPLE_JSON}
                </pre>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void handleCopySample()}
                    className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
                  >
                    {copiedSample ? 'Đã sao chép!' : 'Sao chép mẫu'}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadSample}
                    className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
                  >
                    Tải mẫu (.json)
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Mode + Validation result */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                <p className="text-xs font-semibold text-slate-700">Chế độ nhập</p>
                <label className="flex items-start gap-2 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="radio"
                    name="import-mode"
                    checked={mode === 'append'}
                    onChange={() => {
                      setMode('append');
                      setConfirmReplace(false);
                      setDryRunResult(null);
                    }}
                    className="mt-0.5 accent-admin-primary"
                  />
                  <span>
                    <strong>Thêm vào cuối</strong> — giữ nguyên {currentQuestionCount} câu hiện tại, nối tiếp phía sau.
                  </span>
                </label>
                <label className="flex items-start gap-2 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="radio"
                    name="import-mode"
                    checked={mode === 'replace'}
                    onChange={() => {
                      setMode('replace');
                      setDryRunResult(null);
                    }}
                    className="mt-0.5 accent-admin-primary"
                  />
                  <span>
                    <strong>Thay thế toàn bộ</strong> — gỡ/xóa các câu hiện tại (câu đã có lượt nộp vẫn giữ trong lịch sử) và thay bằng danh sách mới.
                  </span>
                </label>

                {mode === 'replace' && currentQuestionCount > 0 && (
                  <label className="flex items-start gap-2 rounded-lg border border-amber-300 bg-amber-50 p-2.5 text-xs text-amber-900 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={confirmReplace}
                      onChange={(e) => setConfirmReplace(e.target.checked)}
                      className="mt-0.5 accent-amber-600"
                    />
                    <span>
                      Tôi hiểu thao tác này sẽ thay thế toàn bộ {currentQuestionCount} câu đang hoạt động.
                    </span>
                  </label>
                )}
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-slate-800">Kết quả kiểm tra</h3>
                  <button
                    type="button"
                    disabled={checking || importing}
                    onClick={() => void handleDryRun()}
                    className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
                  >
                    {checking ? 'Đang kiểm…' : 'Kiểm tra'}
                  </button>
                </div>

                {parseError && (
                  <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800 space-y-2">
                    <p className="font-semibold">{parseError}</p>
                    {validationErrors.length > 0 && (
                      <ul className="max-h-48 overflow-y-auto space-y-1">
                        {validationErrors.map((err, idx) => (
                          <li key={idx} className="rounded bg-white/80 px-2 py-1 border border-rose-200/70">
                            {err.code && (
                              <span className="mr-1.5 font-mono text-[10px] font-bold text-rose-700">
                                [{err.code}]
                              </span>
                            )}
                            <span>{err.message}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {dryRunResult && (
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900 space-y-1.5">
                    <p className="font-semibold">
                      Hợp lệ: {dryRunResult.questionCount} câu sẵn sàng nhập.
                    </p>
                    {mode === 'replace' && (
                      <p>
                        Sẽ gỡ mềm {dryRunResult.wouldRetire} câu (đã phơi bày) và xóa {dryRunResult.wouldDelete} câu (chưa phơi bày).
                      </p>
                    )}
                    {dryRunResult.warnings.length > 0 && (
                      <div className="mt-2 rounded border border-amber-200 bg-amber-50 p-2 text-amber-900">
                        <p className="font-semibold">Cảnh báo ({dryRunResult.warnings.length}):</p>
                        <ul className="list-disc pl-4 space-y-0.5 mt-1">
                          {dryRunResult.warnings.map((w, i) => (
                            <li key={i}>{w.message}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {!parseError && !dryRunResult && (
                  <p className="text-xs text-slate-500">
                    Bấm <strong>Kiểm tra</strong> để xác thực dữ liệu trước khi nhập (không ghi vào cơ sở dữ liệu).
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2.5 border-t border-slate-200 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            disabled={importing}
            className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
          >
            Hủy
          </button>
          <button
            type="button"
            disabled={importing || checking || (mode === 'replace' && currentQuestionCount > 0 && !confirmReplace)}
            onClick={() => void handleImport()}
            className={buttonStyles({ variant: 'admin-primary', size: 'md' })}
          >
            {importing ? 'Đang nhập…' : 'Nhập'}
          </button>
        </div>
      </div>
    </div>
  );
}
