import { Prisma } from '@prisma/client';
import type { Role, UserStatus } from '@prisma/client';
import { prisma } from '../../lib/prisma';
import { AppError, ERROR_CODES } from '../../types/errors';

/** select tường minh: không bao giờ lấy passwordHash. */
const STAFF_SELECT = Prisma.validator<Prisma.UserSelect>()({
  id: true,
  fullName: true,
  email: true,
  studentCode: true,
  role: true,
  status: true,
  createdAt: true,
  lastLoginAt: true,
  _count: { select: { coursesTaught: true } },
});

export type StaffRecord = Prisma.UserGetPayload<{ select: typeof STAFF_SELECT }>;

const STAFF_ROLE_VALUES: Role[] = ['TEACHER', 'ADMIN'];

export class StaffRepository {
  async findManyAndCount(params: {
    q?: string | undefined;
    role?: Role | undefined;
    status?: UserStatus | undefined;
    skip: number;
    take: number;
  }): Promise<{ total: number; items: StaffRecord[] }> {
    const where: Prisma.UserWhereInput = {
      role: params.role ? params.role : { in: STAFF_ROLE_VALUES },
    };
    if (params.status) where.status = params.status;
    if (params.q) {
      where.OR = [
        { fullName: { contains: params.q, mode: 'insensitive' } },
        { email: { contains: params.q, mode: 'insensitive' } },
      ];
    }

    const [total, items] = await prisma.$transaction([
      prisma.user.count({ where }),
      prisma.user.findMany({
        where,
        select: STAFF_SELECT,
        orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
        skip: params.skip,
        take: params.take,
      }),
    ]);

    return { total, items };
  }

  /** Tạo nhân sự ACTIVE (không MSSV). Email trùng (P2002) ⇒ 409 EMAIL_TAKEN. */
  async createStaff(data: {
    fullName: string;
    email: string;
    passwordHash: string;
    role: Extract<Role, 'TEACHER' | 'ADMIN'>;
  }): Promise<StaffRecord> {
    try {
      return await prisma.user.create({
        data: {
          fullName: data.fullName,
          email: data.email,
          passwordHash: data.passwordHash,
          role: data.role,
          status: 'ACTIVE',
          studentCode: null,
        },
        select: STAFF_SELECT,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new AppError(ERROR_CODES.EMAIL_TAKEN, 409, 'Email đã được đăng ký.');
      }
      throw error;
    }
  }
}

export const staffRepository = new StaffRepository();
