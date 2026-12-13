export const ROLES = ['STUDENT', 'TEACHER', 'ADMIN'] as const;
export type Role = (typeof ROLES)[number];

/** Vai trò nhân sự (A06): Admin chỉ tạo/đổi giữa hai vai trò này (ADR-020). */
export const STAFF_ROLES = ['TEACHER', 'ADMIN'] as const;
export type StaffRole = (typeof STAFF_ROLES)[number];

export const USER_STATUSES = ['ACTIVE', 'LOCKED'] as const;
export type UserStatus = (typeof USER_STATUSES)[number];

export const TOPIC_ICON_KEYS = [
  'code',
  'database',
  'globe',
  'bug',
  'cpu',
  'server',
  'shield',
  'book',
] as const;
export type TopicIconKey = (typeof TOPIC_ICON_KEYS)[number];

export const TOPIC_COLOR_REGEX = /^#[0-9A-Fa-f]{6}$/;

export const COURSE_LEVELS = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED'] as const;
export type CourseLevel = (typeof COURSE_LEVELS)[number];

export const COURSE_STATUSES = ['DRAFT', 'PUBLISHED'] as const;
export type CourseStatus = (typeof COURSE_STATUSES)[number];

export const CONTENT_TYPES = ['VIDEO', 'PDF'] as const;
export type ContentType = (typeof CONTENT_TYPES)[number];

export const EXAM_STATUSES = ['DRAFT', 'OPEN', 'CLOSED'] as const;
export type ExamStatus = (typeof EXAM_STATUSES)[number];

export const QUESTION_MIN_OPTIONS = 2;
export const QUESTION_MAX_OPTIONS = 8;
export const QUESTION_CONTENT_MAX = 2000;
export const OPTION_CONTENT_MAX = 1000;
export const IMPORT_MAX_QUESTIONS = 200;

export const INACTIVE_DAYS = 14;
export const ACTIVE_WINDOW_DAYS = 30;

export const LEARNING_STATUSES = ['COMPLETED', 'IN_PROGRESS', 'INACTIVE', 'NOT_STARTED'] as const;
export type LearningStatus = (typeof LEARNING_STATUSES)[number];
