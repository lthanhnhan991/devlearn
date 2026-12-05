---
id: database-migration-user-activity
title: Migration `p05b_user_activity` — users.last_login_at, users.password_changed_at, chỉ mục role
type: database
status: proposed
tags: [database, migration, users, auth]
related: [database-erd, database-prisma-schema, adr-020-split-staff-students-reset-password, adr-021-derived-learning-activity, concept-auth, plan-phase-05b-admin-ui-sync]
source: "ADR-020, ADR-021; KB 2026-12-05"
updated: 2026-12-05
---
# Migration `p05b_user_activity`

Thêm **hai cột nullable** vào `users` và một chỉ mục; **không** đổi/xóa dữ liệu cũ, không backfill (giá trị cũ `NULL`). Do Tech Lead chạy: `cd backend && npm run prisma:migrate -- --name p05b_user_activity`.

| Thay đổi | Mục đích |
|---|---|
| `users.last_login_at timestamptz NULL` | "Đăng nhập gần nhất" ở A06/A15/A16; ghi khi đăng nhập thành công (cổng CLIENT và ADMIN) |
| `users.password_changed_at timestamptz NULL` | Đặt khi Admin đặt lại mật khẩu; `authenticate` bỏ qua JWT có `iat` < mốc này |
| `INDEX users(role)` | Lọc danh sách nhân sự / sinh viên theo `role` |

## Prisma (thêm vào model `User`, xem [[database-prisma-schema]])
```prisma
lastLoginAt       DateTime? @map("last_login_at")       @db.Timestamptz(6)
passwordChangedAt DateTime? @map("password_changed_at") @db.Timestamptz(6)
@@index([role])
```

## SQL tham chiếu
```sql
ALTER TABLE users ADD COLUMN last_login_at timestamptz NULL;
ALTER TABLE users ADD COLUMN password_changed_at timestamptz NULL;
CREATE INDEX users_role_idx ON users (role);
```

## Ghi chú
- So sánh `iat` (giây) với `floor(password_changed_at / 1000)`: token ký **cùng giây** với lúc đặt lại vẫn hợp lệ (đăng nhập ngay sau khi reset không bị loại).
- Ghi `last_login_at` lỗi **không** được chặn đăng nhập (bắt lỗi, log cảnh báo).
- Không thêm bảng mới ⇒ ERD không đổi ([[database-erd]]); các chỉ số hoạt động tính từ bảng sẵn có ([[adr-021-derived-learning-activity]]).
