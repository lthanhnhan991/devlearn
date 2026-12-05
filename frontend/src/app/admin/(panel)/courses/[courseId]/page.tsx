import Link from 'next/link';
import { buttonStyles } from '@/components/ui/Button';

export const instant = false;

export default async function AdminCourseDetailPlaceholderPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex items-center gap-1.5">
            <Link href="/admin/courses" className="hover:text-admin-primary">
              Khóa học
            </Link>
            <span>›</span>
            <span className="text-slate-700 font-medium">Chi tiết khóa học</span>
          </nav>
          <h1 className="mt-1 text-2xl font-bold text-admin-navy">
            Chi tiết khóa học (Tổng quan)
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href={`/admin/lessons?courseId=${courseId}`}
            className={buttonStyles({ variant: 'admin-primary', size: 'md' })}
          >
            Soạn bài học
          </Link>
          <Link
            href="/admin/courses"
            className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
          >
            ← Danh sách khóa học
          </Link>
        </div>
      </div>

      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-2">
        <p className="text-sm font-semibold text-slate-800">
          Khung màn hình Chi tiết khóa học (ADMIN · 13) đã sẵn sàng cho Phase 06b.
        </p>
        <p className="text-xs text-slate-500">
          Các tab Tổng quan · Nội dung · Sinh viên · Bài kiểm tra · Tài liệu AI sẽ được nối dữ liệu ở Phase 06b.
        </p>
      </div>
    </div>
  );
}
