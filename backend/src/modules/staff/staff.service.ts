/**
 * ============================================================================
 * MODULE: STAFF (Nhân sự: Giảng viên & Quản trị viên — màn A06, UC13)
 * ============================================================================
 * Danh sách API (mount ở /api/v1/admin/staff, chỉ ADMIN):
 * - GET  /api/v1/admin/staff : Danh sách nhân sự (q, role, status, page, pageSize)
 * - POST /api/v1/admin/staff : Tạo nhân sự TEACHER/ADMIN (mật khẩu tạm do Admin nhập)
 * Sửa vai trò/trạng thái và đặt lại mật khẩu nằm ở modules/users (dùng chung với P09b).
 * ============================================================================
 */

import { hashPassword } from '../../lib/password';
import type { StaffRole } from '../../types/constants';
import type {
  AdminStaffListMeta,
  AdminStaffRowDto,
  CreateStaffReq,
  ListStaffQuery,
} from '../../types/dto/admin-user';
import { StaffRepository, staffRepository as defaultRepo, type StaffRecord } from './staff.repository';

export function toStaffRowDto(user: StaffRecord): AdminStaffRowDto {
  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    studentCode: user.studentCode,
    // Truy vấn đã lọc role ∈ {TEACHER, ADMIN}
    role: user.role as StaffRole,
    status: user.status,
    createdAt: user.createdAt.toISOString(),
    lastLoginAt: user.lastLoginAt ? user.lastLoginAt.toISOString() : null,
    managedCourseCount: user._count.coursesTaught,
  };
}

export class StaffService {
  constructor(private readonly repo: StaffRepository = defaultRepo) {}

  async list(query: ListStaffQuery): Promise<{ data: AdminStaffRowDto[]; meta: AdminStaffListMeta }> {
    const { page, pageSize } = query;
    const { total, items } = await this.repo.findManyAndCount({
      q: query.q || undefined,
      role: query.role,
      status: query.status,
      skip: (page - 1) * pageSize,
      take: pageSize,
    });

    return {
      data: items.map(toStaffRowDto),
      meta: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) || 1 },
    };
  }

  async create(input: CreateStaffReq): Promise<AdminStaffRowDto> {
    const passwordHash = await hashPassword(input.password);
    const created = await this.repo.createStaff({
      fullName: input.fullName,
      email: input.email,
      passwordHash,
      role: input.role,
    });
    return toStaffRowDto(created);
  }
}

export const staffService = new StaffService();
