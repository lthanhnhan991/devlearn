/**
 * ============================================================================
 * MODULE: USERS (thao tác theo id — dùng chung cho A06 Nhân sự và A15/A16 Sinh viên)
 * ============================================================================
 * Danh sách API (mount ở /api/v1/admin/users, chỉ ADMIN):
 * - PATCH /api/v1/admin/users/:userId                 : Sửa { role, status, fullName }
 * - POST  /api/v1/admin/users/:userId/reset-password  : Đặt lại mật khẩu (mật khẩu tạm, trả một lần)
 *
 * Quy tắc (ADR-020): không tự đổi role/status/mật khẩu của chính mình (CANNOT_MODIFY_SELF);
 * không đổi vai trò tài khoản STUDENT (ROLE_CHANGE_NOT_ALLOWED).
 * Khóa tài khoản và đặt lại mật khẩu có hiệu lực ngay nhờ middleware authenticate.
 * ============================================================================
 */

import { hashPassword } from '../../lib/password';
import { generateTemporaryPassword } from '../../lib/temp-password';
import { isUuid } from '../../lib/uuid';
import { AppError, ERROR_CODES } from '../../types/errors';
import type { Role } from '../../types/constants';
import type { AdminUserDto, ResetPasswordResultDto, UpdateUserReq } from '../../types/dto/admin-user';
import {
  UsersRepository,
  usersRepository as defaultRepo,
  type AdminUserRecord,
} from './users.repository';

export interface UserActor {
  id: string;
  role: Role;
}

export function toAdminUserDto(user: AdminUserRecord): AdminUserDto {
  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    studentCode: user.studentCode,
    role: user.role,
    status: user.status,
    createdAt: user.createdAt.toISOString(),
    lastLoginAt: user.lastLoginAt ? user.lastLoginAt.toISOString() : null,
  };
}

export class UsersService {
  constructor(private readonly repo: UsersRepository = defaultRepo) {}

  private async requireUser(userId: string): Promise<AdminUserRecord> {
    const user = isUuid(userId) ? await this.repo.findById(userId) : null;
    if (!user) {
      throw new AppError(ERROR_CODES.NOT_FOUND, 404, 'Không tìm thấy người dùng.');
    }
    return user;
  }

  async updateUser(actor: UserActor, userId: string, input: UpdateUserReq): Promise<AdminUserDto> {
    const target = await this.requireUser(userId);

    // Đảm bảo luôn còn ít nhất một Admin hoạt động: Admin không tự hạ vai trò / tự khóa mình
    if ((input.role !== undefined || input.status !== undefined) && actor.id === target.id) {
      throw new AppError(
        ERROR_CODES.CANNOT_MODIFY_SELF,
        409,
        'Bạn không thể tự thay đổi vai trò hoặc trạng thái của chính mình.',
      );
    }

    // Không đổi vai trò từ/sang STUDENT (sinh viên tự đăng ký, Admin chỉ quản trị nhân sự)
    if (input.role !== undefined && target.role === 'STUDENT') {
      throw new AppError(
        ERROR_CODES.ROLE_CHANGE_NOT_ALLOWED,
        409,
        'Không thể đổi vai trò của tài khoản sinh viên.',
      );
    }

    const updated = await this.repo.update(target.id, {
      role: input.role,
      status: input.status,
      fullName: input.fullName,
    });
    return toAdminUserDto(updated);
  }

  /**
   * Sinh mật khẩu tạm (crypto.randomInt), băm bcrypt cost 12, đặt `password_changed_at = now()`.
   * Mật khẩu tạm CHỈ có trong giá trị trả về — không lưu, không ghi log.
   */
  async resetPassword(actor: UserActor, userId: string): Promise<ResetPasswordResultDto> {
    const target = await this.requireUser(userId);

    if (actor.id === target.id) {
      throw new AppError(
        ERROR_CODES.CANNOT_MODIFY_SELF,
        409,
        'Bạn không thể tự đặt lại mật khẩu của chính mình.',
      );
    }

    const temporaryPassword = generateTemporaryPassword();
    const passwordHash = await hashPassword(temporaryPassword);
    await this.repo.setPassword(target.id, passwordHash, new Date());

    return { userId: target.id, temporaryPassword };
  }
}

export const usersService = new UsersService();
