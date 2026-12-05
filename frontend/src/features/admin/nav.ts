import type { Role } from '@/types';

export interface AdminNavItem {
  href: string;
  label: string;
  roles: readonly Role[];
  /** Chỉ bật khi trang đích đã được triển khai (tránh link chết ở sidebar). */
  enabled: boolean;
}

export interface AdminNavGroup {
  title: string;
  items: readonly AdminNavItem[];
}

const ADMIN_NAV_GROUPS: readonly AdminNavGroup[] = [
  {
    title: 'TỔNG QUAN',
    items: [
      { href: '/admin', label: 'Dashboard', roles: ['TEACHER', 'ADMIN'], enabled: true },
    ],
  },
  {
    title: 'NỘI DUNG',
    items: [
      { href: '/admin/courses', label: 'Khóa học', roles: ['TEACHER', 'ADMIN'], enabled: true },
      { href: '/admin/topics', label: 'Chủ đề', roles: ['TEACHER', 'ADMIN'], enabled: true },
      { href: '/admin/lessons', label: 'Bài học', roles: ['TEACHER', 'ADMIN'], enabled: true },
      { href: '/admin/exams', label: 'Bài kiểm tra', roles: ['TEACHER', 'ADMIN'], enabled: false },
      // Q-25: Thống kê bài kiểm tra trên sidebar chỉ dành cho TEACHER; Admin vào A07 qua A04/A13 khi là chủ khóa
      { href: '/admin/exam-stats', label: 'Thống kê bài kiểm tra', roles: ['TEACHER'], enabled: false },
    ],
  },
  {
    title: 'TRỢ LÝ AI',
    items: [
      { href: '/admin/ai-documents', label: 'Tài liệu AI', roles: ['TEACHER', 'ADMIN'], enabled: false },
    ],
  },
  {
    title: 'NGƯỜI DÙNG',
    items: [
      { href: '/admin/students', label: 'Sinh viên', roles: ['ADMIN'], enabled: false },
      { href: '/admin/staff', label: 'Nhân sự', roles: ['ADMIN'], enabled: false },
    ],
  },
];

export function getAdminNavGroups(role: Role | undefined): AdminNavGroup[] {
  if (!role) return [];

  return ADMIN_NAV_GROUPS.map((group) => ({
    title: group.title,
    items: group.items.filter((item) => item.enabled && item.roles.includes(role)),
  })).filter((group) => group.items.length > 0);
}
