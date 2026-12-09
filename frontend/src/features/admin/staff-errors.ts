import { ApiError } from '@/lib/api-error';
import { ERROR_CODES } from '@/types';

/** Thông báo tiếng Việt cho các lỗi của quản lý nhân sự / thao tác theo người dùng (ADR-020). */
const ADMIN_USER_ERROR_MESSAGES: Record<string, string> = {
  [ERROR_CODES.CANNOT_MODIFY_SELF]:
    'Bạn không thể tự đổi vai trò, tự khóa hoặc tự đặt lại mật khẩu của chính mình. Hãy nhờ một Quản trị viên khác thực hiện.',
  [ERROR_CODES.ROLE_CHANGE_NOT_ALLOWED]: 'Không thể đổi vai trò của tài khoản sinh viên.',
  [ERROR_CODES.EMAIL_TAKEN]: 'Email này đã được sử dụng cho một tài khoản khác.',
  [ERROR_CODES.FORBIDDEN]: 'Chỉ Quản trị viên được thực hiện thao tác này.',
  [ERROR_CODES.NOT_FOUND]: 'Không tìm thấy tài khoản (có thể đã bị xóa). Hãy tải lại danh sách.',
};

export function getAdminUserErrorMessage(err: unknown, fallback: string): string {
  if (err instanceof ApiError) {
    return ADMIN_USER_ERROR_MESSAGES[err.code] ?? (err.message || fallback);
  }
  return fallback;
}

export function isApiErrorCode(err: unknown, code: string): boolean {
  return err instanceof ApiError && err.code === code;
}

/** Gom lỗi từng trường từ `error.details` của phản hồi VALIDATION_ERROR (khóa = tên trường cuối của `path`). */
export function getFieldErrors(err: unknown): Record<string, string> {
  const result: Record<string, string> = {};
  if (!(err instanceof ApiError)) return result;

  for (const detail of err.details) {
    const field = detail.path.split('.').pop();
    if (field && result[field] === undefined) {
      result[field] = detail.message;
    }
  }
  return result;
}
