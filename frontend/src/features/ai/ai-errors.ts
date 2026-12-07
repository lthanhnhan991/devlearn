import { ApiError } from '@/lib/api-error';
import { ERROR_CODES } from '@/types';

/** Nhãn tiếng Việt cho lỗi của Trợ lý AI phía sinh viên (C07). */
const CHAT_ERROR_MESSAGES: Record<string, string> = {
  [ERROR_CODES.NOT_ENROLLED]: 'Bạn chưa ghi danh khóa học này nên chưa thể hỏi Trợ lý AI.',
  [ERROR_CODES.NO_READY_DOCUMENTS]:
    'Khóa học này chưa có tài liệu nào được nạp cho Trợ lý AI. Vui lòng quay lại sau.',
  [ERROR_CODES.RATE_LIMITED]: 'Bạn hỏi quá nhanh. Vui lòng đợi khoảng 1 phút rồi thử lại.',
  [ERROR_CODES.AI_UNAVAILABLE]: 'Trợ lý AI tạm thời không khả dụng. Vui lòng thử lại sau ít phút.',
  [ERROR_CODES.AI_TIMEOUT]: 'Trợ lý AI phản hồi quá lâu. Câu hỏi chưa được lưu, bạn có thể gửi lại.',
  [ERROR_CODES.VALIDATION_ERROR]: 'Câu hỏi không hợp lệ (cần từ 1 đến 1000 ký tự).',
};

/** Nhãn tiếng Việt cho lỗi quản lý tài liệu AI (A05). */
const ADMIN_ERROR_MESSAGES: Record<string, string> = {
  [ERROR_CODES.DOCUMENT_BUSY]: 'Tài liệu đang được xử lý. Vui lòng thử lại sau khi hoàn tất.',
  [ERROR_CODES.AI_UNAVAILABLE]:
    'Không kết nối được dịch vụ AI nên chưa thực hiện được. Dữ liệu được giữ nguyên, vui lòng thử lại sau.',
  [ERROR_CODES.AI_TIMEOUT]:
    'Dịch vụ AI phản hồi quá lâu nên chưa thực hiện được. Dữ liệu được giữ nguyên, vui lòng thử lại.',
  [ERROR_CODES.FILE_TOO_LARGE]: 'Tệp PDF vượt quá dung lượng cho phép.',
  [ERROR_CODES.UNSUPPORTED_FILE_TYPE]: 'Chỉ chấp nhận tệp PDF.',
  [ERROR_CODES.FORBIDDEN]: 'Bạn không có quyền thao tác trên khóa học hoặc tài liệu này.',
  [ERROR_CODES.NOT_FOUND]: 'Không tìm thấy khóa học hoặc tài liệu (có thể đã bị xóa).',
};

export function getChatErrorCode(err: unknown): string {
  return err instanceof ApiError ? err.code : '';
}

export function getChatErrorMessage(err: unknown, fallback = 'Không thể gửi câu hỏi. Vui lòng thử lại.'): string {
  if (err instanceof ApiError) {
    return CHAT_ERROR_MESSAGES[err.code] ?? (err.message || fallback);
  }
  return fallback;
}

export function getAdminAiErrorMessage(err: unknown, fallback: string): string {
  if (err instanceof ApiError) {
    return ADMIN_ERROR_MESSAGES[err.code] ?? (err.message || fallback);
  }
  return err instanceof Error && err.message ? err.message : fallback;
}
