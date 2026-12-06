'use client';

import { useEffect, useState, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  listAdminCourses,
  getCourseStructure,
  listAdminCourseExams,
  createAdminExam,
  getAdminExam,
  updateAdminExam,
  updateAdminExamStatus,
  deleteAdminExam,
  createAdminQuestion,
  updateAdminQuestion,
  deleteAdminQuestion,
} from '@/services';
import type {
  AdminCourseRowDto,
  AdminModuleDto,
  AdminExamRowDto,
  AdminExamDto,
  AdminQuestionDto,
  ExamStatus,
} from '@/types';
import { ApiError } from '@/lib/api-error';
import { buttonStyles } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

const STATUS_BADGE: Record<ExamStatus, { label: string; className: string }> = {
  DRAFT: { label: 'Nháp', className: 'bg-slate-100 text-slate-700' },
  OPEN: { label: 'Đang mở', className: 'bg-[#DCFCE7] text-emerald-800' },
  CLOSED: { label: 'Đã đóng', className: 'bg-amber-100 text-amber-800' },
};

export function AdminExamsView() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialCourseId = searchParams.get('courseId');
  const initialExamId = searchParams.get('examId');

  const [courses, setCourses] = useState<AdminCourseRowDto[]>([]);
  const [selectedCourseId, setSelectedCourseId] = useState<string>(initialCourseId ?? '');
  const [modules, setModules] = useState<AdminModuleDto[]>([]);
  const [exams, setExams] = useState<AdminExamRowDto[]>([]);
  const [selectedExamId, setSelectedExamId] = useState<string>(initialExamId ?? '');
  const [examDetail, setExamDetail] = useState<AdminExamDto | null>(null);

  const [loadingCourses, setLoadingCourses] = useState(true);
  const [loadingExams, setLoadingExams] = useState(false);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [globalError, setGlobalError] = useState<string | null>(null);

  // Exam settings form
  const [durationInput, setDurationInput] = useState('15');
  const [passScoreInput, setPassScoreInput] = useState('5');
  const [savingSettings, setSavingSettings] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  // Question editor state
  const [editingQuestionId, setEditingQuestionId] = useState<string | 'NEW'>('NEW');
  const [qContent, setQContent] = useState('');
  const [qOptions, setQOptions] = useState<[string, string, string, string]>(['', '', '', '']);
  const [qCorrectIdx, setQCorrectIdx] = useState<number>(0);
  const [savingQuestion, setSavingQuestion] = useState(false);
  const [deletingQuestionConfirm, setDeletingQuestionConfirm] = useState(false);

  // Create exam modal (G-04)
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newExamTitle, setNewExamTitle] = useState('');
  const [newExamModuleId, setNewExamModuleId] = useState<string>('');
  const [newExamDuration, setNewExamDuration] = useState('15');
  const [newExamPassScore, setNewExamPassScore] = useState('5');
  const [creatingExam, setCreatingExam] = useState(false);
  const [createExamError, setCreateExamError] = useState<string | null>(null);

  // Delete exam confirm
  const [deletingExamConfirm, setDeletingExamConfirm] = useState(false);

  // 1. Load courses
  useEffect(() => {
    async function loadCourses() {
      try {
        setLoadingCourses(true);
        const res = await listAdminCourses({ page: 1, pageSize: 100, sort: 'newest' });
        const list = res.data ?? [];
        setCourses(list);
        if (!selectedCourseId && list.length > 0 && list[0]) {
          setSelectedCourseId(list[0].id);
        }
      } catch (err: unknown) {
        setGlobalError(
          err instanceof Error ? err.message : 'Không thể tải danh sách khóa học.',
        );
      } finally {
        setLoadingCourses(false);
      }
    }
    void loadCourses();
  }, [selectedCourseId]);

  // 2. Load exams & modules for selectedCourseId
  const fetchCourseExams = useCallback(async (courseId: string, preferredExamId?: string) => {
    if (!courseId) return;
    try {
      setLoadingExams(true);
      setActionError(null);
      const [examList, structure] = await Promise.all([
        listAdminCourseExams(courseId),
        getCourseStructure(courseId),
      ]);
      setExams(examList);
      setModules(structure.modules);

      const targetId =
        preferredExamId && examList.some((e) => e.id === preferredExamId)
          ? preferredExamId
          : examList[0]?.id ?? '';
      setSelectedExamId(targetId);
      if (!targetId) {
        setExamDetail(null);
      }
    } catch (err: unknown) {
      setActionError(err instanceof Error ? err.message : 'Không thể tải danh sách bài kiểm tra.');
    } finally {
      setLoadingExams(false);
    }
  }, []);

  useEffect(() => {
    if (selectedCourseId) {
      void fetchCourseExams(selectedCourseId, initialExamId ?? undefined);
    }
  }, [selectedCourseId, initialExamId, fetchCourseExams]);

  const populateQuestionEditor = useCallback((q: AdminQuestionDto | null) => {
    if (!q) {
      setEditingQuestionId('NEW');
      setQContent('');
      setQOptions(['', '', '', '']);
      setQCorrectIdx(0);
      return;
    }
    setEditingQuestionId(q.id);
    setQContent(q.content);
    const opts: [string, string, string, string] = [
      q.options[0]?.content ?? '',
      q.options[1]?.content ?? '',
      q.options[2]?.content ?? '',
      q.options[3]?.content ?? '',
    ];
    setQOptions(opts);
    const correctIndex = q.options.findIndex((o) => o.isCorrect);
    setQCorrectIdx(correctIndex >= 0 ? correctIndex : 0);
  }, []);

  // 3. Load exam detail
  const fetchExamDetail = useCallback(
    async (examId: string, selectQuestionId?: string) => {
      if (!examId) return;
      try {
        setLoadingDetail(true);
        setActionError(null);
        const detail = await getAdminExam(examId);
        setExamDetail(detail);
        setDurationInput(String(detail.durationMinutes));
        setPassScoreInput(String(detail.passScore));

        if (selectQuestionId === 'NEW') {
          populateQuestionEditor(null);
        } else if (selectQuestionId) {
          const found = detail.questions.find((q) => q.id === selectQuestionId) ?? null;
          populateQuestionEditor(found);
        } else {
          populateQuestionEditor(detail.questions[0] ?? null);
        }
      } catch (err: unknown) {
        setActionError(err instanceof Error ? err.message : 'Không thể tải chi tiết bài kiểm tra.');
      } finally {
        setLoadingDetail(false);
      }
    },
    [populateQuestionEditor],
  );

  useEffect(() => {
    if (selectedExamId) {
      void fetchExamDetail(selectedExamId);
    }
  }, [selectedExamId, fetchExamDetail]);

  function handleCourseChange(newCourseId: string) {
    setSelectedCourseId(newCourseId);
    setSelectedExamId('');
    setExamDetail(null);
    router.replace(`/admin/exams?courseId=${newCourseId}`);
  }

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    if (!examDetail) return;
    const durationMinutes = Number(durationInput);
    const passScore = Number(passScoreInput);
    if (!Number.isInteger(durationMinutes) || durationMinutes < 1 || durationMinutes > 300) {
      setActionError('Thời gian làm bài phải là số nguyên từ 1 đến 300 phút.');
      return;
    }
    if (Number.isNaN(passScore) || passScore < 0 || passScore > 10) {
      setActionError('Điểm đạt phải từ 0 đến 10.');
      return;
    }

    setSavingSettings(true);
    setActionError(null);
    setStatusMessage(null);
    try {
      const updated = await updateAdminExam(examDetail.id, { durationMinutes, passScore });
      setExamDetail(updated);
      setStatusMessage('Đã lưu cấu hình bài kiểm tra.');
      await fetchCourseExams(selectedCourseId, updated.id);
    } catch (err: unknown) {
      setActionError(err instanceof ApiError ? err.message : 'Không thể lưu cấu hình.');
    } finally {
      setSavingSettings(false);
    }
  }

  async function handleChangeStatus(nextStatus: ExamStatus) {
    if (!examDetail || examDetail.status === nextStatus) return;
    setActionError(null);
    setStatusMessage(null);
    try {
      const updated = await updateAdminExamStatus(examDetail.id, nextStatus);
      setExamDetail(updated);
      setStatusMessage(`Đã chuyển trạng thái bài kiểm tra sang "${STATUS_BADGE[nextStatus].label}".`);
      await fetchCourseExams(selectedCourseId, updated.id);
    } catch (err: unknown) {
      setActionError(err instanceof ApiError ? err.message : 'Không thể đổi trạng thái bài kiểm tra.');
    }
  }

  async function handleCreateExam(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedCourseId) return;
    setCreatingExam(true);
    setCreateExamError(null);
    try {
      const created = await createAdminExam(selectedCourseId, {
        title: newExamTitle.trim(),
        moduleId: newExamModuleId === '' ? null : newExamModuleId,
        durationMinutes: Number(newExamDuration),
        passScore: Number(newExamPassScore),
      });
      setShowCreateModal(false);
      setNewExamTitle('');
      setNewExamModuleId('');
      await fetchCourseExams(selectedCourseId, created.id);
    } catch (err: unknown) {
      setCreateExamError(err instanceof ApiError ? err.message : 'Không thể tạo bài kiểm tra.');
    } finally {
      setCreatingExam(false);
    }
  }

  async function handleDeleteExam() {
    if (!examDetail) return;
    setActionError(null);
    try {
      await deleteAdminExam(examDetail.id);
      setDeletingExamConfirm(false);
      setExamDetail(null);
      setSelectedExamId('');
      await fetchCourseExams(selectedCourseId);
    } catch (err: unknown) {
      setDeletingExamConfirm(false);
      setActionError(err instanceof ApiError ? err.message : 'Không thể xóa bài kiểm tra.');
    }
  }

  async function handleSaveQuestion(e: React.FormEvent) {
    e.preventDefault();
    if (!examDetail) return;
    if (examDetail.status !== 'DRAFT') {
      setActionError('Bài kiểm tra không ở trạng thái Nháp, không thể chỉnh sửa câu hỏi.');
      return;
    }

    setSavingQuestion(true);
    setActionError(null);
    setStatusMessage(null);
    try {
      const payload = {
        content: qContent.trim(),
        options: qOptions.map((content, idx) => ({
          content: content.trim(),
          isCorrect: idx === qCorrectIdx,
        })),
      };

      let savedId: string;
      if (editingQuestionId === 'NEW') {
        const created = await createAdminQuestion(examDetail.id, payload);
        savedId = created.id;
        setStatusMessage('Đã thêm câu hỏi mới.');
      } else {
        const updated = await updateAdminQuestion(editingQuestionId, payload);
        savedId = updated.id;
        setStatusMessage('Đã cập nhật câu hỏi.');
      }

      await fetchExamDetail(examDetail.id, savedId);
      await fetchCourseExams(selectedCourseId, examDetail.id);
    } catch (err: unknown) {
      setActionError(err instanceof ApiError ? err.message : 'Không thể lưu câu hỏi.');
    } finally {
      setSavingQuestion(false);
    }
  }

  async function handleDeleteQuestion() {
    if (!examDetail || editingQuestionId === 'NEW') return;
    setActionError(null);
    setStatusMessage(null);
    try {
      await deleteAdminQuestion(editingQuestionId);
      setDeletingQuestionConfirm(false);
      setStatusMessage('Đã xóa câu hỏi.');
      await fetchExamDetail(examDetail.id);
      await fetchCourseExams(selectedCourseId, examDetail.id);
    } catch (err: unknown) {
      setDeletingQuestionConfirm(false);
      setActionError(err instanceof ApiError ? err.message : 'Không thể xóa câu hỏi.');
    }
  }

  if (loadingCourses) {
    return (
      <div className="p-8 text-center text-sm text-slate-500">
        Đang tải danh sách khóa học…
      </div>
    );
  }

  const isDraft = examDetail?.status === 'DRAFT';

  return (
    <div className="space-y-6">
      {/* InfoBanner theo ADMIN · 04 */}
      <div className="inline-flex items-center rounded-lg border border-blue-200 bg-blue-50/70 px-3.5 py-2 text-xs font-medium text-blue-900">
        Quản lý nội dung hiển thị ở CLIENT · Làm bài kiểm tra
      </div>

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-4">
          <h1 className="text-2xl font-bold tracking-tight text-admin-navy">
            Bài kiểm tra trắc nghiệm
          </h1>

          <select
            aria-label="Chọn khóa học"
            value={selectedCourseId}
            onChange={(e) => handleCourseChange(e.target.value)}
            className="h-9 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800 focus-visible:border-admin-primary focus-visible:outline-none"
          >
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {examDetail && (
            <Link
              href={`/admin/exam-stats?courseId=${selectedCourseId}&examId=${examDetail.id}`}
              className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
            >
              Xem thống kê
            </Link>
          )}
          <button
            type="button"
            onClick={() => {
              setCreateExamError(null);
              setShowCreateModal(true);
            }}
            className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
          >
            + Tạo bài kiểm tra
          </button>
          <button
            type="button"
            disabled={!examDetail || !isDraft}
            onClick={() => populateQuestionEditor(null)}
            className={cn(
              buttonStyles({ variant: 'admin-primary', size: 'md' }),
              (!examDetail || !isDraft) && 'opacity-50 cursor-not-allowed',
            )}
          >
            + Thêm câu hỏi
          </button>
        </div>
      </div>

      {globalError && (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
          {globalError}
        </div>
      )}

      {/* Main 2-column layout theo ADMIN · 04 */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Left column (4 cols): Danh sách Bài kiểm tra */}
        <aside className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">Bài kiểm tra</h2>
            <span className="text-xs text-slate-500">{exams.length} bài</span>
          </div>

          {loadingExams ? (
            <p className="text-xs text-slate-400 py-4">Đang tải bài kiểm tra…</p>
          ) : exams.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 p-6 text-center space-y-3">
              <p className="text-xs text-slate-500">Khóa học này chưa có bài kiểm tra nào.</p>
              <button
                type="button"
                onClick={() => setShowCreateModal(true)}
                className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
              >
                + Tạo bài kiểm tra đầu tiên
              </button>
            </div>
          ) : (
            <div className="space-y-1.5">
              {exams.map((ex) => {
                const isSelected = ex.id === selectedExamId;
                const badge = STATUS_BADGE[ex.status];
                return (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => setSelectedExamId(ex.id)}
                    className={cn(
                      'w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors',
                      isSelected
                        ? 'bg-blue-50 text-admin-primary font-semibold'
                        : 'text-slate-700 hover:bg-slate-50',
                    )}
                  >
                    <div className="min-w-0 pr-2">
                      <p className="truncate">{ex.title}</p>
                      <p className="text-[11px] text-slate-500 font-normal">
                        {ex.questionCount} câu · {ex.attemptCount} lượt làm
                      </p>
                    </div>
                    <span
                      className={cn(
                        'shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold',
                        badge.className,
                      )}
                    >
                      {badge.label}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </aside>

        {/* Right column (8 cols): Cấu hình & Soạn câu hỏi */}
        <section className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-6">
          {!examDetail ? (
            <div className="py-12 text-center text-sm text-slate-500">
              {loadingDetail ? 'Đang tải chi tiết bài kiểm tra…' : 'Chọn hoặc tạo một bài kiểm tra ở cột bên trái.'}
            </div>
          ) : (
            <>
              {/* Trạng thái & Thao tác bài kiểm tra */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">{examDetail.title}</h2>
                  <p className="text-xs text-slate-500">
                    {examDetail.moduleTitle ? `Module: ${examDetail.moduleTitle}` : 'Bài kiểm tra cuối khóa'} · {examDetail.questions.length} câu hỏi
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {(['DRAFT', 'OPEN', 'CLOSED'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => void handleChangeStatus(st)}
                      className={cn(
                        'rounded-lg px-3 py-1.5 text-xs font-semibold border transition-colors',
                        examDetail.status === st
                          ? 'border-admin-primary bg-admin-primary text-white'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
                      )}
                    >
                      {STATUS_BADGE[st].label}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => setDeletingExamConfirm(true)}
                    className="rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                  >
                    Xóa bài
                  </button>
                </div>
              </div>

              {actionError && (
                <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800">
                  {actionError}
                </div>
              )}

              {statusMessage && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800">
                  {statusMessage}
                </div>
              )}

              {/* Form Thời gian & Điểm đạt */}
              <form onSubmit={handleSaveSettings} className="grid grid-cols-1 gap-4 sm:grid-cols-3 items-end">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Thời gian (phút)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={300}
                    value={durationInput}
                    onChange={(e) => setDurationInput(e.target.value)}
                    className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm focus-visible:border-admin-primary focus-visible:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Điểm đạt
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={10}
                    step="0.5"
                    value={passScoreInput}
                    onChange={(e) => setPassScoreInput(e.target.value)}
                    className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm focus-visible:border-admin-primary focus-visible:outline-none"
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={savingSettings}
                    className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
                  >
                    {savingSettings ? 'Đang lưu…' : 'Lưu cấu hình'}
                  </button>
                </div>
              </form>

              {/* Cảnh báo khi bài không ở trạng thái Nháp */}
              {!isDraft && (
                <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
                  Bài kiểm tra đang ở trạng thái <strong>{STATUS_BADGE[examDetail.status].label}</strong>. Để thêm, sửa hoặc xóa câu hỏi, hãy chuyển về trạng thái <strong>Nháp</strong> (chỉ được phép khi chưa có lượt làm).
                </div>
              )}

              {/* Danh sách câu hỏi hiện có */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-700">Danh sách câu hỏi:</p>
                <div className="flex flex-wrap gap-2">
                  {examDetail.questions.map((q, idx) => (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => populateQuestionEditor(q)}
                      className={cn(
                        'rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors',
                        editingQuestionId === q.id
                          ? 'border-admin-primary bg-admin-primary text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
                      )}
                    >
                      Câu {idx + 1}
                    </button>
                  ))}
                  {isDraft && (
                    <button
                      type="button"
                      onClick={() => populateQuestionEditor(null)}
                      className={cn(
                        'rounded-lg border border-dashed px-3 py-1.5 text-xs font-semibold transition-colors',
                        editingQuestionId === 'NEW'
                          ? 'border-admin-primary bg-blue-50 text-admin-primary'
                          : 'border-slate-300 text-slate-600 hover:bg-slate-50',
                      )}
                    >
                      + Câu mới
                    </button>
                  )}
                </div>
              </div>

              {/* QuestionEditor */}
              <form onSubmit={handleSaveQuestion} className="space-y-4 border-t border-slate-100 pt-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Câu hỏi {editingQuestionId === 'NEW' ? '(mới)' : ''}
                  </label>
                  <input
                    type="text"
                    required
                    disabled={!isDraft}
                    placeholder="[Nội dung câu hỏi]"
                    value={qContent}
                    onChange={(e) => setQContent(e.target.value)}
                    className="h-10 w-full rounded-lg border border-slate-300 px-3.5 text-sm disabled:bg-slate-50 focus-visible:border-admin-primary focus-visible:outline-none"
                  />
                </div>

                <div className="space-y-2.5">
                  {OPTION_LETTERS.map((letter, idx) => (
                    <div key={letter} className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="correct-option"
                        disabled={!isDraft}
                        checked={qCorrectIdx === idx}
                        onChange={() => setQCorrectIdx(idx)}
                        aria-label={`Chọn đáp án ${letter} là đúng`}
                        className="size-4 accent-admin-primary shrink-0"
                      />
                      <span className="text-sm font-semibold text-slate-700 w-5">{letter}:</span>
                      <input
                        type="text"
                        required
                        disabled={!isDraft}
                        placeholder={idx === 0 ? '[đáp án đúng]' : '[đáp án]'}
                        value={qOptions[idx]}
                        onChange={(e) => {
                          const next: [string, string, string, string] = [...qOptions] as [
                            string,
                            string,
                            string,
                            string,
                          ];
                          next[idx] = e.target.value;
                          setQOptions(next);
                        }}
                        className="h-9 flex-1 rounded-lg border border-slate-300 px-3 text-sm disabled:bg-slate-50 focus-visible:border-admin-primary focus-visible:outline-none"
                      />
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={!isDraft || savingQuestion}
                    className={cn(
                      buttonStyles({ variant: 'admin-primary', size: 'md' }),
                      (!isDraft || savingQuestion) && 'opacity-50 cursor-not-allowed',
                    )}
                  >
                    {savingQuestion ? 'Đang lưu…' : 'Lưu câu hỏi'}
                  </button>

                  {editingQuestionId !== 'NEW' && (
                    <button
                      type="button"
                      disabled={!isDraft}
                      onClick={() => setDeletingQuestionConfirm(true)}
                      className={cn(
                        'rounded-lg border border-rose-400 px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors',
                        !isDraft && 'opacity-50 cursor-not-allowed',
                      )}
                    >
                      Xóa
                    </button>
                  )}
                </div>
              </form>
            </>
          )}
        </section>
      </div>

      {/* Modal tạo bài kiểm tra (G-04) */}
      {showCreateModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
        >
          <form
            onSubmit={handleCreateExam}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl space-y-4"
          >
            <h3 className="text-lg font-bold text-admin-navy">Tạo bài kiểm tra mới</h3>

            {createExamError && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
                {createExamError}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tên bài kiểm tra *
              </label>
              <input
                type="text"
                required
                placeholder="VD: Kiểm tra Module 1"
                value={newExamTitle}
                onChange={(e) => setNewExamTitle(e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Thuộc module
              </label>
              <select
                value={newExamModuleId}
                onChange={(e) => setNewExamModuleId(e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm"
              >
                <option value="">Bài kiểm tra cuối khóa</option>
                {modules.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Thời gian (phút)
                </label>
                <input
                  type="number"
                  min={1}
                  max={300}
                  required
                  value={newExamDuration}
                  onChange={(e) => setNewExamDuration(e.target.value)}
                  className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Điểm đạt (0–10)
                </label>
                <input
                  type="number"
                  min={0}
                  max={10}
                  step="0.5"
                  required
                  value={newExamPassScore}
                  onChange={(e) => setNewExamPassScore(e.target.value)}
                  className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={creatingExam}
                className={buttonStyles({ variant: 'admin-primary', size: 'md' })}
              >
                {creatingExam ? 'Đang tạo…' : 'Tạo bài kiểm tra'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal xác nhận xóa câu hỏi */}
      {deletingQuestionConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-slate-900">Xác nhận xóa câu hỏi</h3>
            <p className="text-xs text-slate-600">
              Bạn có chắc chắn muốn xóa câu hỏi này khỏi bài kiểm tra?
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeletingQuestionConfirm(false)}
                className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={() => void handleDeleteQuestion()}
                className="rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700"
              >
                Xóa câu hỏi
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal xác nhận xóa bài kiểm tra */}
      {deletingExamConfirm && examDetail && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-slate-900">Xác nhận xóa bài kiểm tra</h3>
            <p className="text-xs text-slate-600">
              Bạn có chắc chắn muốn xóa bài <strong>{examDetail.title}</strong>? Nếu bài đã có lượt làm của sinh viên, hệ thống sẽ từ chối xóa.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeletingExamConfirm(false)}
                className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={() => void handleDeleteExam()}
                className="rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700"
              >
                Xóa bài kiểm tra
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
