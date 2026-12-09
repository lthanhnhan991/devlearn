'use client';

import { useId, useState, type FormEvent } from 'react';
import { createAdminStaff } from '@/services';
import { LABELS, STAFF_ROLES, createStaffReqSchema, ERROR_CODES } from '@/types';
import type { AdminStaffRowDto, StaffRole } from '@/types';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/TextField';
import {
  getAdminUserErrorMessage,
  getFieldErrors,
  isApiErrorCode,
} from '@/features/admin/staff-errors';
import { AdminDialog } from './AdminDialog';

export interface StaffFormDialogProps {
  onClose: () => void;
  onCreated: (created: AdminStaffRowDto) => void;
}

type FieldName = 'fullName' | 'email' | 'password' | 'role';
type FieldErrors = Partial<Record<FieldName, string>>;

const FIELD_NAMES: readonly FieldName[] = ['fullName', 'email', 'password', 'role'];

function isFieldName(value: string): value is FieldName {
  return (FIELD_NAMES as readonly string[]).includes(value);
}

/** Hộp thoại "Thêm nhân sự" (G-20): Admin nhập họ tên, email, vai trò và mật khẩu tạm. */
export function StaffFormDialog({ onClose, onCreated }: StaffFormDialogProps) {
  const formId = useId();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<StaffRole>('TEACHER');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setFormError(null);

    const parsed = createStaffReqSchema.safeParse({ fullName, email, password, role });
    if (!parsed.success) {
      const errors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? '');
        if (isFieldName(key) && errors[key] === undefined) errors[key] = issue.message;
      }
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    try {
      const created = await createAdminStaff(parsed.data);
      onCreated(created);
    } catch (err: unknown) {
      if (isApiErrorCode(err, ERROR_CODES.EMAIL_TAKEN)) {
        setFieldErrors({ email: getAdminUserErrorMessage(err, 'Email này đã được sử dụng.') });
      } else if (isApiErrorCode(err, ERROR_CODES.VALIDATION_ERROR)) {
        const serverErrors: FieldErrors = {};
        for (const [key, message] of Object.entries(getFieldErrors(err))) {
          if (isFieldName(key)) serverErrors[key] = message;
        }
        setFieldErrors(serverErrors);
        if (Object.keys(serverErrors).length === 0) {
          setFormError(getAdminUserErrorMessage(err, 'Dữ liệu chưa hợp lệ.'));
        }
      } else {
        setFormError(getAdminUserErrorMessage(err, 'Không thể thêm nhân sự. Vui lòng thử lại.'));
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AdminDialog
      title="Thêm nhân sự"
      description="Tạo tài khoản Giảng viên hoặc Quản trị viên. Sinh viên tự đăng ký nên không tạo ở đây."
      onClose={submitting ? undefined : onClose}
      footer={
        <>
          <Button variant="admin-outline" disabled={submitting} onClick={onClose}>
            Hủy
          </Button>
          <Button type="submit" form={formId} variant="admin-primary" loading={submitting}>
            Thêm nhân sự
          </Button>
        </>
      }
    >
      <form id={formId} onSubmit={(e) => void handleSubmit(e)} noValidate className="space-y-4">
        {formError ? <Alert tone="danger">{formError}</Alert> : null}

        <TextField
          tone="admin"
          label="Họ tên"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          error={fieldErrors.fullName}
          autoComplete="off"
          maxLength={100}
        />

        <TextField
          tone="admin"
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={fieldErrors.email}
          autoComplete="off"
        />

        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${formId}-role`} className="text-sm font-semibold text-admin-navy">
            Vai trò
          </label>
          <select
            id={`${formId}-role`}
            value={role}
            onChange={(e) => setRole(e.target.value as StaffRole)}
            className="h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-base text-admin-navy focus-visible:border-admin-primary focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-admin-primary"
          >
            {STAFF_ROLES.map((r) => (
              <option key={r} value={r}>
                {LABELS.role[r]}
              </option>
            ))}
          </select>
          {fieldErrors.role ? <p className="text-sm text-status-danger-fg">{fieldErrors.role}</p> : null}
        </div>

        <div className="space-y-2">
          <TextField
            tone="admin"
            label="Mật khẩu tạm"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={fieldErrors.password}
            hint="Tối thiểu 8 ký tự, có cả chữ và số. Hãy gửi cho người dùng qua kênh riêng."
            autoComplete="new-password"
          />
          <label className="flex items-center gap-2 text-xs text-slate-600">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(e) => setShowPassword(e.target.checked)}
              className="size-4 rounded border-slate-300"
            />
            Hiện mật khẩu
          </label>
        </div>
      </form>
    </AdminDialog>
  );
}
