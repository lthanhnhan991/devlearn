'use client';

import type { ReactNode } from 'react';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { AdminDialog } from './AdminDialog';

export interface ConfirmDialogProps {
  title: string;
  children: ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
  confirmVariant?: 'admin-primary' | 'admin-danger';
  /** Đang gọi API: khóa nút và không cho đóng bằng Esc/nền. */
  busy?: boolean;
  /** Lỗi từ lần xác nhận trước (hiển thị trong hộp thoại). */
  error?: string | null;
  onConfirm: () => void;
  onCancel: () => void;
}

/** Hộp thoại xác nhận có trạng thái đang xử lý và lỗi nội tuyến. */
export function ConfirmDialog({
  title,
  children,
  confirmLabel,
  cancelLabel = 'Hủy',
  confirmVariant = 'admin-primary',
  busy = false,
  error = null,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <AdminDialog
      title={title}
      onClose={busy ? undefined : onCancel}
      footer={
        <>
          <Button variant="admin-outline" disabled={busy} onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button variant={confirmVariant} loading={busy} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div className="space-y-3 text-sm text-slate-600">{children}</div>
      {error ? <Alert tone="danger">{error}</Alert> : null}
    </AdminDialog>
  );
}
