'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getCourseStructure } from '@/services';
import type { AdminCourseStructureDto } from '@/types';
import { buttonStyles } from '@/components/ui/Button';

export default function AdminCourseContentTabPage() {
  const params = useParams<{ courseId: string }>();
  const courseId = params.courseId;
  const [structure, setStructure] = useState<AdminCourseStructureDto | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const data = await getCourseStructure(courseId);
        setStructure(data);
      } finally {
        setLoading(false);
      }
    }
    void load();
  }, [courseId]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-slate-900">Nội dung khóa học (chỉ đọc)</h2>
        <Link
          href={`/admin/lessons?courseId=${courseId}`}
          className={buttonStyles({ variant: 'admin-primary', size: 'md' })}
        >
          Soạn bài học
        </Link>
      </div>

      {loading ? (
        <p className="text-xs text-slate-400">Đang tải cấu trúc bài học…</p>
      ) : !structure || structure.modules.length === 0 ? (
        <p className="text-xs text-slate-500">Khóa học chưa có module nào.</p>
      ) : (
        <div className="space-y-3">
          {structure.modules.map((m, mIdx) => (
            <div key={m.id} className="rounded-xl border border-slate-200 p-4 space-y-2">
              <p className="text-sm font-bold text-slate-800">
                Module {mIdx + 1}: {m.title}
              </p>
              <ul className="space-y-1 pl-4 text-xs text-slate-600">
                {m.lessons.map((l) => (
                  <li key={l.id} className="flex items-center justify-between">
                    <span>
                      {l.contentType === 'VIDEO' ? '🎬' : '📄'} {l.title}
                    </span>
                    <span className={l.isPublished ? 'text-emerald-700' : 'text-amber-700'}>
                      {l.isPublished ? 'Đã xuất bản' : 'Bản nháp'}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
