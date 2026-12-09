import { Suspense } from 'react';
import { AdminStudentProfileView } from './AdminStudentProfileView';

export const instant = false;

export default async function AdminStudentProfilePage({
  params,
}: {
  params: Promise<{ studentId: string }>;
}) {
  const { studentId } = await params;
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center text-sm text-slate-500">
          Đang tải hồ sơ sinh viên…
        </div>
      }
    >
      <AdminStudentProfileView studentId={studentId} />
    </Suspense>
  );
}
