export class AppError extends Error {
  constructor(
    public code: string,
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export const ERROR_CODES = {
  NOT_FOUND: 'NOT_FOUND',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  VALIDATION: 'VALIDATION',
  // Mã lỗi theo api-contracts §2 (Phase 01 — Auth)
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  UNAUTHENTICATED: 'UNAUTHENTICATED',
  INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
  ACCOUNT_LOCKED: 'ACCOUNT_LOCKED',
  WRONG_PORTAL: 'WRONG_PORTAL',
  EMAIL_TAKEN: 'EMAIL_TAKEN',
  STUDENT_CODE_TAKEN: 'STUDENT_CODE_TAKEN',
  RATE_LIMITED: 'RATE_LIMITED',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  // Mã lỗi theo api-contracts §2 (Phase 02 — Catalog & Enroll)
  ALREADY_ENROLLED: 'ALREADY_ENROLLED',
  NOT_ENROLLED: 'NOT_ENROLLED',
  COURSE_NOT_READY: 'COURSE_NOT_READY',
  COURSE_UNPUBLISHED: 'COURSE_UNPUBLISHED',
  COURSE_HAS_ENROLLMENTS: 'COURSE_HAS_ENROLLMENTS',
  // Mã lỗi chủ đề động (ADR-018, api-admin-topics)
  TOPIC_NAME_TAKEN: 'TOPIC_NAME_TAKEN',
  TOPIC_SLUG_TAKEN: 'TOPIC_SLUG_TAKEN',
  TOPIC_IN_USE: 'TOPIC_IN_USE',
  TOPIC_INACTIVE: 'TOPIC_INACTIVE',
  // Mã lỗi quản trị nội dung & upload (Phase 04 — api-admin-content)
  EXAM_HAS_ATTEMPTS: 'EXAM_HAS_ATTEMPTS',
  FILE_TOO_LARGE: 'FILE_TOO_LARGE',
  UNSUPPORTED_FILE_TYPE: 'UNSUPPORTED_FILE_TYPE',
  AI_UNAVAILABLE: 'AI_UNAVAILABLE',
  AI_TIMEOUT: 'AI_TIMEOUT',
  // Mã lỗi bài kiểm tra (Phase 05 — api-exam-student)
  EXAM_NOT_OPEN: 'EXAM_NOT_OPEN',
  // Mã lỗi quản trị bài kiểm tra (Phase 06 — api-admin-exams)
  EXAM_DUPLICATE: 'EXAM_DUPLICATE',
  EXAM_EMPTY: 'EXAM_EMPTY',
  EXAM_NOT_EDITABLE: 'EXAM_NOT_EDITABLE',
  // Mã lỗi tài liệu AI & chat (Phase 08 — api-admin-ai-docs, api-ai-chat)
  NO_READY_DOCUMENTS: 'NO_READY_DOCUMENTS',
  DOCUMENT_BUSY: 'DOCUMENT_BUSY',
  // Mã lỗi quản trị nhân sự (Phase 09 — api-admin-users-dashboard, ADR-020)
  CANNOT_MODIFY_SELF: 'CANNOT_MODIFY_SELF',
  ROLE_CHANGE_NOT_ALLOWED: 'ROLE_CHANGE_NOT_ALLOWED',
} as const;
