import type { Request, Response, NextFunction } from 'express';
import { AppError, ERROR_CODES } from '../types/errors';

interface UserRateLimitOptions {
  windowMs: number;
  max: number;
  message: string;
}

/**
 * Giới hạn số request theo người dùng (cửa sổ trượt, lưu trong bộ nhớ tiến trình).
 * Dùng sau `authenticate`; không có req.user thì tính theo IP.
 */
export function createUserRateLimiter(options: UserRateLimitOptions) {
  const store = new Map<string, number[]>();

  return (req: Request, _res: Response, next: NextFunction): void => {
    const key = req.user?.id ?? req.ip ?? 'anonymous';
    const now = Date.now();
    const timestamps = (store.get(key) ?? []).filter((t) => now - t < options.windowMs);

    if (timestamps.length >= options.max) {
      store.set(key, timestamps);
      next(new AppError(ERROR_CODES.RATE_LIMITED, 429, options.message));
      return;
    }

    timestamps.push(now);
    store.set(key, timestamps);

    // Dọn các khóa đã hết hạn để Map không phình dần
    if (store.size > 1000) {
      for (const [k, list] of store) {
        const last = list[list.length - 1];
        if (last === undefined || now - last >= options.windowMs) store.delete(k);
      }
    }

    next();
  };
}
