export const LABELS = {
  role: { STUDENT: 'Học viên', TEACHER: 'Giảng viên', ADMIN: 'Quản trị' },
  level: {
    BEGINNER: 'Nhập môn',
    INTERMEDIATE: 'Trung cấp',
    ADVANCED: 'Nâng cao',
  },
  courseStatus: {
    DRAFT: 'Bản nháp',
    PUBLISHED: 'Đã xuất bản',
  },
  examStatus: {
    DRAFT: 'Nháp',
    OPEN: 'Đang mở',
    CLOSED: 'Đã đóng',
  },
  learningStatus: {
    COMPLETED: 'Hoàn thành',
    IN_PROGRESS: 'Đang học',
    INACTIVE: 'Không hoạt động',
    NOT_STARTED: 'Chưa bắt đầu',
  },
  aiDocStatus: {
    PENDING: 'Đang xử lý',
    PROCESSING: 'Đang xử lý',
    READY: 'Đã nạp',
    FAILED: 'Lỗi',
  },
  aiDocError: {
    NO_TEXT_LAYER: 'Tệp PDF không có văn bản đọc được (có thể là bản quét ảnh).',
    DOWNLOAD_FAILED: 'Không tải được tệp PDF để xử lý.',
    EMBEDDING_FAILED: 'Dịch vụ AI không xử lý được nội dung tài liệu.',
    RAG_UNREACHABLE: 'Không kết nối được dịch vụ AI.',
    TIMEOUT: 'Tài liệu xử lý quá lâu. Vui lòng nạp lại.',
  },
} as const;
