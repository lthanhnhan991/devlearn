'use client';

import { useState } from 'react';
import { resetAdminUserPassword } from '@/services';
import { getAdminUserErrorMessage } from '@/features/admin/staff-errors';
import { ConfirmDialog } from './ConfirmDialog';
import { TempPasswordModal } from './TempPasswordModal';

export interface ResetPasswordTarget {
  id: string;
  fullName: string;
  email: string;
}

export interface ResetPasswordDialogProps {
  target: ResetPasswordTarget;
  /** Gọi khi hộp thoại kết thúc (hủy hoặc đã xem xong mật khẩu tạm). Cha nên bỏ `target` ngay lúc này. */
  onClose: () => void;
}

/**
 * Luồng đặt lại mật khẩu: xác nhận → gọi API → hiển thị mật khẩu tạm một lần (ADR-020).
 * Dùng chung cho A06 và A15/A16. Cha nên đặt `key={target.id}` và gỡ component khi xong,
 * để mật khẩu tạm bị hủy cùng state của component (không giữ lâu dài).
 */
export function ResetPasswordDialog({ target, onClose }: ResetPasswordDialogProps) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [temporaryPassword, setTemporaryPassword] = useState<string | null>(null);

  async function handleConfirm() {
    setBusy(true);
    setError(null);
    try {
      const result = await resetAdminUserPassword(target.id);
      setTemporaryPassword(result.temporaryPassword);
    } catch (err: unknown) {
      setError(getAdminUserErrorMessage(err, 'Không thể đặt lại mật khẩu. Vui lòng thử lại.'));
    } finally {
      setBusy(false);
    }
  }

  function handleClose() {
    setTemporaryPassword(null);
    onClose();
  }

  if (temporaryPassword !== null) {
    return (
      <TempPasswordModal
        fullName={target.fullName}
        email={target.email}
        password={temporaryPassword}
        onClose={handleClose}
      />
    );
  }

  return (
    <ConfirmDialog
      title="Đặt lại mật khẩu"
      confirmLabel="Đặt lại mật khẩu"
      confirmVariant="admin-danger"
      busy={busy}
      error={error}
      onConfirm={() => void handleConfirm()}
      onCancel={handleClose}
    >
      <p>
        Hệ thống sẽ tạo một mật khẩu tạm cho <strong className="text-slate-800">{target.fullName}</strong>{' '}
        ({target.email}).
      </p>
      <p>
        Mật khẩu cũ và mọi phiên đăng nhập hiện tại của người này sẽ <strong>mất hiệu lực ngay</strong>. Mật khẩu
        tạm chỉ hiển thị một lần.
      </p>
    </ConfirmDialog>
  );
}
