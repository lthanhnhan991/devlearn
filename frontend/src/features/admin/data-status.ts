import { ApiError } from '@/lib/api-error';

/** Trạng thái chuẩn của trang dữ liệu: loading · ready · error · forbidden (coding-standards-frontend). */
export type DataStatus = 'loading' | 'ready' | 'error' | 'forbidden';

export interface LoadFailure {
  status: Extract<DataStatus, 'error' | 'forbidden'>;
  message: string;
}

/** Chuyển lỗi tải dữ liệu thành trạng thái hiển thị: 403 → forbidden, còn lại → error. */
export function toLoadFailure(err: unknown, fallback: string): LoadFailure {
  if (err instanceof ApiError) {
    return {
      status: err.status === 403 ? 'forbidden' : 'error',
      message: err.message || fallback,
    };
  }
  return { status: 'error', message: fallback };
}
