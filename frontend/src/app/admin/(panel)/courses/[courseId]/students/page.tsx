import { Suspense } from 'react';
import { CourseStudentsTab } from './CourseStudentsTab';

export const instant = false;

export default async function AdminCourseStudentsPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center text-sm text-slate-500">
          Đang tải danh sách sinh viên…
        </div>
      }
    >
      <CourseStudentsTab courseId={courseId} />
    </Suspense>
  );
}
