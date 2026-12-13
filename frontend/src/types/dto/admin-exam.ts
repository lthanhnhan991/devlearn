import { z } from 'zod';
import {
  EXAM_STATUSES,
  IMPORT_MAX_QUESTIONS,
  OPTION_CONTENT_MAX,
  QUESTION_CONTENT_MAX,
  QUESTION_MAX_OPTIONS,
  QUESTION_MIN_OPTIONS,
  type ExamStatus,
} from '../constants';

const UUID_REGEX = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;

export interface AdminExamRowDto {
  id: string;
  title: string;
  moduleId: string | null;
  moduleTitle: string | null;
  status: ExamStatus;
  durationMinutes: number;
  passScore: number;
  questionCount: number;
  attemptCount: number;
}

export interface AdminOptionDto {
  id: string;
  position: number;
  content: string;
  isCorrect: boolean;
}

export interface AdminQuestionDto {
  id: string;
  position: number;
  content: string;
  options: AdminOptionDto[];
  isExposed: boolean;
}

export interface AdminExamDto extends AdminExamRowDto {
  courseId: string;
  courseTitle: string;
  hasAttempts: boolean;
  questions: AdminQuestionDto[];
}

export interface UpdateAdminQuestionRes extends AdminQuestionDto {
  replacedQuestionId: string | null;
}

export interface DeleteAdminQuestionRes {
  outcome: 'DELETED' | 'RETIRED';
}

export const createAdminExamReqSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Tên bài kiểm tra không được để trống.')
    .max(200, 'Tên bài kiểm tra tối đa 200 ký tự.'),
  moduleId: z.string().regex(UUID_REGEX, 'ID module không hợp lệ.').nullable(),
  durationMinutes: z
    .number()
    .int('Thời gian làm bài phải là số nguyên.')
    .min(1, 'Thời gian tối thiểu 1 phút.')
    .max(300, 'Thời gian tối đa 300 phút.'),
  passScore: z
    .number()
    .min(0, 'Điểm đạt tối thiểu 0.')
    .max(10, 'Điểm đạt tối đa 10.'),
});

export type CreateAdminExamReq = z.infer<typeof createAdminExamReqSchema>;

export const updateAdminExamReqSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Tên bài kiểm tra không được để trống.')
    .max(200, 'Tên bài kiểm tra tối đa 200 ký tự.')
    .optional(),
  durationMinutes: z
    .number()
    .int('Thời gian làm bài phải là số nguyên.')
    .min(1, 'Thời gian tối thiểu 1 phút.')
    .max(300, 'Thời gian tối đa 300 phút.')
    .optional(),
  passScore: z
    .number()
    .min(0, 'Điểm đạt tối thiểu 0.')
    .max(10, 'Điểm đạt tối đa 10.')
    .optional(),
});

export type UpdateAdminExamReq = z.infer<typeof updateAdminExamReqSchema>;

export const updateAdminExamStatusReqSchema = z.object({
  status: z.enum(EXAM_STATUSES),
});

export type UpdateAdminExamStatusReq = z.infer<typeof updateAdminExamStatusReqSchema>;

export const questionOptionInputSchema = z
  .object({
    content: z
      .string()
      .trim()
      .min(1, 'Nội dung đáp án không được để trống.')
      .max(OPTION_CONTENT_MAX, `Nội dung đáp án tối đa ${OPTION_CONTENT_MAX} ký tự.`),
    isCorrect: z.boolean(),
  })
  .strict();

export const questionInputSchema = z
  .object({
    content: z
      .string()
      .trim()
      .min(1, 'Nội dung câu hỏi không được để trống.')
      .max(QUESTION_CONTENT_MAX, `Nội dung câu hỏi tối đa ${QUESTION_CONTENT_MAX} ký tự.`),
    options: z
      .array(questionOptionInputSchema)
      .min(QUESTION_MIN_OPTIONS, `Mỗi câu hỏi cần tối thiểu ${QUESTION_MIN_OPTIONS} lựa chọn.`)
      .max(QUESTION_MAX_OPTIONS, `Mỗi câu hỏi tối đa ${QUESTION_MAX_OPTIONS} lựa chọn.`)
      .superRefine((opts, ctx) => {
        const correctCount = opts.filter((o) => o.isCorrect).length;
        if (correctCount !== 1) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Mỗi câu hỏi phải có đúng 1 đáp án đúng.',
          });
        }
        const seen = new Set<string>();
        for (const opt of opts) {
          const normalized = opt.content.trim().toLowerCase();
          if (seen.has(normalized)) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: 'Các lựa chọn trong cùng câu hỏi không được trùng nội dung.',
            });
            break;
          }
          seen.add(normalized);
        }
      }),
  })
  .strict();

export const adminQuestionOptionInputSchema = questionOptionInputSchema;
export const adminQuestionUpsertReqSchema = questionInputSchema;

export type QuestionInput = z.infer<typeof questionInputSchema>;
export type AdminQuestionUpsertReq = QuestionInput;

export const IMPORT_MODES = ['append', 'replace'] as const;
export type ImportMode = (typeof IMPORT_MODES)[number];

export type ImportErrorCode =
  | 'INVALID_JSON'
  | 'EMPTY_LIST'
  | 'TOO_MANY_QUESTIONS'
  | 'WRONG_TYPE'
  | 'UNKNOWN_FIELD'
  | 'REQUIRED'
  | 'EMPTY_CONTENT'
  | 'TOO_LONG'
  | 'TOO_FEW_OPTIONS'
  | 'TOO_MANY_OPTIONS'
  | 'NO_CORRECT_OPTION'
  | 'MULTIPLE_CORRECT_OPTIONS'
  | 'DUPLICATE_OPTION'
  | 'DUPLICATE_QUESTION';

export interface ImportValidationDetail {
  path: string;
  code: ImportErrorCode;
  message: string;
}

export interface ImportWarningDetail {
  path: string;
  code: 'DUPLICATE_OF_EXISTING';
  message: string;
}

export interface ImportQuestionsReq {
  questions: QuestionInput[];
}

export interface ImportQuestionsDryRunRes {
  valid: true;
  questionCount: number;
  wouldRetire: number;
  wouldDelete: number;
  warnings: ImportWarningDetail[];
}

export interface ImportQuestionsExecuteRes {
  mode: ImportMode;
  created: number;
  retired: number;
  deleted: number;
  questions: AdminQuestionDto[];
  warnings?: ImportWarningDetail[];
}

export type ImportQuestionsRes = ImportQuestionsDryRunRes | ImportQuestionsExecuteRes;

export const importQuestionsQuerySchema = z.object({
  mode: z.enum(IMPORT_MODES).default('append'),
  dryRun: z
    .enum(['true', 'false'])
    .optional()
    .transform((v) => v === 'true'),
});

export const importQuestionsPayloadSchema = z
  .object({
    questions: z
      .array(questionInputSchema)
      .min(1, 'Danh sách câu hỏi không được để trống.')
      .max(IMPORT_MAX_QUESTIONS, `Tối đa ${IMPORT_MAX_QUESTIONS} câu hỏi mỗi lần nhập.`),
  })
  .strict();

export const reorderQuestionsReqSchema = z.object({
  orderedIds: z.array(z.string().regex(UUID_REGEX, 'ID câu hỏi không hợp lệ.')),
});

export type ReorderQuestionsReq = z.infer<typeof reorderQuestionsReqSchema>;
