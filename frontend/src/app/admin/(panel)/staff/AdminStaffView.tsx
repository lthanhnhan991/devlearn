'use client';

import { useCallback, useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { updateAdminUser } from '@/services';
import { LABELS, STAFF_ROLES, USER_STATUSES } from '@/types';
import type { AdminStaffRowDto, StaffRole, UpdateUserReq, UserStatus } from '@/types';
import { useAuth } from '@/features/auth/auth-context';
import { useStaffList } from '@/features/admin/useStaffList';
import { getAdminUserErrorMessage } from '@/features/admin/staff-errors';
import { STAFF_STATUS_LABELS } from '@/features/admin/staff-labels';
import { AdminPager } from '@/components/admin/AdminPager';
import { ConfirmDialog } from '@/components/admin/ConfirmDialog';
import { InfoBanner } from '@/components/admin/InfoBanner';
import { ResetPasswordDialog } from '@/components/admin/ResetPasswordDialog';
import { StaffFormDialog } from '@/components/admin/StaffFormDialog';
import { StaffTable, type StaffChanges } from '@/components/admin/StaffTable';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { ErrorState } from '@/components/ui/ErrorState';

const PAGE_SIZE = 20;
const SEARCH_DEBOUNCE_MS = 350;

const FILTER_CLASSES =
  'h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-admin-navy focus-visible:border-admin-primary focus-visible:outline-none';

interface Notice {
  tone: 'success' | 'danger';
  text: string;
}

/** Thao tác đang chờ xác nhận trong hộp thoại (khóa tài khoản / đổi vai trò Teacher đang phụ trách khóa). */
type PendingAction =
  | { kind: 'lock'; row: AdminStaffRowDto }
  | { kind: 'role-warning'; row: AdminStaffRowDto; changes: StaffChanges };

function parseRole(value: string | null): StaffRole | undefined {
  return STAFF_ROLES.find((r) => r === value);
}

function parseStatus(value: string | null): UserStatus | undefined {
  return USER_STATUSES.find((s) => s === value);
}

/** A06 — Nhân sự (chỉ ADMIN; bọc bởi AdminOnlyGuard ở page). Bộ lọc và trang nằm trên URL. */
export function AdminStaffView() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { user } = useAuth();

  const q = searchParams.get('q') ?? '';
  const role = parseRole(searchParams.get('role'));
  const status = parseStatus(searchParams.get('status'));
  const page = Math.max(1, Number(searchParams.get('page')) || 1);

  const { rows, meta, status: dataStatus, error, refetch } = useStaffList({
    q: q || undefined,
    role,
    status,
    page,
    pageSize: PAGE_SIZE,
  });

  const [qInput, setQInput] = useState(q);
  const [busyIds, setBusyIds] = useState<ReadonlySet<string>>(new Set());
  const [notice, setNotice] = useState<Notice | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [pending, setPending] = useState<PendingAction | null>(null);
  const [pendingBusy, setPendingBusy] = useState(false);
  const [pendingError, setPendingError] = useState<string | null>(null);
  const [resetTarget, setResetTarget] = useState<AdminStaffRowDto | null>(null);

  const updateParams = useCallback(
    (patch: Record<string, string | undefined>) => {
      const next = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(patch)) {
        if (value === undefined || value === '') next.delete(key);
        else next.set(key, value);
      }
      const qs = next.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  // Gõ tìm kiếm: chờ 350 ms rồi mới đẩy lên URL (và về trang 1)
  useEffect(() => {
    if (qInput.trim() === q) return;
    const timer = window.setTimeout(() => {
      updateParams({ q: qInput.trim() || undefined, page: undefined });
    }, SEARCH_DEBOUNCE_MS);
    return () => window.clearTimeout(timer);
  }, [qInput, q, updateParams]);

  // Xóa hết bản ghi của trang cuối thì lùi về trang trước
  useEffect(() => {
    if (meta && page > meta.totalPages) {
      updateParams({ page: meta.totalPages > 1 ? String(meta.totalPages) : undefined });
    }
  }, [meta, page, updateParams]);

  function setBusy(id: string, busy: boolean) {
    setBusyIds((prev) => {
      const next = new Set(prev);
      if (busy) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  /** Gọi PATCH rồi tải lại danh sách; ném lỗi để nơi gọi quyết định cách hiển thị. */
  async function applyUpdate(row: AdminStaffRowDto, changes: UpdateUserReq, successText: string) {
    await updateAdminUser(row.id, changes);
    setNotice({ tone: 'success', text: successText });
    await refetch();
  }

  async function runInline(row: AdminStaffRowDto, changes: UpdateUserReq, successText: string) {
    setNotice(null);
    setBusy(row.id, true);
    try {
      await applyUpdate(row, changes, successText);
    } catch (err: unknown) {
      setNotice({ tone: 'danger', text: getAdminUserErrorMessage(err, 'Không thể cập nhật tài khoản.') });
    } finally {
      setBusy(row.id, false);
    }
  }

  function handleSave(row: AdminStaffRowDto, changes: StaffChanges) {
    // Teacher rời vai trò Teacher nhưng vẫn là chủ khóa: cảnh báo trước khi lưu
    const leavesTeacher =
      changes.role !== undefined && row.role === 'TEACHER' && changes.role !== 'TEACHER';
    if (leavesTeacher && row.managedCourseCount > 0) {
      setPendingError(null);
      setPending({ kind: 'role-warning', row, changes });
      return;
    }
    void runInline(row, changes, `Đã cập nhật tài khoản ${changes.fullName ?? row.fullName}.`);
  }

  function handleToggleStatus(row: AdminStaffRowDto) {
    if (row.status === 'ACTIVE') {
      setPendingError(null);
      setPending({ kind: 'lock', row });
      return;
    }
    void runInline(row, { status: 'ACTIVE' }, `Đã mở khóa ${row.fullName}.`);
  }

  async function handleConfirmPending() {
    if (!pending) return;
    setPendingBusy(true);
    setPendingError(null);
    try {
      if (pending.kind === 'lock') {
        await applyUpdate(pending.row, { status: 'LOCKED' }, `Đã khóa ${pending.row.fullName}.`);
      } else {
        await applyUpdate(pending.row, pending.changes, `Đã cập nhật tài khoản ${pending.row.fullName}.`);
      }
      setPending(null);
    } catch (err: unknown) {
      setPendingError(getAdminUserErrorMessage(err, 'Không thể cập nhật tài khoản.'));
    } finally {
      setPendingBusy(false);
    }
  }

  function handleCreated(created: AdminStaffRowDto) {
    setShowForm(false);
    setNotice({ tone: 'success', text: `Đã thêm nhân sự ${created.fullName} (${created.email}).` });
    if (page !== 1) updateParams({ page: undefined });
    else void refetch();
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-2xl font-extrabold tracking-tight text-admin-navy">
          Nhân sự: Giảng viên và Quản trị viên
        </h1>
        <Button variant="admin-primary" onClick={() => setShowForm(true)}>
          + Thêm nhân sự
        </Button>
      </div>

      <InfoBanner>
        Mục này chỉ quản lý đội ngũ nội bộ (Giảng viên, Quản trị viên). Sinh viên được quản lý ở mục Sinh viên.
        Chỉ Quản trị viên truy cập.
      </InfoBanner>

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <input
          type="search"
          aria-label="Tìm theo họ tên hoặc email"
          placeholder="Tìm theo họ tên hoặc email"
          value={qInput}
          maxLength={100}
          onChange={(e) => setQInput(e.target.value)}
          className={`${FILTER_CLASSES} w-72`}
        />
        <select
          aria-label="Lọc theo vai trò"
          value={role ?? ''}
          onChange={(e) => updateParams({ role: e.target.value || undefined, page: undefined })}
          className={FILTER_CLASSES}
        >
          <option value="">Tất cả vai trò</option>
          {STAFF_ROLES.map((r) => (
            <option key={r} value={r}>
              {LABELS.role[r]}
            </option>
          ))}
        </select>
        <select
          aria-label="Lọc theo trạng thái"
          value={status ?? ''}
          onChange={(e) => updateParams({ status: e.target.value || undefined, page: undefined })}
          className={FILTER_CLASSES}
        >
          <option value="">Tất cả trạng thái</option>
          {USER_STATUSES.map((s) => (
            <option key={s} value={s}>
              {STAFF_STATUS_LABELS[s]}
            </option>
          ))}
        </select>
      </div>

      {notice ? <Alert tone={notice.tone}>{notice.text}</Alert> : null}

      {dataStatus === 'forbidden' ? (
        <ErrorState
          tone="admin"
          title="Không có quyền truy cập"
          message="Chỉ Quản trị viên được xem và quản lý nhân sự."
        />
      ) : dataStatus === 'error' ? (
        <ErrorState tone="admin" message={error ?? 'Không thể tải danh sách nhân sự.'} onRetry={() => void refetch()} />
      ) : (
        <div>
          <StaffTable
            rows={rows}
            loading={dataStatus === 'loading'}
            currentUserId={user?.id}
            busyIds={busyIds}
            onSave={handleSave}
            onToggleStatus={handleToggleStatus}
            onResetPassword={setResetTarget}
          />
          {meta ? (
            <AdminPager
              page={meta.page}
              pageSize={meta.pageSize}
              total={meta.total}
              totalPages={meta.totalPages}
              noun="nhân sự"
              onPageChange={(next) => updateParams({ page: next > 1 ? String(next) : undefined })}
            />
          ) : null}
        </div>
      )}

      {showForm ? <StaffFormDialog onClose={() => setShowForm(false)} onCreated={handleCreated} /> : null}

      {pending?.kind === 'lock' ? (
        <ConfirmDialog
          title="Khóa tài khoản"
          confirmLabel="Khóa tài khoản"
          confirmVariant="admin-danger"
          busy={pendingBusy}
          error={pendingError}
          onConfirm={() => void handleConfirmPending()}
          onCancel={() => setPending(null)}
        >
          <p>
            Khóa <strong className="text-slate-800">{pending.row.fullName}</strong> ({pending.row.email})? Người này
            sẽ bị đăng xuất và không đăng nhập lại được cho đến khi bạn mở khóa.
          </p>
        </ConfirmDialog>
      ) : null}

      {pending?.kind === 'role-warning' ? (
        <ConfirmDialog
          title="Đổi vai trò giảng viên đang phụ trách khóa"
          confirmLabel="Vẫn đổi vai trò"
          busy={pendingBusy}
          error={pendingError}
          onConfirm={() => void handleConfirmPending()}
          onCancel={() => setPending(null)}
        >
          <p>
            <strong className="text-slate-800">{pending.row.fullName}</strong> đang phụ trách{' '}
            <strong>{pending.row.managedCourseCount}</strong> khóa học.
          </p>
          <p>
            Sau khi đổi vai trò, các khóa học vẫn thuộc về người này; chỉ họ và Quản trị viên chỉnh sửa được. Hãy cân
            nhắc chuyển giao khóa học trước nếu cần.
          </p>
        </ConfirmDialog>
      ) : null}

      {resetTarget ? (
        <ResetPasswordDialog
          key={resetTarget.id}
          target={resetTarget}
          onClose={() => setResetTarget(null)}
        />
      ) : null}
    </div>
  );
}
