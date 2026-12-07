import { Suspense } from 'react';
import { AiDocumentsManager } from '@/components/admin/AiDocumentsManager';

export const instant = false;

export default async function AdminCourseAiDocsTabPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center text-sm text-slate-500">Đang tải tài liệu AI của khóa học…</div>
      }
    >
      <AiDocumentsManager courseId={courseId} />
    </Suspense>
  );
}
