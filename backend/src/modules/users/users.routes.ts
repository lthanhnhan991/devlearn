/**
 * ============================================================================
 * MODULE: USERS (thao tác theo id) — chỉ ADMIN
 * ============================================================================
 * Danh sách API (mount ở /api/v1/admin/users):
 * - PATCH /:userId                 : Sửa { role, status, fullName }
 * - POST  /:userId/reset-password  : Đặt lại mật khẩu → 200 { userId, temporaryPassword } (no-store)
 * ============================================================================
 */

import { Router } from 'express';
import { usersController } from './users.controller';
import { authenticate, requireRole } from '../../middlewares/authenticate';

export const adminUsersRouter = Router();

adminUsersRouter.use(authenticate, requireRole('ADMIN'));

adminUsersRouter.patch('/:userId', usersController.update);
adminUsersRouter.post('/:userId/reset-password', usersController.resetPassword);
