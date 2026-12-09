import { apiClient } from '@/lib/api-client';
import type {
  AdminStaffListMeta,
  AdminStaffRowDto,
  AdminUserDto,
  CreateStaffReq,
  ResetPasswordResultDto,
  StaffRole,
  UpdateUserReq,
  UserStatus,
} from '@/types';

export interface AdminStaffListParams {
  q?: string | undefined;
  role?: StaffRole | undefined;
  status?: UserStatus | undefined;
  page?: number | undefined;
  pageSize?: number | undefined;
}

export interface AdminStaffListResponse {
  data: AdminStaffRowDto[];
  meta: AdminStaffListMeta;
}

export async function listAdminStaff(params?: AdminStaffListParams): Promise<AdminStaffListResponse> {
  const searchParams = new URLSearchParams();
  if (params?.q) searchParams.set('q', params.q);
  if (params?.role) searchParams.set('role', params.role);
  if (params?.status) searchParams.set('status', params.status);
  if (params?.page) searchParams.set('page', String(params.page));
  if (params?.pageSize) searchParams.set('pageSize', String(params.pageSize));

  const qs = searchParams.toString();
  const path = qs ? `/admin/staff?${qs}` : '/admin/staff';
  return apiClient.getWithMeta<AdminStaffRowDto[], AdminStaffListMeta>(path);
}

export async function createAdminStaff(body: CreateStaffReq): Promise<AdminStaffRowDto> {
  return apiClient.post<AdminStaffRowDto>('/admin/staff', body);
}

/** Dùng chung cho A06 (nhân sự) và A15/A16 (sinh viên): sửa tập con { role, status, fullName }. */
export async function updateAdminUser(userId: string, body: UpdateUserReq): Promise<AdminUserDto> {
  return apiClient.patch<AdminUserDto>(`/admin/users/${userId}`, body);
}

/** Mật khẩu tạm chỉ có trong phản hồi này (không lưu ở máy chủ). */
export async function resetAdminUserPassword(userId: string): Promise<ResetPasswordResultDto> {
  return apiClient.post<ResetPasswordResultDto>(`/admin/users/${userId}/reset-password`);
}

export const adminStaffService = {
  listStaff: listAdminStaff,
  createStaff: createAdminStaff,
  updateUser: updateAdminUser,
  resetPassword: resetAdminUserPassword,
};
