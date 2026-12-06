import { Suspense } from 'react';
import { AdminStudentAttemptView } from './AdminStudentAttemptView';

export const instant = false;

export default async function AdminStudentAttemptPage({
  params,
}: {
  params: Promise<{ examId: string; studentId: string }>;
}) {
  const { examId, studentId } = await params;

  return (
    <Suspense
      fallback={
        <div className="p-8 text-center text-sm text-slate-500">
          Đang tải chi tiết bài làm…
        </div>
      }
    >
      <AdminStudentAttemptView examId={examId} studentId={studentId} />
    </Suspense>
  );
}
