'use client';

import { useId, useRef, useState, type DragEvent } from 'react';
import { cn } from '@/lib/cn';

export interface FileDropzoneProps {
  onSelect: (file: File) => void;
  /** Khóa vùng thả (đang tải lên, chưa chọn khóa học, ...). */
  disabled?: boolean;
  /** Tiến độ tải lên 0–100; có giá trị thì hiện thanh tiến độ. */
  uploadPercent?: number | null;
  /** Lý do đang khóa, hiển thị thay cho hướng dẫn. */
  disabledHint?: string;
}

function isPdf(file: File): boolean {
  return file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
}

/** Vùng chọn/thả một tệp PDF. Chỉ kiểm tra định dạng; giới hạn dung lượng do máy chủ quyết định. */
export function FileDropzone({
  onSelect,
  disabled = false,
  uploadPercent = null,
  disabledHint,
}: FileDropzoneProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  function handleFile(file: File | undefined) {
    if (!file) return;
    if (!isPdf(file)) {
      setLocalError('Chỉ chấp nhận tệp PDF.');
      return;
    }
    setLocalError(null);
    onSelect(file);
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setDragging(false);
    if (disabled) return;
    handleFile(event.dataTransfer.files[0]);
  }

  const uploading = uploadPercent !== null;

  return (
    <div className="space-y-2">
      <label
        htmlFor={inputId}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={cn(
          'flex cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-colors',
          'focus-within:border-admin-primary',
          dragging ? 'border-admin-primary bg-blue-50' : 'border-slate-300 bg-white hover:bg-slate-50',
          disabled && 'cursor-not-allowed opacity-60 hover:bg-white',
        )}
      >
        <span className="text-sm font-semibold text-slate-800">
          {uploading ? 'Đang tải tệp lên…' : 'Kéo thả tệp PDF vào đây hoặc bấm để chọn'}
        </span>
        <span className="text-xs text-slate-500">
          {disabled && disabledHint
            ? disabledHint
            : 'Chỉ nhận PDF có lớp văn bản. Bản quét ảnh sẽ không nạp được.'}
        </span>

        {uploading ? (
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={uploadPercent}
            className="mt-3 h-2 w-full max-w-xs overflow-hidden rounded-full bg-slate-100"
          >
            <div
              className="h-full rounded-full bg-admin-primary transition-[width]"
              style={{ width: `${uploadPercent}%` }}
            />
          </div>
        ) : null}

        <input
          ref={inputRef}
          id={inputId}
          type="file"
          accept="application/pdf,.pdf"
          disabled={disabled}
          className="sr-only"
          onChange={(e) => {
            handleFile(e.target.files?.[0]);
            // cho phép chọn lại cùng một tệp
            if (inputRef.current) inputRef.current.value = '';
          }}
        />
      </label>

      {localError ? (
        <p role="alert" className="text-xs text-rose-700">
          {localError}
        </p>
      ) : null}
    </div>
  );
}
