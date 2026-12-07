'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { getAiCourses } from '@/services';
import type { AiCourseOptionDto } from '@/types';
import { StudentGuard } from '@/features/auth/guards';
import { getChatErrorMessage } from '@/features/ai/ai-errors';
import { ErrorState } from '@/components/ui/ErrorState';
import { buttonStyles } from '@/components/ui/Button';
import { cn } from '@/lib/cn';
import { ChatPanel } from './ChatPanel';

function pickInitialCourse(courses: AiCourseOptionDto[], preferredId: string | null): string | null {
  if (preferredId && courses.some((c) => c.id === preferredId)) return preferredId;
  const firstReady = courses.find((c) => c.hasReadyDocuments);
  return (firstReady ?? courses[0])?.id ?? null;
}

function AiAssistantContent() {
  const searchParams = useSearchParams();
  const preferredCourseId = searchParams.get('courseId');

  const [courses, setCourses] = useState<AiCourseOptionDto[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadCourses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAiCourses();
      setCourses(data);
      setSelectedId((prev) => prev ?? pickInitialCourse(data, preferredCourseId));
    } catch (err: unknown) {
      setError(getChatErrorMessage(err, 'Không thể tải danh sách khóa học.'));
    } finally {
      setLoading(false);
    }
  }, [preferredCourseId]);

  useEffect(() => {
    void loadCourses();
  }, [loadCourses]);

  const selected = courses.find((c) => c.id === selectedId) ?? null;

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Trợ lý AI</h1>
        <p className="mt-1 text-sm text-slate-500">
          Đặt câu hỏi về nội dung tài liệu của các khóa học bạn đã ghi danh. Câu trả lời luôn kèm nguồn trích dẫn.
        </p>
      </div>

      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-12 text-center text-slate-400">
          Đang tải danh sách khóa học…
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={() => void loadCourses()} />
      ) : courses.length === 0 ? (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-12 text-center">
          <p className="text-slate-500">Bạn chưa ghi danh khóa học nào nên chưa có tài liệu để hỏi.</p>
          <Link href="/courses" className={buttonStyles({ variant: 'client-primary' })}>
            Khám phá khóa học
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <aside className="lg:col-span-3" aria-label="Chọn khóa học">
            <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Khóa học của bạn</h2>
            <ul className="space-y-2">
              {courses.map((course) => {
                const active = course.id === selectedId;
                return (
                  <li key={course.id}>
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedId(course.id)}
                      className={cn(
                        'w-full rounded-xl border px-4 py-3 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-client-primary',
                        active
                          ? 'border-client-primary bg-client-primary-soft font-semibold text-client-primary'
                          : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50',
                      )}
                    >
                      <span className="block">{course.title}</span>
                      {!course.hasReadyDocuments ? (
                        <span className="mt-0.5 block text-xs font-normal text-slate-500">Chưa có tài liệu AI</span>
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          <div className="lg:col-span-9">
            {selected ? (
              <ChatPanel
                key={selected.id}
                courseId={selected.id}
                courseTitle={selected.title}
                hasReadyDocuments={selected.hasReadyDocuments}
              />
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}

/** C07 — Trợ lý AI: chỉ dành cho sinh viên (khách → đăng nhập; GV/Admin → /admin). */
export function AiAssistantView() {
  return (
    <StudentGuard>
      <AiAssistantContent />
    </StudentGuard>
  );
}
