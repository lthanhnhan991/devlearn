import { Suspense, type ReactNode } from 'react';
import { CourseDetailShell } from './CourseDetailShell';

export const instant = false;

export default async function AdminCourseDetailLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;

  return (
    <Suspense
      fallback={
        <div className="p-8 text-center text-sm text-slate-500">
          Đang tải chi tiết khóa học…
        </div>
      }
    >
      <CourseDetailShell courseId={courseId}>{children}</CourseDetailShell>
    </Suspense>
  );
}
