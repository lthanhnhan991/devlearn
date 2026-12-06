import { z } from 'zod';
import { EXAM_STATUSES, type ExamStatus } from '../constants';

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
}

export interface AdminExamDto extends AdminExamRowDto {
  courseId: string;
  courseTitle: string;
  questions: AdminQuestionDto[];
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

export const adminQuestionOptionInputSchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, 'Nội dung đáp án không được để trống.')
    .max(1000, 'Nội dung đáp án tối đa 1000 ký tự.'),
  isCorrect: z.boolean(),
});

export const adminQuestionUpsertReqSchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, 'Nội dung câu hỏi không được để trống.')
    .max(2000, 'Nội dung câu hỏi tối đa 2000 ký tự.'),
  options: z
    .array(adminQuestionOptionInputSchema)
    .length(4, 'Mỗi câu hỏi phải có đúng 4 lựa chọn A–D.')
    .refine(
      (opts) => opts.filter((o) => o.isCorrect).length === 1,
      'Mỗi câu hỏi phải có đúng 1 đáp án đúng.',
    ),
});

export type AdminQuestionUpsertReq = z.infer<typeof adminQuestionUpsertReqSchema>;

export const reorderQuestionsReqSchema = z.object({
  orderedIds: z.array(z.string().regex(UUID_REGEX, 'ID câu hỏi không hợp lệ.')),
});

export type ReorderQuestionsReq = z.infer<typeof reorderQuestionsReqSchema>;
