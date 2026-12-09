import { Prisma } from '@prisma/client';
import type { Role, UserStatus } from '@prisma/client';
import { prisma } from '../../lib/prisma';
import { AppError, ERROR_CODES } from '../../types/errors';

/** select tường minh: không bao giờ lấy passwordHash. */
const USER_SELECT = Prisma.validator<Prisma.UserSelect>()({
  id: true,
  fullName: true,
  email: true,
  studentCode: true,
  role: true,
  status: true,
  createdAt: true,
  lastLoginAt: true,
});

export type AdminUserRecord = Prisma.UserGetPayload<{ select: typeof USER_SELECT }>;

function notFound(): AppError {
  return new AppError(ERROR_CODES.NOT_FOUND, 404, 'Không tìm thấy người dùng.');
}

export class UsersRepository {
  async findById(id: string): Promise<AdminUserRecord | null> {
    return prisma.user.findUnique({ where: { id }, select: USER_SELECT });
  }

  /** Cập nhật tập con { role, status, fullName }; chỉ ghi các trường được truyền. */
  async update(
    id: string,
    changes: { role?: Role | undefined; status?: UserStatus | undefined; fullName?: string | undefined },
  ): Promise<AdminUserRecord> {
    const data: Prisma.UserUpdateInput = {};
    if (changes.role !== undefined) data.role = changes.role;
    if (changes.status !== undefined) data.status = changes.status;
    if (changes.fullName !== undefined) data.fullName = changes.fullName;

    try {
      return await prisma.user.update({ where: { id }, data, select: USER_SELECT });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
        throw notFound();
      }
      throw error;
    }
  }

  /** Đặt mật khẩu mới và mốc `password_changed_at` (vô hiệu mọi JWT cấp trước đó). */
  async setPassword(id: string, passwordHash: string, changedAt: Date): Promise<void> {
    try {
      await prisma.user.update({
        where: { id },
        data: { passwordHash, passwordChangedAt: changedAt },
        select: { id: true },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
        throw notFound();
      }
      throw error;
    }
  }
}

export const usersRepository = new UsersRepository();
