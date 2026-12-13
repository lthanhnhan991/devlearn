'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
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
  reorderAdminQuestions,
} from '@/services';
import type {
  AdminCourseRowDto,
  AdminModuleDto,
  AdminExamRowDto,
  AdminExamDto,
  AdminQuestionDto,
  ExamStatus,
  QuestionInput,
  ImportQuestionsExecuteRes,
} from '@/types';
import { ApiError } from '@/lib/api-error';
import { buttonStyles } from '@/components/ui/Button';
import { cn } from '@/lib/cn';
import { QuestionEditorDrawer } from './QuestionEditorDrawer';
import { ImportQuestionsModal } from './ImportQuestionsModal';

const STATUS_BADGE: Record<ExamStatus, { label: string; className: string }> = {
  DRAFT: { label: 'Nháp', className: 'bg-slate-100 text-slate-700' },
  OPEN: { label: 'Đã xuất bản', className: 'bg-[#DCFCE7] text-emerald-800' },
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
  const [titleInput, setTitleInput] = useState('');
  const [durationInput, setDurationInput] = useState('15');
  const [passScoreInput, setPassScoreInput] = useState('5');
  const [savingSettings, setSavingSettings] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  // Question drawer (ADMIN · 04b)
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<AdminQuestionDto | null>(null);

  // Import JSON modal (ADMIN · 04c)
  const [importOpen, setImportOpen] = useState(false);

  // Delete / block dialogs (ADMIN · 04d)
  const [questionToDelete, setQuestionToDelete] = useState<AdminQuestionDto | null>(null);
  const [deletingQuestion, setDeletingQuestion] = useState(false);
  const [lastQuestionBlockedOpen, setLastQuestionBlockedOpen] = useState(false);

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

  // 3. Load selected exam detail
  const fetchExamDetail = useCallback(async (examId: string) => {
    if (!examId) return;
    try {
      setLoadingDetail(true);
      setActionError(null);
      const detail = await getAdminExam(examId);
      setExamDetail(detail);
      setTitleInput(detail.title);
      setDurationInput(String(detail.durationMinutes));
      setPassScoreInput(String(detail.passScore));
    } catch (err: unknown) {
      setActionError(err instanceof Error ? err.message : 'Không thể tải chi tiết bài kiểm tra.');
    } finally {
      setLoadingDetail(false);
    }
  }, []);

  useEffect(() => {
    if (selectedExamId) {
      void fetchExamDetail(selectedExamId);
    }
  }, [selectedExamId, fetchExamDetail]);

  const finalExam = useMemo(
    () => exams.find((e) => e.moduleId === null) ?? null,
    [exams],
  );
  const moduleExams = useMemo(
    () => exams.filter((e) => e.moduleId !== null),
    [exams],
  );
  const availableModulesForExam = useMemo(
    () => modules.filter((m) => !exams.some((e) => e.moduleId === m.id)),
    [modules, exams],
  );

  function showSuccessBanner(msg: string) {
    setStatusMessage(msg);
    setActionError(null);
  }

  function handleCourseChange(courseId: string) {
    setSelectedCourseId(courseId);
    setSelectedExamId('');
    setExamDetail(null);
    setStatusMessage(null);
    router.replace(`/admin/exams?courseId=${courseId}`);
  }

  function handleSelectExam(examId: string) {
    setSelectedExamId(examId);
    setStatusMessage(null);
    setActionError(null);
    router.replace(`/admin/exams?courseId=${selectedCourseId}&examId=${examId}`);
  }

  function openCreateFinalExamModal() {
    setNewExamModuleId('');
    setNewExamTitle('Kiểm tra cuối khóa');
    setNewExamDuration('20');
    setNewExamPassScore('5');
    setCreateExamError(null);
    setShowCreateModal(true);
  }

  function openCreateModuleExamModal() {
    const firstAvail = availableModulesForExam[0];
    if (!firstAvail) return;
    setNewExamModuleId(firstAvail.id);
    setNewExamTitle(`Kiểm tra ${firstAvail.title}`);
    setNewExamDuration('15');
    setNewExamPassScore('5');
    setCreateExamError(null);
    setShowCreateModal(true);
  }

  async function handleSaveSettings() {
    if (!examDetail) return;
    const trimmedTitle = titleInput.trim();
    const duration = Number(durationInput);
    const passScore = Number(passScoreInput);
    if (!trimmedTitle) {
      setActionError('Tên bài kiểm tra không được để trống.');
      return;
    }
    if (!Number.isInteger(duration) || duration < 1 || duration > 300) {
      setActionError('Thời gian làm bài phải là số nguyên từ 1 đến 300 phút.');
      return;
    }
    if (Number.isNaN(passScore) || passScore < 0 || passScore > 10) {
      setActionError('Điểm đạt phải từ 0 đến 10.');
      return;
    }

    try {
      setSavingSettings(true);
      setActionError(null);
      const updated = await updateAdminExam(examDetail.id, {
        title: trimmedTitle,
        durationMinutes: duration,
        passScore,
      });
      setExamDetail(updated);
      setExams((prev) =>
        prev.map((row) =>
          row.id === updated.id
            ? {
                ...row,
                title: updated.title,
                durationMinutes: updated.durationMinutes,
                passScore: updated.passScore,
              }
            : row,
        ),
      );
      showSuccessBanner('Đã lưu thông tin bài kiểm tra.');
    } catch (err: unknown) {
      setActionError(err instanceof Error ? err.message : 'Không thể lưu thông tin bài kiểm tra.');
    } finally {
      setSavingSettings(false);
    }
  }

  async function handleStatusChange(nextStatus: ExamStatus) {
    if (!examDetail || examDetail.status === nextStatus) return;
    try {
      setActionError(null);
      const updated = await updateAdminExamStatus(examDetail.id, nextStatus);
      setExamDetail(updated);
      setExams((prev) =>
        prev.map((row) => (row.id === updated.id ? { ...row, status: updated.status } : row)),
      );
      showSuccessBanner(`Đã chuyển trạng thái bài sang "${STATUS_BADGE[updated.status].label}".`);
    } catch (err: unknown) {
      setActionError(err instanceof Error ? err.message : 'Không thể chuyển trạng thái bài kiểm tra.');
    }
  }

  async function handleCreateExam() {
    if (!selectedCourseId) return;
    const title = newExamTitle.trim();
    const duration = Number(newExamDuration);
    const passScore = Number(newExamPassScore);
    if (!title) {
      setCreateExamError('Tên bài kiểm tra không được để trống.');
      return;
    }
    if (!Number.isInteger(duration) || duration < 1 || duration > 300) {
      setCreateExamError('Thời gian phải từ 1 đến 300 phút.');
      return;
    }
    if (Number.isNaN(passScore) || passScore < 0 || passScore > 10) {
      setCreateExamError('Điểm đạt phải từ 0 đến 10.');
      return;
    }

    try {
      setCreatingExam(true);
      setCreateExamError(null);
      const created = await createAdminExam(selectedCourseId, {
        title,
        moduleId: newExamModuleId ? newExamModuleId : null,
        durationMinutes: duration,
        passScore,
      });
      setShowCreateModal(false);
      await fetchCourseExams(selectedCourseId, created.id);
      showSuccessBanner(`Đã tạo bài kiểm tra "${created.title}".`);
    } catch (err: unknown) {
      setCreateExamError(
        err instanceof ApiError
          ? err.message
          : err instanceof Error
            ? err.message
            : 'Không thể tạo bài kiểm tra.',
      );
    } finally {
      setCreatingExam(false);
    }
  }

  async function handleDeleteExam() {
    if (!examDetail) return;
    try {
      setActionError(null);
      await deleteAdminExam(examDetail.id);
      setDeletingExamConfirm(false);
      await fetchCourseExams(selectedCourseId);
      showSuccessBanner('Đã xóa bài kiểm tra.');
    } catch (err: unknown) {
      setDeletingExamConfirm(false);
      setActionError(err instanceof Error ? err.message : 'Không thể xóa bài kiểm tra.');
    }
  }

  function handleOpenNewQuestion() {
    setEditingQuestion(null);
    setDrawerOpen(true);
  }

  function handleOpenEditQuestion(q: AdminQuestionDto) {
    setEditingQuestion(q);
    setDrawerOpen(true);
  }

  async function handleSubmitQuestion(input: QuestionInput, saveAndContinue: boolean) {
    if (!examDetail) return;
    if (editingQuestion === null) {
      const created = await createAdminQuestion(examDetail.id, input);
      setExamDetail((prev) =>
        prev
          ? {
              ...prev,
              questionCount: prev.questionCount + 1,
              questions: [...prev.questions, created],
            }
          : prev,
      );
      setExams((prev) =>
        prev.map((row) =>
          row.id === examDetail.id ? { ...row, questionCount: row.questionCount + 1 } : row,
        ),
      );
      if (!saveAndContinue) {
        setDrawerOpen(false);
      }
      showSuccessBanner(`Đã thêm câu hỏi mới (tổng ${examDetail.questions.length + 1} câu).`);
    } else {
      const updated = await updateAdminQuestion(editingQuestion.id, input);
      const targetId = updated.replacedQuestionId ?? updated.id;
      setExamDetail((prev) =>
        prev
          ? {
              ...prev,
              questions: prev.questions.map((q) => (q.id === targetId ? updated : q)),
            }
          : prev,
      );
      setDrawerOpen(false);
      showSuccessBanner(
        updated.replacedQuestionId
          ? 'Đã tạo phiên bản câu hỏi mới (các lượt đã nộp vẫn giữ nguyên bản cũ).'
          : 'Đã cập nhật câu hỏi.',
      );
    }
  }

  function handleClickDeleteQuestion(q: AdminQuestionDto) {
    if (!examDetail) return;
    if (examDetail.status === 'OPEN' && examDetail.questions.length <= 1) {
      setLastQuestionBlockedOpen(true);
      return;
    }
    setQuestionToDelete(q);
  }

  async function handleConfirmDeleteQuestion() {
    if (!examDetail || !questionToDelete) return;
    try {
      setDeletingQuestion(true);
      setActionError(null);
      const res = await deleteAdminQuestion(questionToDelete.id);
      setQuestionToDelete(null);
      await fetchExamDetail(examDetail.id);
      setExams((prev) =>
        prev.map((row) =>
          row.id === examDetail.id
            ? { ...row, questionCount: Math.max(0, row.questionCount - 1) }
            : row,
        ),
      );
      showSuccessBanner(
        res.outcome === 'RETIRED'
          ? 'Đã gỡ câu hỏi khỏi đề (câu hỏi vẫn được giữ trong lịch sử các lượt đã nộp).'
          : 'Đã xóa vĩnh viễn câu hỏi khỏi đề.',
      );
    } catch (err: unknown) {
      setQuestionToDelete(null);
      setActionError(err instanceof Error ? err.message : 'Không thể gỡ câu hỏi.');
    } finally {
      setDeletingQuestion(false);
    }
  }

  async function handleMoveQuestion(index: number, direction: -1 | 1) {
    if (!examDetail) return;
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= examDetail.questions.length) return;

    const reordered = [...examDetail.questions];
    const [moved] = reordered.splice(index, 1);
    if (!moved) return;
    reordered.splice(targetIdx, 0, moved);

    const orderedIds = reordered.map((q) => q.id);
    try {
      await reorderAdminQuestions(examDetail.id, orderedIds);
      setExamDetail((prev) =>
        prev
          ? {
              ...prev,
              questions: reordered.map((q, idx) => ({ ...q, position: idx })),
            }
          : prev,
      );
      showSuccessBanner('Đã cập nhật thứ tự câu hỏi.');
    } catch (err: unknown) {
      setActionError(err instanceof Error ? err.message : 'Không thể sắp xếp câu hỏi.');
    }
  }

  async function handleImportedQuestions(res: ImportQuestionsExecuteRes) {
    setImportOpen(false);
    if (!examDetail) return;
    await fetchExamDetail(examDetail.id);
    await fetchCourseExams(selectedCourseId, examDetail.id);
    showSuccessBanner(
      res.mode === 'replace'
        ? `Đã nhập ${res.created} câu hỏi (gỡ mềm ${res.retired} câu cũ, xóa ${res.deleted} câu chưa thi).`
        : `Đã thêm ${res.created} câu hỏi vào cuối đề.`,
    );
  }

  if (loadingCourses) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
        Đang tải danh sách khóa học…
      </div>
    );
  }

  if (globalError) {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-800">
        {globalError}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* InfoBanner */}
      <div className="rounded-lg border border-blue-200 bg-blue-50/70 px-4 py-2 text-xs font-medium text-blue-800">
        Quản lý nội dung hiển thị ở CLIENT · Làm bài kiểm tra
      </div>

      {/* Header + Course Select */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Bài kiểm tra</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Soạn câu hỏi 2–8 lựa chọn (A–H), hỗ trợ Import JSON và bảo toàn lịch sử khi sửa đề.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={selectedCourseId}
            onChange={(e) => handleCourseChange(e.target.value)}
            aria-label="Chọn khóa học"
            className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-800 outline-none focus:border-admin-primary"
          >
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>

          {examDetail && (
            <Link
              href={`/admin/exam-stats?courseId=${selectedCourseId}&examId=${examDetail.id}`}
              className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
            >
              Xem thống kê
            </Link>
          )}
        </div>
      </div>

      {statusMessage && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-800">
          {statusMessage}
        </div>
      )}

      {actionError && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm text-rose-800">
          {actionError}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        {/* Left: Exam List (Cuối khóa + Theo module) */}
        <aside className="lg:col-span-4 rounded-xl border border-slate-200 bg-white p-4 space-y-5">
          <h2 className="text-sm font-bold text-slate-900">Bài kiểm tra của khóa</h2>

          {loadingExams ? (
            <p className="text-xs text-slate-500">Đang tải bài kiểm tra…</p>
          ) : (
            <>
              {/* Final exam section */}
              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  CUỐI KHÓA · TỐI ĐA 1 BÀI
                </p>

                {finalExam ? (
                  <button
                    type="button"
                    onClick={() => handleSelectExam(finalExam.id)}
                    className={cn(
                      'w-full rounded-lg border px-3.5 py-2.5 text-left transition-colors',
                      finalExam.id === selectedExamId
                        ? 'border-admin-primary bg-admin-primary/5'
                        : 'border-slate-200 bg-white hover:bg-slate-50',
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-900 truncate">
                        {finalExam.title}
                      </span>
                      <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700 shrink-0">
                        Cuối khóa
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                      {finalExam.questionCount} câu · {finalExam.durationMinutes} phút · {STATUS_BADGE[finalExam.status].label}
                    </p>
                  </button>
                ) : null}

                <button
                  type="button"
                  disabled={Boolean(finalExam)}
                  onClick={openCreateFinalExamModal}
                  className={cn(
                    'w-full rounded-lg border px-3 py-2 text-xs font-semibold transition-colors',
                    finalExam
                      ? 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'
                      : 'border-admin-primary text-admin-primary hover:bg-admin-primary/5',
                  )}
                >
                  + Tạo bài cuối khóa
                </button>
                {finalExam && (
                  <p className="text-[11px] text-slate-400">
                    Khóa này đã có bài cuối khóa nên không tạo thêm được.
                  </p>
                )}
              </div>

              {/* Module exams section */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  THEO MODULE
                </p>

                {moduleExams.length === 0 ? (
                  <p className="text-xs text-slate-500">Chưa có bài kiểm tra theo module.</p>
                ) : (
                  <div className="space-y-2">
                    {moduleExams.map((ex) => {
                      const isActive = ex.id === selectedExamId;
                      return (
                        <div key={ex.id} className="space-y-1">
                          {ex.moduleTitle && (
                            <p className="text-[11px] font-medium text-slate-500 truncate">
                              {ex.moduleTitle}
                            </p>
                          )}
                          <button
                            type="button"
                            onClick={() => handleSelectExam(ex.id)}
                            className={cn(
                              'w-full rounded-lg border px-3.5 py-2.5 text-left transition-colors',
                              isActive
                                ? 'border-admin-primary bg-admin-primary/5'
                                : 'border-slate-200 bg-white hover:bg-slate-50',
                            )}
                          >
                            <p className="text-sm font-semibold text-slate-900 truncate">
                              {ex.title}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                              {ex.questionCount} câu · {ex.durationMinutes} phút · {STATUS_BADGE[ex.status].label}
                            </p>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}

                <button
                  type="button"
                  disabled={availableModulesForExam.length === 0}
                  onClick={openCreateModuleExamModal}
                  className={cn(
                    'w-full rounded-lg border px-3 py-2 text-xs font-semibold transition-colors',
                    availableModulesForExam.length === 0
                      ? 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'
                      : 'border-admin-primary text-admin-primary hover:bg-admin-primary/5',
                  )}
                >
                  + Tạo bài theo module
                </button>
              </div>
            </>
          )}
        </aside>

        {/* Right: Exam Detail & Questions */}
        <section className="lg:col-span-8 rounded-xl border border-slate-200 bg-white p-6 space-y-6">
          {loadingDetail ? (
            <p className="text-sm text-slate-500">Đang tải chi tiết bài kiểm tra…</p>
          ) : !examDetail ? (
            <div className="py-12 text-center text-sm text-slate-500">
              Chọn hoặc tạo một bài kiểm tra ở cột bên trái để bắt đầu soạn câu hỏi.
            </div>
          ) : (
            <>
              {/* Exam Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">{examDetail.title}</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {examDetail.moduleTitle ? `Module: ${examDetail.moduleTitle}` : 'Bài kiểm tra cuối khóa'}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      'rounded-full px-3 py-1 text-xs font-semibold',
                      STATUS_BADGE[examDetail.status].className,
                    )}
                  >
                    {STATUS_BADGE[examDetail.status].label}
                  </span>
                </div>
              </div>

              {/* Exam Metadata + Status Controls */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="sm:col-span-6">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tên bài *
                  </label>
                  <input
                    type="text"
                    value={titleInput}
                    onChange={(e) => setTitleInput(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none focus:border-admin-primary"
                  />
                </div>

                <div className="sm:col-span-3">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Thời gian (phút) *
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={300}
                    value={durationInput}
                    onChange={(e) => setDurationInput(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none focus:border-admin-primary"
                  />
                </div>

                <div className="sm:col-span-3">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Điểm đạt (0–10) *
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={10}
                    step="0.25"
                    value={passScoreInput}
                    onChange={(e) => setPassScoreInput(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none focus:border-admin-primary"
                  />
                </div>
              </div>

              {/* Status transitions & Save/Delete */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-slate-600">Trạng thái:</span>
                  {(['DRAFT', 'OPEN', 'CLOSED'] as const).map((st) => {
                    const isCurrent = examDetail.status === st;
                    const disabled =
                      st === 'DRAFT' && examDetail.hasAttempts && examDetail.status !== 'DRAFT';
                    return (
                      <button
                        key={st}
                        type="button"
                        disabled={isCurrent || disabled}
                        onClick={() => void handleStatusChange(st)}
                        className={cn(
                          'rounded-lg border px-3 py-1 text-xs font-semibold transition-colors',
                          isCurrent
                            ? 'border-admin-primary bg-admin-primary text-white'
                            : disabled
                              ? 'border-slate-200 text-slate-300 cursor-not-allowed'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
                        )}
                      >
                        {STATUS_BADGE[st].label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={examDetail.hasAttempts}
                    onClick={() => setDeletingExamConfirm(true)}
                    title={
                      examDetail.hasAttempts
                        ? 'Không thể xóa bài đã có lượt làm'
                        : 'Xóa bài kiểm tra'
                    }
                    className={cn(
                      'rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors',
                      examDetail.hasAttempts
                        ? 'border-slate-200 text-slate-300 cursor-not-allowed'
                        : 'border-rose-300 text-rose-700 hover:bg-rose-50',
                    )}
                  >
                    Xóa bài kiểm tra
                  </button>
                  <button
                    type="button"
                    disabled={savingSettings}
                    onClick={() => void handleSaveSettings()}
                    className={buttonStyles({ variant: 'admin-primary', size: 'md' })}
                  >
                    {savingSettings ? 'Đang lưu…' : 'Lưu thông tin'}
                  </button>
                </div>
              </div>

              {/* Banner when hasAttempts (ADMIN · 04) */}
              {examDetail.hasAttempts && (
                <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-xs text-blue-900">
                  Bài này đã có <strong>{examDetail.attemptCount}</strong> lượt nộp. Sửa hoặc gỡ câu hỏi chỉ áp dụng cho lượt làm mới; các lượt đã nộp giữ nguyên câu hỏi, đáp án đã chọn và điểm.
                </div>
              )}

              {/* Questions List */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900">
                    Câu hỏi ({examDetail.questions.length})
                  </h3>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setImportOpen(true)}
                      className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
                    >
                      Import JSON
                    </button>
                    <button
                      type="button"
                      onClick={handleOpenNewQuestion}
                      className={buttonStyles({ variant: 'admin-primary', size: 'md' })}
                    >
                      + Thêm câu hỏi
                    </button>
                  </div>
                </div>

                {examDetail.questions.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-slate-200 p-8 text-center text-xs text-slate-500">
                    Chưa có câu hỏi nào. Hãy bấm <strong>+ Thêm câu hỏi</strong> hoặc <strong>Import JSON</strong>.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {examDetail.questions.map((q, idx) => {
                      const correctOpt = q.options.find((o) => o.isCorrect);
                      const correctPos = correctOpt ? correctOpt.position : 0;
                      const correctLetter = String.fromCharCode(65 + correctPos);

                      return (
                        <div
                          key={q.id}
                          className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="min-w-0 flex-1 flex items-start gap-3">
                            <span className="mt-0.5 text-xs font-bold text-slate-400 shrink-0">
                              {idx + 1}
                            </span>
                            <p className="text-sm font-medium text-slate-900 line-clamp-2">
                              {q.content}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                            <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
                              {q.options.length} lựa chọn
                            </span>
                            <span className="text-xs text-slate-600">
                              Đáp án đúng: <strong>{correctLetter}</strong>
                            </span>

                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => void handleMoveQuestion(idx, -1)}
                                title="Đưa lên"
                                className="rounded border border-slate-200 px-1.5 py-0.5 text-xs text-slate-600 hover:bg-slate-50 disabled:opacity-30"
                              >
                                ↑
                              </button>
                              <button
                                type="button"
                                disabled={idx === examDetail.questions.length - 1}
                                onClick={() => void handleMoveQuestion(idx, 1)}
                                title="Đưa xuống"
                                className="rounded border border-slate-200 px-1.5 py-0.5 text-xs text-slate-600 hover:bg-slate-50 disabled:opacity-30"
                              >
                                ↓
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleOpenEditQuestion(q)}
                              className="text-xs font-semibold text-admin-primary hover:underline"
                            >
                              Sửa
                            </button>
                            <button
                              type="button"
                              onClick={() => handleClickDeleteQuestion(q)}
                              className="text-xs font-semibold text-rose-600 hover:underline"
                            >
                              Gỡ
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <p className="text-[11px] text-slate-400">
                  Mỗi câu có 2 đến 8 lựa chọn (A–H). Điểm mỗi câu = 10 ÷ tổng số câu.
                </p>
              </div>
            </>
          )}
        </section>
      </div>

      {/* Drawer Thêm/Sửa câu hỏi (ADMIN · 04b) */}
      {examDetail && (
        <QuestionEditorDrawer
          open={drawerOpen}
          examTitle={examDetail.title}
          questionNumber={
            editingQuestion
              ? examDetail.questions.findIndex((q) => q.id === editingQuestion.id) + 1
              : examDetail.questions.length + 1
          }
          initialQuestion={editingQuestion}
          examHasAttempts={examDetail.hasAttempts}
          onClose={() => setDrawerOpen(false)}
          onSubmit={handleSubmitQuestion}
        />
      )}

      {/* Modal Import JSON (ADMIN · 04c) */}
      {examDetail && (
        <ImportQuestionsModal
          open={importOpen}
          examId={examDetail.id}
          examTitle={examDetail.title}
          currentQuestionCount={examDetail.questions.length}
          onClose={() => setImportOpen(false)}
          onImported={(res) => void handleImportedQuestions(res)}
        />
      )}

      {/* Modal xác nhận gỡ câu hỏi (ADMIN · 04d #1) */}
      {questionToDelete && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-slate-900">Gỡ câu hỏi khỏi đề?</h3>
            <p className="text-sm text-slate-600">
              {questionToDelete.isExposed
                ? 'Câu hỏi đã có lượt nộp bài nên sẽ được gỡ mềm và vẫn hiện trong lịch sử các lượt đã làm. Các lượt làm mới sẽ không còn câu này.'
                : 'Câu hỏi chưa có lượt nộp nào sẽ bị xóa vĩnh viễn khỏi đề.'}
            </p>
            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                disabled={deletingQuestion}
                onClick={() => setQuestionToDelete(null)}
                className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
              >
                Hủy
              </button>
              <button
                type="button"
                disabled={deletingQuestion}
                onClick={() => void handleConfirmDeleteQuestion()}
                className="rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-50"
              >
                {deletingQuestion ? 'Đang gỡ…' : 'Gỡ câu hỏi'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal chặn gỡ câu cuối cùng khi bài Đang mở (ADMIN · 04d #3) */}
      {lastQuestionBlockedOpen && examDetail && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              Bài đang xuất bản cần ít nhất 1 câu
            </h3>
            <p className="text-sm text-slate-600">
              Gỡ câu này sẽ làm bài «{examDetail.title}» không còn câu hỏi nào. Hãy đóng bài trước hoặc thêm câu khác rồi gỡ.
            </p>
            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setLastQuestionBlockedOpen(false)}
                className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
              >
                Đóng
              </button>
              {!examDetail.hasAttempts && (
                <button
                  type="button"
                  onClick={() => {
                    setLastQuestionBlockedOpen(false);
                    void handleStatusChange('DRAFT');
                  }}
                  className={buttonStyles({ variant: 'admin-primary', size: 'md' })}
                >
                  Chuyển về Bản nháp
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal tạo bài kiểm tra */}
      {showCreateModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              {newExamModuleId ? 'Tạo bài kiểm tra theo module' : 'Tạo bài kiểm tra cuối khóa'}
            </h3>

            {createExamError && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800">
                {createExamError}
              </div>
            )}

            <div className="space-y-3">
              {newExamModuleId && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Module *
                  </label>
                  <select
                    value={newExamModuleId}
                    onChange={(e) => setNewExamModuleId(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900"
                  >
                    {availableModulesForExam.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.title}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Tên bài kiểm tra *
                </label>
                <input
                  type="text"
                  value={newExamTitle}
                  onChange={(e) => setNewExamTitle(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900"
                />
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
                    value={newExamDuration}
                    onChange={(e) => setNewExamDuration(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900"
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
                    step="0.25"
                    value={newExamPassScore}
                    onChange={(e) => setNewExamPassScore(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                disabled={creatingExam}
                onClick={() => setShowCreateModal(false)}
                className={buttonStyles({ variant: 'admin-outline', size: 'md' })}
              >
                Hủy
              </button>
              <button
                type="button"
                disabled={creatingExam}
                onClick={() => void handleCreateExam()}
                className={buttonStyles({ variant: 'admin-primary', size: 'md' })}
              >
                {creatingExam ? 'Đang tạo…' : 'Tạo bài kiểm tra'}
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
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-slate-900">Xóa bài kiểm tra?</h3>
            <p className="text-sm text-slate-600">
              Bạn chắc chắn muốn xóa bài «{examDetail.title}» cùng toàn bộ câu hỏi bên trong?
            </p>
            <div className="flex justify-end gap-2.5 pt-2">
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
                Xóa bài
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
