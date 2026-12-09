'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { listAdminStaff } from '@/services';
import type { AdminStaffListMeta, AdminStaffRowDto, StaffRole, UserStatus } from '@/types';
import { toLoadFailure, type DataStatus } from './data-status';

export interface UseStaffListParams {
  q?: string | undefined;
  role?: StaffRole | undefined;
  status?: UserStatus | undefined;
  page: number;
  pageSize?: number | undefined;
}

export interface UseStaffListResult {
  rows: AdminStaffRowDto[];
  meta: AdminStaffListMeta | null;
  status: DataStatus;
  error: string | null;
  /** Tải lại âm thầm (không về trạng thái loading), dùng sau khi tạo/sửa/khóa. */
  refetch: () => Promise<void>;
}

/** Danh sách nhân sự A06: tải lại khi bộ lọc/trang đổi; bỏ qua phản hồi của request cũ. */
export function useStaffList({
  q,
  role,
  status,
  page,
  pageSize = 20,
}: UseStaffListParams): UseStaffListResult {
  const [rows, setRows] = useState<AdminStaffRowDto[]>([]);
  const [meta, setMeta] = useState<AdminStaffListMeta | null>(null);
  const [dataStatus, setDataStatus] = useState<DataStatus>('loading');
  const [error, setError] = useState<string | null>(null);
  const requestIdRef = useRef(0);

  const load = useCallback(
    async (silent: boolean): Promise<void> => {
      const requestId = ++requestIdRef.current;
      if (!silent) {
        setDataStatus('loading');
        setError(null);
      }
      try {
        const res = await listAdminStaff({ q, role, status, page, pageSize });
        if (requestId !== requestIdRef.current) return;
        setRows(res.data);
        setMeta(res.meta);
        setError(null);
        setDataStatus('ready');
      } catch (err: unknown) {
        if (requestId !== requestIdRef.current) return;
        const failure = toLoadFailure(err, 'Không thể tải danh sách nhân sự.');
        setError(failure.message);
        setDataStatus(failure.status);
      }
    },
    [q, role, status, page, pageSize],
  );

  useEffect(() => {
    void load(false);
  }, [load]);

  const refetch = useCallback(() => load(true), [load]);

  return { rows, meta, status: dataStatus, error, refetch };
}
