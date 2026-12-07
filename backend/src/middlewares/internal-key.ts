import crypto from 'crypto';
import type { Request, Response, NextFunction } from 'express';
import { env } from '../config/env';
import { AppError, ERROR_CODES } from '../types/errors';

/** So sánh hằng thời gian: băm cả hai về cùng độ dài trước khi so để không lộ độ dài khóa. */
function safeEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

/**
 * Middleware requireInternalKey (api-internal-rag):
 * Chỉ nhận request mang header `X-Internal-Key` đúng với RAG_INTERNAL_KEY
 * (cùng khóa mà rag-service dùng để gọi callback).
 */
export function requireInternalKey(req: Request, _res: Response, next: NextFunction): void {
  const provided = req.header('X-Internal-Key');
  if (!provided || !safeEqual(provided, env.RAG_INTERNAL_KEY)) {
    return next(new AppError(ERROR_CODES.UNAUTHORIZED, 401, 'X-Internal-Key không hợp lệ.'));
  }
  next();
}
