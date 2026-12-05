---
id: adr-020-split-staff-students-reset-password
title: ADR-020 — Tách quản trị người dùng thành Nhân sự và Sinh viên; đặt lại mật khẩu bằng mật khẩu tạm
type: decision
status: proposed
tags: [adr, users, admin, auth, password]
related: [concept-admin-users-dashboard, concept-student-management, concept-auth, api-admin-users-dashboard, api-admin-students, adr-009-separate-admin-login-portal, adr-008-jwt-httponly-cookie, plan-phase-09-admin-dashboard-users, plan-phase-09b-admin-students, OPEN_QUESTIONS]
source: "UI ADMIN 06 (Quản lý nhân sự), 15, 16; sidebar nhóm Người dùng; KB 2026-12-05"
updated: 2026-12-05
---
# ADR-020 — Nhân sự / Sinh viên tách riêng; đặt lại mật khẩu

## Bối cảnh
Thiết kế mới đổi A06 từ "Người dùng" thành **"Nhân sự: Giảng viên và Quản trị viên"** (cột *Khóa phụ trách*, hành động *Đặt lại mật khẩu*) và thêm **A15/A16** quản lý sinh viên. Sidebar có nhóm **NGƯỜI DÙNG** gồm *Sinh viên* và *Nhân sự*. KB cũ chỉ có `GET/POST/PATCH /admin/users` và chưa có đặt lại mật khẩu. Hệ thống **chưa có SMTP** và **chưa có chức năng đổi mật khẩu** cho người dùng.

## Quyết định
1. **Hai namespace danh sách**: `GET/POST /admin/staff` (TEACHER/ADMIN) và `GET /admin/students…` ([[api-admin-students]]). Thao tác theo id dùng chung: `PATCH /admin/users/:userId`, `POST /admin/users/:userId/reset-password`.
2. Admin **chỉ tạo nhân sự** (`CreateStaffReq.role ∈ {TEACHER, ADMIN}`); sinh viên tự đăng ký. Không đổi vai trò từ/sang `STUDENT` qua API (`409 ROLE_CHANGE_NOT_ALLOWED`).
3. **Đặt lại mật khẩu** = server sinh mật khẩu tạm ngẫu nhiên, trả **một lần** cho Admin để chuyển cho người dùng; không email; không buộc đổi khi đăng nhập lần đầu (chưa có tính năng đổi mật khẩu).
4. Thêm `users.password_changed_at`; `authenticate` từ chối JWT có `iat` nhỏ hơn mốc này ⇒ **phiên cũ bị vô hiệu ngay** (cùng tinh thần "khóa có hiệu lực ngay"). Thêm `users.last_login_at` cho A15/A16 ([[database-migration-user-activity]]).
5. Admin không đặt lại mật khẩu / khóa / hạ vai trò **chính mình** (`409 CANNOT_MODIFY_SELF`).

## Phương án đã cân nhắc
| Phương án | Vì sao không chọn |
|---|---|
| Giữ một `/admin/users` + tham số `scope` | Hai màn có cột, KPI, quyền khác nhau; tách rõ DTO/route đơn giản hơn |
| Link đặt lại mật khẩu qua email | Chưa có hạ tầng email; ngoài phạm vi |
| Admin tự nhập mật khẩu mới | Admin biết mật khẩu người dùng đặt — mật khẩu sinh ngẫu nhiên an toàn hơn; vẫn dùng cho tạo nhân sự (mật khẩu tạm do Admin nhập, như UC13) |
| Bảng `password_resets` / token | Quá nặng cho nhu cầu hiện tại (YAGNI) |

## Hệ quả
- (+) Khớp A06/A15/A16; vô hiệu phiên cũ khi đặt lại mật khẩu; không thêm hạ tầng ngoài.
- (−) Đổi hợp đồng đã viết ở KB (chưa có code P09 nên chi phí thấp); cần cập nhật `api-contracts`, FILE_MAPPING_ADMIN AD-11.
- (−) Mật khẩu tạm đi qua kênh ngoài hệ thống (Admin chuyển tay) — rủi ro vận hành; Q-24 hỏi có cần "buộc đổi mật khẩu" + màn đổi mật khẩu hay không.
