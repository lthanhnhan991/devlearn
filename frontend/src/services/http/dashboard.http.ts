import { apiClient } from '@/lib/api-client';
import type { DashboardDto } from '@/types';

/** A01: phạm vi dữ liệu do backend quyết định theo vai trò (ADMIN → ALL, TEACHER → OWN). */
export async function getAdminDashboard(): Promise<DashboardDto> {
  return apiClient.get<DashboardDto>('/admin/dashboard');
}

export const dashboardService = {
  getDashboard: getAdminDashboard,
};
