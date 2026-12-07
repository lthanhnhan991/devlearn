/**
 * ============================================================================
 * JOB: Quét tài liệu AI bị treo
 * ============================================================================
 * Lưới an toàn khi callback từ RAG không tới (concept-rag-ingestion):
 * - Chạy mỗi 5 phút.
 * - Bản ghi còn PENDING|PROCESSING mà `updatedAt` cũ hơn 15 phút → FAILED / TIMEOUT.
 * Dùng `updatedAt` (đặt lại khi đổi trạng thái hoặc Nạp lại) chứ không dùng `uploadedAt`,
 * để không quét nhầm tài liệu cũ vừa được bấm Nạp lại.
 * ============================================================================
 */

import {
  AiDocumentsRepository,
  aiDocumentsRepository as defaultRepo,
} from '../modules/ai-documents/ai-documents.repository';

export const SWEEP_INTERVAL_MS = 5 * 60 * 1000;
export const STUCK_AFTER_MS = 15 * 60 * 1000;

/** Một lượt quét; trả về số bản ghi đã chuyển sang FAILED/TIMEOUT. */
export async function sweepStuckDocuments(
  repo: AiDocumentsRepository = defaultRepo,
  now: Date = new Date(),
): Promise<number> {
  const cutoff = new Date(now.getTime() - STUCK_AFTER_MS);
  const count = await repo.failStuckSince(cutoff);
  if (count > 0) {
    console.warn(`[sweeper] Đã đánh dấu ${count} tài liệu AI treo quá 15 phút → FAILED/TIMEOUT`);
  }
  return count;
}

/** Khởi động job định kỳ; trả về hàm dừng. Không giữ tiến trình sống (unref). */
export function startStuckDocumentSweeper(): () => void {
  let running = false;

  const tick = async (): Promise<void> => {
    if (running) return; // tránh chồng lượt nếu DB chậm
    running = true;
    try {
      await sweepStuckDocuments();
    } catch (err) {
      console.error('[sweeper] Lượt quét tài liệu AI thất bại:', err);
    } finally {
      running = false;
    }
  };

  void tick();
  const timer = setInterval(() => {
    void tick();
  }, SWEEP_INTERVAL_MS);
  timer.unref();

  return () => clearInterval(timer);
}
