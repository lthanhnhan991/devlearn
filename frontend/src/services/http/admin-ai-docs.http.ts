import { apiClient } from '@/lib/api-client';
import { ApiError } from '@/lib/api-error';
import { ERROR_CODES } from '@/types';
import type { AiDocumentDto, AiDocumentListMeta, DocStatus } from '@/types';

export interface AiDocumentsListQuery {
  courseId?: string | undefined;
  status?: DocStatus | undefined;
  page?: number | undefined;
  pageSize?: number | undefined;
}

export interface AiDocumentsListResponse {
  data: AiDocumentDto[];
  meta: AiDocumentListMeta;
}

export async function listAdminAiDocuments(
  query?: AiDocumentsListQuery,
): Promise<AiDocumentsListResponse> {
  const params = new URLSearchParams();
  if (query?.courseId) params.set('courseId', query.courseId);
  if (query?.status) params.set('status', query.status);
  if (query?.page) params.set('page', String(query.page));
  if (query?.pageSize) params.set('pageSize', String(query.pageSize));

  const qs = params.toString();
  const path = qs ? `/admin/ai-documents?${qs}` : '/admin/ai-documents';
  return apiClient.getWithMeta<AiDocumentDto[], AiDocumentListMeta>(path);
}

/**
 * Tải PDF lên (multipart: `courseId` + `file`) → 202. Dùng XHR để có tiến độ tải lên;
 * lỗi được chuẩn hóa thành `ApiError` để UI map theo `code` (FILE_TOO_LARGE, UNSUPPORTED_FILE_TYPE, ...).
 */
export async function uploadAdminAiDocument(
  courseId: string,
  file: File,
  onProgress?: (percent: number) => void,
): Promise<AiDocumentDto> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    const formData = new FormData();
    formData.append('courseId', courseId);
    formData.append('file', file);

    const baseUrl = (process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000/api/v1').replace(
      /\/+$/,
      '',
    );
    xhr.open('POST', `${baseUrl}/admin/ai-documents`);
    xhr.withCredentials = true;
    xhr.setRequestHeader('Accept', 'application/json');

    if (xhr.upload && onProgress) {
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          onProgress(Math.round((event.loaded / event.total) * 100));
        }
      };
    }

    xhr.onload = () => {
      let body: { data?: AiDocumentDto; error?: { code?: string; message?: string } } = {};
      try {
        body = JSON.parse(xhr.responseText) as typeof body;
      } catch {
        // phản hồi không phải JSON: xử lý ở nhánh dưới
      }

      if (xhr.status >= 200 && xhr.status < 300 && body.data) {
        resolve(body.data);
        return;
      }

      reject(
        new ApiError(
          xhr.status,
          body.error?.code ?? ERROR_CODES.INTERNAL_ERROR,
          body.error?.message ?? `Tải tệp thất bại với mã trạng thái ${xhr.status}.`,
        ),
      );
    };

    xhr.onerror = () => {
      reject(
        new ApiError(
          0,
          ERROR_CODES.INTERNAL_ERROR,
          'Không thể kết nối đến máy chủ. Vui lòng kiểm tra lại kết nối mạng.',
        ),
      );
    };

    xhr.send(formData);
  });
}

export async function reingestAdminAiDocument(documentId: string): Promise<AiDocumentDto> {
  return apiClient.post<AiDocumentDto>(`/admin/ai-documents/${documentId}/reingest`);
}

export async function deleteAdminAiDocument(documentId: string): Promise<void> {
  return apiClient.delete<void>(`/admin/ai-documents/${documentId}`);
}

export const adminAiDocsService = {
  list: listAdminAiDocuments,
  upload: uploadAdminAiDocument,
  reingest: reingestAdminAiDocument,
  delete: deleteAdminAiDocument,
};
