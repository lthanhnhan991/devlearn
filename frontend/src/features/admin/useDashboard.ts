'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { getAdminDashboard } from '@/services';
import type { DashboardDto } from '@/types';
import { toLoadFailure, type DataStatus } from './data-status';

export interface UseDashboardResult {
  data: DashboardDto | null;
  status: DataStatus;
  error: string | null;
  refetch: () => Promise<void>;
}

/** Dữ liệu Dashboard A01 (phạm vi ALL/OWN do backend quyết định theo vai trò). */
export function useDashboard(): UseDashboardResult {
  const [data, setData] = useState<DashboardDto | null>(null);
  const [status, setStatus] = useState<DataStatus>('loading');
  const [error, setError] = useState<string | null>(null);
  const requestIdRef = useRef(0);

  const load = useCallback(async (): Promise<void> => {
    const requestId = ++requestIdRef.current;
    setStatus('loading');
    setError(null);
    try {
      const result = await getAdminDashboard();
      if (requestId !== requestIdRef.current) return;
      setData(result);
      setStatus('ready');
    } catch (err: unknown) {
      if (requestId !== requestIdRef.current) return;
      const failure = toLoadFailure(err, 'Không thể tải dữ liệu Dashboard.');
      setError(failure.message);
      setStatus(failure.status);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return { data, status, error, refetch: load };
}
