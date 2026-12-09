import { z } from 'zod';
import {
  STAFF_ROLES,
  USER_STATUSES,
  type Role,
  type StaffRole,
  type UserStatus,
} from '../constants';
import type { PaginationMeta } from './common';
import { emailSchema, passwordSchema } from './auth';

/** Người dùng ở các màn quản trị (không bao giờ có passwordHash). */
export interface AdminUserDto {
  id: string;
  fullName: string;
  email: string;
  studentCode: string | null;
  role: Role;
  status: UserStatus;
  createdAt: string;
  lastLoginAt: string | null;
}

/** Một dòng bảng Nhân sự (A06). `managedCourseCount` = số khóa có `teacher_id` là người này (mọi trạng thái). */
export interface AdminStaffRowDto extends AdminUserDto {
  role: StaffRole;
  managedCourseCount: number;
}

export interface AdminStaffListMeta extends PaginationMeta {
  totalPages: number;
}

/** Query GET /admin/staff — `q` tìm theo họ tên hoặc email (không phân biệt hoa thường). */
export const listStaffQuerySchema = z.object({
  q: z.string().trim().max(100).optional(),
  role: z.enum(STAFF_ROLES).optional(),
  status: z.enum(USER_STATUSES).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

export type ListStaffQuery = z.infer<typeof listStaffQuerySchema>;

const fullNameSchema = z
  .string()
  .trim()
  .min(2, 'Họ tên tối thiểu 2 ký tự.')
  .max(100, 'Họ tên tối đa 100 ký tự.');

/** Body POST /admin/staff — Admin chỉ tạo TEACHER/ADMIN; mật khẩu tạm do Admin nhập. */
export const createStaffReqSchema = z.object({
  fullName: fullNameSchema,
  email: emailSchema,
  password: passwordSchema,
  role: z.enum(STAFF_ROLES, { error: 'Vai trò phải là Giảng viên hoặc Quản trị viên.' }),
});

export type CreateStaffReq = z.infer<typeof createStaffReqSchema>;

/** Body PATCH /admin/users/:userId — tập con { role, status, fullName }, cần ít nhất một trường. */
export const updateUserReqSchema = z
  .object({
    role: z.enum(STAFF_ROLES, { error: 'Vai trò phải là Giảng viên hoặc Quản trị viên.' }).optional(),
    status: z.enum(USER_STATUSES, { error: 'Trạng thái không hợp lệ.' }).optional(),
    fullName: fullNameSchema.optional(),
  })
  .refine((v) => v.role !== undefined || v.status !== undefined || v.fullName !== undefined, {
    error: 'Cần ít nhất một trường để cập nhật.',
  });

export type UpdateUserReq = z.infer<typeof updateUserReqSchema>;

/** `data` của POST /admin/users/:userId/reset-password — mật khẩu tạm chỉ xuất hiện trong phản hồi này. */
export interface ResetPasswordResultDto {
  userId: string;
  temporaryPassword: string;
}
