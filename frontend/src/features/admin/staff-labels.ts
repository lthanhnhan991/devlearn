import type { UserStatus } from '@/types';

/**
 * Nhãn trạng thái tài khoản. `LABELS` (đồng bộ từ backend) chưa có nhóm này.
 * A06 dùng "Khóa"; A15/A16 dùng "Bị khóa" theo mockup (G-24).
 */
export const STAFF_STATUS_LABELS: Record<UserStatus, string> = {
  ACTIVE: 'Hoạt động',
  LOCKED: 'Khóa',
};
