import { apiClient } from '@/lib/api-client';
import { downloadFileFromApi } from '@/lib/download';
import type {
  AdminCourseOverviewDto,
  CourseStudentRowDto,
  CourseStudentsQuery,
  CourseStudentsExportQuery,
} from '@/types';

export interface CourseStudentsMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface CourseStudentsResponse {
  data: CourseStudentRowDto[];
  meta: CourseStudentsMeta;
}

export async function getAdminCourseOverview(
  courseId: string,
): Promise<AdminCourseOverviewDto> {
  return apiClient.get<AdminCourseOverviewDto>(`/admin/courses/${courseId}/overview`);
}

export async function listAdminCourseStudents(
  courseId: string,
  query?: Partial<CourseStudentsQuery>,
): Promise<CourseStudentsResponse> {
  const params = new URLSearchParams();
  if (query?.q) params.set('q', query.q);
  if (query?.status) params.set('status', query.status);
  if (query?.page) params.set('page', String(query.page));
  if (query?.pageSize) params.set('pageSize', String(query.pageSize));
  if (query?.sort) params.set('sort', query.sort);

  const qs = params.toString();
  const path = qs
    ? `/admin/courses/${courseId}/students?${qs}`
    : `/admin/courses/${courseId}/students`;
  return apiClient.getWithMeta<CourseStudentRowDto[], CourseStudentsMeta>(path);
}

export async function exportAdminCourseStudentsCsv(
  courseId: string,
  query?: CourseStudentsExportQuery,
): Promise<void> {
  const params = new URLSearchParams();
  if (query?.q) params.set('q', query.q);
  if (query?.status) params.set('status', query.status);

  const qs = params.toString();
  const path = qs
    ? `/admin/courses/${courseId}/students/export?${qs}`
    : `/admin/courses/${courseId}/students/export`;
  await downloadFileFromApi(path, `bang-diem_${courseId}.csv`);
}
