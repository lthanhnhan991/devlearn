/**
 * ============================================================================
 * MODULE: DASHBOARD (màn A01, UC14) — TEACHER và ADMIN
 * ============================================================================
 * Danh sách API (mount ở /api/v1/admin/dashboard):
 * - GET / : Số liệu tổng quan theo phạm vi vai trò (ADMIN: ALL, TEACHER: OWN)
 * ============================================================================
 */

import { Router } from 'express';
import { dashboardController } from './dashboard.controller';
import { authenticate, requireRole } from '../../middlewares/authenticate';

export const adminDashboardRouter = Router();

adminDashboardRouter.use(authenticate, requireRole('TEACHER', 'ADMIN'));

adminDashboardRouter.get('/', dashboardController.get);
