'use client';

import { useState } from 'react';
import { LABELS, STAFF_ROLES } from '@/types';
import type { AdminStaffRowDto, StaffRole } from '@/types';
import { STAFF_STATUS_LABELS } from '@/features/admin/staff-labels';
import { Skeleton } from '@/components/ui/Skeleton';
import { cn } from '@/lib/cn';

export interface StaffChanges {
  role?: StaffRole;
  fullName?: string;
}

export interface StaffTableProps {
  rows: AdminStaffRowDto[];
  loading: boolean;
  /** Id của tài khoản đang đăng nhập: không cho tự đổi vai trò / tự khóa / tự đặt lại mật khẩu. */
  currentUserId: string | undefined;
  busyIds: ReadonlySet<string>;
  onSave: (row: AdminStaffRowDto, changes: StaffChanges) => void;
  onToggleStatus: (row: AdminStaffRowDto) => void;
  onResetPassword: (row: AdminStaffRowDto) => void;
}

const ACTION_BUTTON =
  'rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-admin-primary ' +
  'disabled:cursor-not-allowed disabled:opacity-50';

interface StaffRowProps {
  row: AdminStaffRowDto;
  isSelf: boolean;
  busy: boolean;
  onSave: StaffTableProps['onSave'];
  onToggleStatus: StaffTableProps['onToggleStatus'];
  onResetPassword: StaffTableProps['onResetPassword'];
}

const SELF_HINT = 'Không thể thao tác trên chính tài khoản của bạn';

function StaffRow({ row, isSelf, busy, onSave, onToggleStatus, onResetPassword }: StaffRowProps) {
  const [draftRole, setDraftRole] = useState<StaffRole>(row.role);
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(row.fullName);

  const trimmedName = draftName.trim();
  const nameValid = trimmedName.length >= 2 && trimmedName.length <= 100;
  const roleChanged = draftRole !== row.role;
  const nameChanged = editingName && trimmedName !== row.fullName;
  const canSave = !busy && (roleChanged || nameChanged) && (!nameChanged || nameValid);
  const locked = row.status === 'LOCKED';

  function handleSave() {
    onSave(row, {
      ...(roleChanged && { role: draftRole }),
      ...(nameChanged && { fullName: trimmedName }),
    });
  }

  return (
    <tr className="align-middle transition-colors hover:bg-slate-50/60">
      <td className="min-w-48 px-4 py-3.5">
        {editingName ? (
          <div className="space-y-1">
            <input
              type="text"
              aria-label={`Họ tên của ${row.fullName}`}
              value={draftName}
              maxLength={100}
              disabled={busy}
              onChange={(e) => setDraftName(e.target.value)}
              className="h-9 w-full rounded-lg border border-slate-300 bg-white px-2.5 text-sm text-admin-navy focus-visible:border-admin-primary focus-visible:outline-none"
            />
            {!nameValid ? <p className="text-[11px] text-status-danger-fg">Họ tên từ 2 đến 100 ký tự.</p> : null}
            <button
              type="button"
              onClick={() => {
                setEditingName(false);
                setDraftName(row.fullName);
              }}
              className="text-[11px] font-medium text-slate-500 hover:text-admin-navy"
            >
              Hủy sửa tên
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-x-2">
            <span className="font-semibold text-admin-navy">{row.fullName}</span>
            {isSelf ? (
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                Bạn
              </span>
            ) : null}
            <button
              type="button"
              disabled={busy}
              onClick={() => setEditingName(true)}
              className="text-[11px] font-medium text-admin-primary hover:underline disabled:opacity-50"
            >
              Sửa tên
            </button>
          </div>
        )}
      </td>

      <td className="px-4 py-3.5 text-slate-700">{row.email}</td>

      <td className="px-4 py-3.5">
        <select
          aria-label={`Vai trò của ${row.fullName}`}
          value={draftRole}
          disabled={busy || isSelf}
          title={isSelf ? SELF_HINT : undefined}
          onChange={(e) => setDraftRole(e.target.value as StaffRole)}
          className="h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-sm text-admin-navy focus-visible:border-admin-primary focus-visible:outline-none disabled:bg-slate-100"
        >
          {STAFF_ROLES.map((role) => (
            <option key={role} value={role}>
              {LABELS.role[role]}
            </option>
          ))}
        </select>
      </td>

      <td className="px-4 py-3.5 text-center tabular-nums text-slate-700">
        {row.role === 'ADMIN' && row.managedCourseCount === 0 ? '—' : row.managedCourseCount}
      </td>

      <td className="px-4 py-3.5">
        <span
          className={cn(
            'inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
            locked
              ? 'bg-status-danger-bg text-status-danger-fg'
              : 'bg-status-success-bg text-status-success-fg',
          )}
        >
          {STAFF_STATUS_LABELS[row.status]}
        </span>
      </td>

      <td className="px-4 py-3.5">
        <div className="flex flex-wrap justify-end gap-2">
          <button
            type="button"
            disabled={!canSave}
            onClick={handleSave}
            className={cn(
              ACTION_BUTTON,
              'border-admin-primary bg-admin-primary text-white hover:bg-admin-primary-hover',
            )}
          >
            Lưu
          </button>
          <button
            type="button"
            disabled={busy || isSelf}
            title={isSelf ? SELF_HINT : undefined}
            onClick={() => onToggleStatus(row)}
            className={cn(
              ACTION_BUTTON,
              locked
                ? 'border-slate-300 text-admin-navy hover:bg-admin-bg'
                : 'border-rose-200 text-rose-700 hover:bg-rose-50',
            )}
          >
            {locked ? 'Mở khóa' : 'Khóa'}
          </button>
          <button
            type="button"
            disabled={busy || isSelf}
            title={isSelf ? SELF_HINT : undefined}
            onClick={() => onResetPassword(row)}
            className={cn(ACTION_BUTTON, 'border-slate-300 text-admin-navy hover:bg-admin-bg')}
          >
            Đặt lại mật khẩu
          </button>
        </div>
      </td>
    </tr>
  );
}

/** Bảng nhân sự A06: Họ tên · Email · Vai trò · Khóa phụ trách · Trạng thái · Thao tác. */
export function StaffTable({
  rows,
  loading,
  currentUserId,
  busyIds,
  onSave,
  onToggleStatus,
  onResetPassword,
}: StaffTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-700">
            <tr>
              <th className="px-4 py-3">Họ tên</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Vai trò</th>
              <th className="px-4 py-3 text-center">Khóa phụ trách</th>
              <th className="px-4 py-3">Trạng thái</th>
              <th className="px-4 py-3 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              [0, 1, 2, 3, 4].map((i) => (
                <tr key={i} aria-hidden="true">
                  <td colSpan={6} className="px-4 py-3.5">
                    <Skeleton className="h-8 w-full" />
                  </td>
                </tr>
              ))
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-xs text-slate-500">
                  Không có nhân sự nào phù hợp với bộ lọc.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <StaffRow
                  // Đổi dữ liệu gốc (sau khi lưu) thì dựng lại hàng để bỏ bản nháp cũ
                  key={`${row.id}:${row.role}:${row.fullName}`}
                  row={row}
                  isSelf={row.id === currentUserId}
                  busy={busyIds.has(row.id)}
                  onSave={onSave}
                  onToggleStatus={onToggleStatus}
                  onResetPassword={onResetPassword}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
