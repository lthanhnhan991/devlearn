'use client';

import { useEffect, useRef, useState } from 'react';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { AdminDialog } from './AdminDialog';

export interface TempPasswordModalProps {
  fullName: string;
  email: string;
  /** Mật khẩu tạm — chỉ truyền trong lúc hộp thoại mở; cha phải bỏ giá trị này khi đóng. */
  password: string;
  onClose: () => void;
}

/** Hiển thị mật khẩu tạm MỘT LẦN (G-19). Không đóng bằng Esc/nền để tránh mất mật khẩu do bấm nhầm. */
export function TempPasswordModal({ fullName, email, password, onClose }: TempPasswordModalProps) {
  const [copied, setCopied] = useState<'idle' | 'done' | 'failed'>('idle');
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(password);
      setCopied('done');
    } catch {
      setCopied('failed');
    }
    if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current);
    resetTimerRef.current = window.setTimeout(() => setCopied('idle'), 2500);
  }

  return (
    <AdminDialog
      title="Mật khẩu tạm thời"
      description={`Đã đặt lại mật khẩu cho ${fullName} (${email}). Hãy gửi mật khẩu này cho người dùng qua một kênh riêng, an toàn.`}
      footer={
        <Button variant="admin-primary" onClick={onClose}>
          Đã lưu mật khẩu, đóng
        </Button>
      }
    >
      <div className="space-y-3">
        <div className="flex items-center gap-3 rounded-lg border border-slate-300 bg-slate-50 px-4 py-3">
          <code
            data-testid="temporary-password"
            className="flex-1 select-all break-all font-mono text-lg font-semibold tracking-wider text-admin-navy"
          >
            {password}
          </code>
          <Button variant="admin-outline" onClick={() => void handleCopy()}>
            {copied === 'done' ? 'Đã sao chép' : 'Sao chép'}
          </Button>
        </div>
        {copied === 'failed' ? (
          <p role="status" className="text-xs text-status-danger-fg">
            Không sao chép tự động được. Hãy bôi đen mật khẩu và sao chép thủ công.
          </p>
        ) : null}
        <Alert tone="warning">
          Mật khẩu này chỉ hiển thị một lần và không được lưu lại. Khi đóng hộp thoại sẽ không xem lại được;
          nếu thất lạc, hãy đặt lại mật khẩu lần nữa. Các phiên đăng nhập cũ của người dùng đã bị vô hiệu.
        </Alert>
      </div>
    </AdminDialog>
  );
}
