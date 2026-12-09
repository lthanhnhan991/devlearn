'use client';

import { useEffect, useId, useRef, type ReactNode } from 'react';

export interface AdminDialogProps {
  title: string;
  description?: string;
  /** Có `onClose` thì Esc và bấm nền sẽ đóng hộp thoại; bỏ trống để buộc người dùng dùng nút trong hộp thoại. */
  onClose?: (() => void) | undefined;
  children?: ReactNode;
  footer?: ReactNode;
}

/** Hộp thoại căn giữa của khu quản trị (role="dialog", focus vào hộp thoại khi mở). */
export function AdminDialog({ title, description, onClose, children, footer }: AdminDialogProps) {
  const titleId = useId();
  const descriptionId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    panelRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!onClose) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose?.();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(event) => {
        if (onClose && event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        tabIndex={-1}
        className="w-full max-w-md space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl outline-none"
      >
        <h2 id={titleId} className="text-lg font-bold text-admin-navy">
          {title}
        </h2>
        {description ? (
          <p id={descriptionId} className="text-sm text-slate-600">
            {description}
          </p>
        ) : null}
        {children}
        {footer ? <div className="flex justify-end gap-3 pt-2">{footer}</div> : null}
      </div>
    </div>
  );
}
