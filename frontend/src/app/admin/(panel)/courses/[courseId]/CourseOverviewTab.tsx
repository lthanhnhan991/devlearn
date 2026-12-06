'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getAdminCourseOverview } from '@/services';
import type { AdminCourseOverviewDto } from '@/types';
import { LABELS } from '@/types';
import { buttonStyles } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function CourseOverviewTab({ courseId }: { courseId: string }) {
  const [data, setData] = useState<AdminCourseOverviewDto | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const res = await getAdminCourseOverview(courseId);
        setData(res);
      } finally {
        setLoading(false);
      }
    }
    void load();
  }, [courseId]);

  if (loading || !data) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-400">
        Đang tải tổng quan khóa học…
      </div>
    );
  }

  const { course, summary, progressDistribution, structure } = data;
  const totalEnrolled = summary.enrolledCount;
  const durationHours = (course.totalDurationMinutes / 60).toFixed(1);

  const distributionRows = [
    { label: 'Chưa bắt đầu', value: progressDistribution.notStarted },
    { label: '1–49%', value: progressDistribution.low },
    { label: '50–99%', value: progressDistribution.mid },
    { label: '100%', value: progressDistribution.full },
  ];

  return (
    <div className="space-y-6">
      {/* 4 StatCards theo ADMIN · 13 */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Sinh viên đã đăng ký</p>
          <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
            {summary.enrolledCount}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Tiến độ trung bình</p>
          <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
            {summary.averageProgress}%
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Đã hoàn thành khóa</p>
          <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
            {summary.completedCount}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Điểm kiểm tra trung bình</p>
          <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
            {summary.averageExamScore !== null ? `${summary.averageExamScore}/10` : '—'}
          </p>
        </div>
      </div>

      {/* 2-Column Info & Distribution */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Thông tin khóa học */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <h2 className="text-sm font-bold text-slate-900">Thông tin khóa học</h2>
          <dl className="space-y-3 text-xs">
            <div className="grid grid-cols-3 gap-2">
              <dt className="text-slate-500">Mô tả</dt>
              <dd className="col-span-2 text-slate-800">{course.description}</dd>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <dt className="text-slate-500">Chủ đề</dt>
              <dd className="col-span-2 font-medium text-slate-800">{course.topic.name}</dd>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <dt className="text-slate-500">Cấp độ</dt>
              <dd className="col-span-2 font-medium text-slate-800">
                {LABELS.level[course.level]}
              </dd>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <dt className="text-slate-500">Thời lượng</dt>
              <dd className="col-span-2 font-medium text-slate-800">{durationHours} giờ</dd>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <dt className="text-slate-500">Giảng viên</dt>
              <dd className="col-span-2 font-medium text-slate-800">{course.teacher.fullName}</dd>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <dt className="text-slate-500">Ngày tạo</dt>
              <dd className="col-span-2 font-medium text-slate-800">
                {formatDate(course.createdAt)}
              </dd>
            </div>
            <div className="grid grid-cols-3 gap-2 items-center">
              <dt className="text-slate-500">Trạng thái</dt>
              <dd className="col-span-2">
                <span
                  className={cn(
                    'inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                    course.status === 'PUBLISHED'
                      ? 'bg-[#DCFCE7] text-emerald-800'
                      : 'bg-[#FEF3C7] text-amber-800',
                  )}
                >
                  {course.status === 'PUBLISHED' ? 'Đã xuất bản' : 'Bản nháp'}
                </span>
              </dd>
            </div>
          </dl>
        </div>

        {/* Phân bố tiến độ của sinh viên */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <h2 className="text-sm font-bold text-slate-900">Phân bố tiến độ của sinh viên</h2>
          <div className="space-y-4 pt-1">
            {distributionRows.map((row) => {
              const pct =
                totalEnrolled > 0 ? Math.round((row.value / totalEnrolled) * 100) : 0;
              return (
                <div key={row.label} className="grid grid-cols-12 items-center gap-3 text-xs">
                  <span className="col-span-3 text-slate-600 font-medium">{row.label}</span>
                  <div className="col-span-8 h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-admin-primary transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="col-span-1 text-right font-bold text-slate-900 tabular-nums">
                    {row.value}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Cấu trúc nội dung */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <h2 className="text-sm font-bold text-slate-900">Cấu trúc nội dung</h2>
          <Link
            href={`/admin/lessons?courseId=${courseId}`}
            className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
          >
            Soạn bài học
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-700">
              <tr>
                <th className="px-6 py-3">Module</th>
                <th className="px-6 py-3">Bài học</th>
                <th className="px-6 py-3">Bài kiểm tra</th>
                <th className="px-6 py-3">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {structure.modules.map((m, idx) => (
                <tr key={m.id} className="hover:bg-slate-50/60">
                  <td className="px-6 py-3.5 font-medium text-slate-900">
                    Module {idx + 1}: {m.title}
                  </td>
                  <td className="px-6 py-3.5 text-slate-700 tabular-nums">
                    {m.publishedLessonCount}/{m.lessonCount}
                  </td>
                  <td className="px-6 py-3.5 text-slate-700 tabular-nums">{m.examCount}</td>
                  <td className="px-6 py-3.5">
                    <span
                      className={cn(
                        'inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold',
                        m.status === 'PUBLISHED'
                          ? 'bg-[#DCFCE7] text-emerald-800'
                          : 'bg-[#FEF3C7] text-amber-800',
                      )}
                    >
                      {m.status === 'PUBLISHED' ? 'Đã xuất bản' : 'Bản nháp'}
                    </span>
                  </td>
                </tr>
              ))}

              {structure.finalExam && (
                <tr className="bg-slate-50/40">
                  <td className="px-6 py-3.5 font-semibold text-slate-900">
                    {structure.finalExam.title} (Cuối khóa)
                  </td>
                  <td className="px-6 py-3.5 text-slate-400">—</td>
                  <td className="px-6 py-3.5 text-slate-700">1</td>
                  <td className="px-6 py-3.5">
                    <span className="inline-flex rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-admin-primary">
                      {LABELS.examStatus[structure.finalExam.status]}
                    </span>
                  </td>
                </tr>
              )}

              {structure.modules.length === 0 && !structure.finalExam && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-xs text-slate-400">
                    Khóa học chưa có module nào.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
