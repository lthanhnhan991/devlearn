/**
 * ============================================================================
 * MODULE: STAFF (Nhân sự — màn A06, UC13) — chỉ ADMIN
 * ============================================================================
 * Danh sách API (mount ở /api/v1/admin/staff):
 * - GET  /  : Danh sách nhân sự (q, role, status, page, pageSize)
 * - POST /  : Tạo nhân sự TEACHER/ADMIN → 201
 * ============================================================================
 */

import { Router } from 'express';
import { staffController } from './staff.controller';
import { authenticate, requireRole } from '../../middlewares/authenticate';

export const adminStaffRouter = Router();

adminStaffRouter.use(authenticate, requireRole('ADMIN'));

adminStaffRouter.get('/', staffController.list);
adminStaffRouter.post('/', staffController.create);
