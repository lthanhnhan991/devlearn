'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { listAdminCourseExams } from '@/services';
import type { AdminExamRowDto } from '@/types';
import { LABELS } from '@/types';
import { buttonStyles } from '@/components/ui/Button';

export default function AdminCourseExamsTabPage() {
  const params = useParams<{ courseId: string }>();
  const courseId = params.courseId;
  const [exams, setExams] = useState<AdminExamRowDto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const data = await listAdminCourseExams(courseId);
        setExams(data);
      } finally {
        setLoading(false);
      }
    }
    void load();
  }, [courseId]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-slate-900">Bài kiểm tra trong khóa</h2>
        <Link
          href={`/admin/exams?courseId=${courseId}`}
          className={buttonStyles({ variant: 'admin-primary', size: 'md' })}
        >
          Quản lý bài kiểm tra
        </Link>
      </div>

      {loading ? (
        <p className="text-xs text-slate-400">Đang tải danh sách bài kiểm tra…</p>
      ) : exams.length === 0 ? (
        <p className="text-xs text-slate-500">Khóa học chưa có bài kiểm tra nào.</p>
      ) : (
        <div className="divide-y divide-slate-100">
          {exams.map((ex) => (
            <div key={ex.id} className="flex items-center justify-between py-3 text-sm">
              <div>
                <p className="font-semibold text-slate-900">{ex.title}</p>
                <p className="text-xs text-slate-500">
                  {ex.questionCount} câu · {ex.durationMinutes} phút · Điểm đạt: {ex.passScore}/10 · {LABELS.examStatus[ex.status]}
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs font-semibold">
                <Link
                  href={`/admin/exams?courseId=${courseId}&examId=${ex.id}`}
                  className="text-admin-primary hover:underline"
                >
                  Soạn câu hỏi
                </Link>
                <Link
                  href={`/admin/exam-stats?courseId=${courseId}&examId=${ex.id}`}
                  className="text-slate-600 hover:text-admin-primary hover:underline"
                >
                  Xem thống kê
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
