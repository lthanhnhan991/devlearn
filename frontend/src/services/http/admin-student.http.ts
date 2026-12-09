import { apiClient } from '@/lib/api-client';
import { downloadFileFromApi } from '@/lib/download';
import type {
  AdminStudentRowDto,
  AdminStudentSummaryDto,
  AdminStudentsQuery,
  AdminStudentsExportQuery,
  StudentProfileDto,
} from '@/types';

export interface AdminStudentListMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface AdminStudentListResponse {
  data: AdminStudentRowDto[];
  meta: AdminStudentListMeta;
}

export async function getAdminStudentSummary(): Promise<AdminStudentSummaryDto> {
  return apiClient.get<AdminStudentSummaryDto>('/admin/students/summary');
}

export async function listAdminStudents(
  query?: Partial<AdminStudentsQuery>,
): Promise<AdminStudentListResponse> {
  const params = new URLSearchParams();
  if (query?.q) params.set('q', query.q);
  if (query?.courseId) params.set('courseId', query.courseId);
  if (query?.status) params.set('status', query.status);
  if (query?.page) params.set('page', String(query.page));
  if (query?.pageSize) params.set('pageSize', String(query.pageSize));
  if (query?.sort) params.set('sort', query.sort);

  const qs = params.toString();
  const path = qs ? `/admin/students?${qs}` : '/admin/students';
  return apiClient.getWithMeta<AdminStudentRowDto[], AdminStudentListMeta>(path);
}

export async function exportAdminStudentsCsv(
  query?: AdminStudentsExportQuery,
): Promise<void> {
  const params = new URLSearchParams();
  if (query?.q) params.set('q', query.q);
  if (query?.courseId) params.set('courseId', query.courseId);
  if (query?.status) params.set('status', query.status);

  const qs = params.toString();
  const path = qs ? `/admin/students/export?${qs}` : '/admin/students/export';
  await downloadFileFromApi(path, 'danh-sach-sinh-vien.csv');
}

export async function getAdminStudentProfile(
  studentId: string,
): Promise<StudentProfileDto> {
  return apiClient.get<StudentProfileDto>(`/admin/students/${studentId}`);
}

export async function getCourseStudentProfile(
  courseId: string,
  studentId: string,
): Promise<StudentProfileDto> {
  return apiClient.get<StudentProfileDto>(
    `/admin/courses/${courseId}/students/${studentId}`,
  );
}
