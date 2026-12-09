import React, { useState, useEffect, useCallback } from 'react';
import { Chapter, Question } from '../types/math.ts';
import { MathView } from './MathView.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import { useMathRender } from '../context/MathRenderContext.tsx';
import {
  Search,
  PlusCircle,
  Edit2,
  Trash2,
  HelpCircle,
  Lock,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
} from 'lucide-react';

interface QuestionBankViewProps {
  chapters: Chapter[];
  initialLessonFilter?: number | null;
  userRole?: 'admin' | 'student';
  onAddNew: () => void;
  onEdit: (q: Question) => void;
  onRefreshNeeded: () => void;
}

export const QuestionBankView: React.FC<QuestionBankViewProps> = ({
  chapters,
  initialLessonFilter,
  userRole = 'student',
  onAddNew,
  onEdit,
  onRefreshNeeded,
}) => {
  const { getIdToken } = useAuth();
  const { isMathReady, prepareExamMath } = useMathRender();
  const [selectedPart, setSelectedPart] = useState<'ALL' | 1 | 2 | 3>('ALL');
  const [selectedChapterId, setSelectedChapterId] = useState<number | 'ALL'>('ALL');
  const [selectedLessonId, setSelectedLessonId] = useState<number | 'ALL'>(initialLessonFilter || 'ALL');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedExplanation, setExpandedExplanation] = useState<Record<number, boolean>>({});
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const isAdmin = userRole === 'admin';
  const PAGE_SIZE = 20;

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    if (initialLessonFilter) {
      setSelectedLessonId(initialLessonFilter);
      setPage(1);
      for (const ch of chapters) {
        if (ch.lessons.some((l) => l.id === initialLessonFilter)) {
          setSelectedChapterId(ch.id);
          break;
        }
      }
    }
  }, [initialLessonFilter, chapters]);

  const fetchQuestionsPage = useCallback(async () => {
    if (!isAdmin) {
      setQuestions([]);
      setTotalCount(0);
      setTotalPages(1);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const token = await getIdToken();
      if (!token) {
        setQuestions([]);
        setTotalCount(0);
        setTotalPages(1);
        return;
      }

      const params = new URLSearchParams({
        page: String(page),
        limit: String(PAGE_SIZE),
      });
      if (selectedPart !== 'ALL') params.set('part', String(selectedPart));
      if (selectedChapterId !== 'ALL') params.set('chapterId', String(selectedChapterId));
      if (selectedLessonId !== 'ALL') params.set('lessonId', String(selectedLessonId));
      if (selectedDifficulty !== 'ALL') params.set('difficulty', selectedDifficulty);
      if (debouncedSearch.trim()) params.set('q', debouncedSearch.trim());

      const res = await fetch(`/api/questions?${params.toString()}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        const data = await res.json();
        const items: Question[] = Array.isArray(data) ? data : data.items || [];
        const mathStrings: string[] = [];
        for (const q of items) {
          if (q.content) mathStrings.push(q.content);
          if (q.optionA) mathStrings.push(q.optionA);
          if (q.optionB) mathStrings.push(q.optionB);
          if (q.optionC) mathStrings.push(q.optionC);
          if (q.optionD) mathStrings.push(q.optionD);
          if (q.explanation) mathStrings.push(q.explanation);
          if (q.subOptionsJson) {
            try {
              const subs = typeof q.subOptionsJson === 'string' ? JSON.parse(q.subOptionsJson) : q.subOptionsJson;
              if (Array.isArray(subs)) {
                for (const s of subs) {
                  if (s?.content) mathStrings.push(String(s.content));
                }
              }
            } catch {
              // ignore parse failure during prewarm
            }
          }
        }
        await prepareExamMath(mathStrings, 'Đang định dạng công thức KaTeX cho ngân hàng câu hỏi...');

        if (Array.isArray(data)) {
          setQuestions(items);
          setTotalCount(items.length);
          setTotalPages(1);
        } else {
          setQuestions(items);
          setTotalCount(data.total || 0);
          setTotalPages(data.totalPages || 1);
        }
      }
    } catch (err) {
      console.error('Error fetching question bank:', err);
    } finally {
      setLoading(false);
    }
  }, [isAdmin, getIdToken, page, selectedPart, selectedChapterId, selectedLessonId, selectedDifficulty, debouncedSearch, prepareExamMath]);

  useEffect(() => {
    if (chapters.length > 0) {
      fetchQuestionsPage();
    }
  }, [chapters, fetchQuestionsPage]);

  const handleDelete = async (questionId: number) => {
    if (!isAdmin) {
      setActionError('Chỉ Quản trị viên mới có quyền xóa câu hỏi.');
      return;
    }

    try {
      setActionError(null);
      setDeletingId(questionId);
      const token = await getIdToken();
      if (!token) {
        setActionError('Vui lòng đăng nhập bằng tài khoản Quản trị viên.');
        return;
      }

      const res = await fetch(`/api/questions/${questionId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Không thể xóa câu hỏi');
      }

      setConfirmDeleteId(null);
      fetchQuestionsPage();
      onRefreshNeeded();
    } catch (err: any) {
      setActionError(err.message || 'Lỗi khi xóa câu hỏi');
    } finally {
      setDeletingId(null);
    }
  };

  const availableLessons =
    selectedChapterId === 'ALL'
      ? chapters.flatMap((c) => c.lessons)
      : chapters.find((c) => c.id === selectedChapterId)?.lessons || [];

  const getQuestionLocation = (lessonId: number) => {
    for (const ch of chapters) {
      const les = ch.lessons.find((l) => l.id === lessonId);
      if (les) {
        return {
          chapterTitle: ch.title,
          lessonTitle: les.title,
        };
      }
    }
    return { chapterTitle: 'Toán 10', lessonTitle: `Bài ${lessonId}` };
  };

  if (!isAdmin) {
    return (
      <div className="p-12 text-center rounded-2xl bg-white border border-stone-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <Lock className="w-11 h-11 text-stone-300 mx-auto mb-3" />
        <h2 className="font-display text-base font-bold text-[#0F1B33]">
          Khu vực dành riêng cho Quản trị viên
        </h2>
        <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
          Chỉ Quản trị viên đã đăng nhập mới có quyền xem và chỉnh sửa ngân hàng câu hỏi.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Bộ lọc và thanh tìm kiếm */}
      <div className="p-5 rounded-2xl bg-white border border-stone-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.04)] space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm nội dung câu hỏi, công thức, đáp án..."
              className="w-full pl-10 pr-14 py-2.5 rounded-xl border border-stone-200 text-sm focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700 focus:outline-hidden bg-[#FAF9F6]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500 hover:text-[#0F1B33] cursor-pointer"
              >
                Xóa
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onAddNew}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs sm:text-sm transition-colors shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            Thêm câu hỏi mới
          </button>
        </div>

        {/* Tab lọc theo 3 Phần chuẩn Bộ GD&ĐT */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              setSelectedPart('ALL');
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedPart === 'ALL'
                ? 'bg-[#0F1B33] text-white'
                : 'bg-stone-100 text-slate-700 hover:bg-stone-200/80'
            }`}
          >
            Tất cả phần
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedPart(1);
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedPart === 1
                ? 'bg-blue-700 text-white'
                : 'bg-stone-100 text-slate-700 hover:bg-stone-200/80'
            }`}
          >
            Phần I: 4 lựa chọn
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedPart(2);
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedPart === 2
                ? 'bg-blue-700 text-white'
                : 'bg-stone-100 text-slate-700 hover:bg-stone-200/80'
            }`}
          >
            Phần II: Đúng / Sai
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedPart(3);
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedPart === 3
                ? 'bg-blue-700 text-white'
                : 'bg-stone-100 text-slate-700 hover:bg-stone-200/80'
            }`}
          >
            Phần III: Trả lời ngắn
          </button>
        </div>

        {/* Lọc theo Chương, Bài học và Độ khó */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-stone-100 text-xs">
          <div>
            <label className="block text-slate-500 font-semibold mb-1.5">Chương học</label>
            <select
              value={selectedChapterId}
              onChange={(e) => {
                const val = e.target.value === 'ALL' ? 'ALL' : Number(e.target.value);
                setSelectedChapterId(val);
                setSelectedLessonId('ALL');
                setPage(1);
              }}
              className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-white font-medium text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700"
            >
              <option value="ALL">Tất cả {chapters.length} chương</option>
              {chapters.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-500 font-semibold mb-1.5">Bài học</label>
            <select
              value={selectedLessonId}
              onChange={(e) => {
                const val = e.target.value === 'ALL' ? 'ALL' : Number(e.target.value);
                setSelectedLessonId(val);
                setPage(1);
              }}
              className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-white font-medium text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700"
            >
              <option value="ALL">Tất cả bài học</option>
              {availableLessons.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-500 font-semibold mb-1.5">Mức độ nhận thức</label>
            <select
              value={selectedDifficulty}
              onChange={(e) => {
                setSelectedDifficulty(e.target.value);
                setPage(1);
              }}
              className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-white font-medium text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700"
            >
              <option value="ALL">Tất cả mức độ</option>
              <option value="NHAN_BIET">Nhận biết</option>
              <option value="THONG_HIEU">Thông hiểu</option>
              <option value="VAN_DUNG">Vận dụng</option>
              <option value="VAN_DUNG_CAO">Vận dụng cao</option>
            </select>
          </div>
        </div>
      </div>

      {actionError && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center justify-between gap-3">
          <span>{actionError}</span>
          <button
            type="button"
            onClick={() => setActionError(null)}
            className="text-xs font-semibold text-rose-700 hover:text-rose-900 shrink-0 cursor-pointer"
          >
            Đóng
          </button>
        </div>
      )}

      {/* Danh sách câu hỏi */}
      {loading || !isMathReady ? (
        <div className="space-y-4" aria-busy="true" aria-label="Đang tải ngân hàng câu hỏi và công thức toán">
          {[0, 1, 2].map((idx) => (
            <div key={idx} className="p-5 sm:p-6 rounded-2xl bg-white border border-stone-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.04)] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                <div className="h-4 w-56 rounded bg-stone-200 animate-pulse" />
                <div className="h-4 w-24 rounded bg-stone-100 animate-pulse" />
              </div>
              <div className="space-y-2">
                <div className="h-5 w-4/5 rounded bg-stone-200/80 animate-pulse" />
                <div className="h-5 w-2/3 rounded bg-stone-200/60 animate-pulse" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[0, 1, 2, 3].map((opt) => (
                  <div key={opt} className="h-12 rounded-xl bg-stone-100 animate-pulse" />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : questions.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-white border border-stone-200/90">
          <HelpCircle className="w-11 h-11 text-stone-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800">Không tìm thấy câu hỏi phù hợp</h3>
          <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto">
            Thử thay đổi tiêu chí lọc để xem các câu hỏi khác trong ngân hàng Toán 10.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
            <span className="text-xs font-medium text-slate-600 tabular-nums">
              Tìm thấy <strong className="text-[#0F1B33]">{totalCount.toLocaleString('vi-VN')}</strong> câu hỏi · Trang{' '}
              <strong className="text-blue-700">{page}</strong> / {totalPages}
            </span>

            {totalPages > 1 && (
              <div className="flex items-center gap-1.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page <= 1}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Trước
                </button>
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page >= totalPages}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Sau <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {questions.map((q, idx) => {
            const loc = getQuestionLocation(q.lessonId);
            const isExpOpen = expandedExplanation[q.id] ?? false;
            const globalIndex = (page - 1) * PAGE_SIZE + idx + 1;
            const partLabel =
              q.part === 2
                ? 'Phần II (Đúng/Sai)'
                : q.part === 3
                ? 'Phần III (Trả lời ngắn)'
                : 'Phần I (4 lựa chọn)';
            const diffLabel =
              q.difficulty === 'NHAN_BIET'
                ? 'Nhận biết'
                : q.difficulty === 'THONG_HIEU'
                ? 'Thông hiểu'
                : q.difficulty === 'VAN_DUNG'
                ? 'Vận dụng'
                : 'Vận dụng cao';

            return (
              <article
                key={q.id}
                className="p-5 sm:p-6 rounded-2xl bg-white border border-stone-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-stone-300 transition-colors"
              >
                {/* Header câu hỏi dạng văn bản gọn gàng */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3.5 pb-3 border-b border-stone-100">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
                    <span className="font-mono font-bold text-[#0F1B33]">#{globalIndex}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-blue-700">{partLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{diffLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate max-w-xs text-slate-600" title={loc.lessonTitle}>
                      {loc.lessonTitle}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 self-end sm:self-auto shrink-0">
                    <button
                      type="button"
                      onClick={() => onEdit(q)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                      title="Chỉnh sửa câu hỏi"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      Sửa
                    </button>
                    {confirmDeleteId === q.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleDelete(q.id)}
                          disabled={deletingId === q.id}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 disabled:opacity-50 rounded-lg transition-colors cursor-pointer"
                        >
                          {deletingId === q.id ? 'Đang xóa...' : 'Xác nhận xóa'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="inline-flex items-center px-2 py-1.5 text-xs font-semibold text-slate-600 hover:bg-stone-100 rounded-lg transition-colors cursor-pointer"
                        >
                          Hủy
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(q.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                        title="Xóa câu hỏi"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Xóa
                      </button>
                    )}
                  </div>
                </div>

                {/* Đề bài */}
                <div className="text-base font-medium text-[#0F1B33] mb-4 leading-relaxed">
                  <MathView content={q.content} />
                </div>

                {/* PHẦN I: 4 Đáp án */}
                {q.part === 1 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4 text-sm">
                    {(['A', 'B', 'C', 'D'] as const).map((opt) => {
                      const optKey = `option${opt}` as keyof Question;
                      const optText = String(q[optKey] || '');
                      const isCorrect = q.correctAnswer === opt;

                      return (
                        <div
                          key={opt}
                          className={`p-3 rounded-xl border flex items-start gap-2.5 ${
                            isCorrect
                              ? 'bg-emerald-50/70 border-emerald-300 font-semibold text-emerald-950'
                              : 'bg-[#FAF9F6] border-stone-200/80 text-slate-700'
                          }`}
                        >
                          <span
                            className={`w-6 h-6 rounded-md font-mono font-bold text-xs flex items-center justify-center shrink-0 ${
                              isCorrect ? 'bg-emerald-600 text-white' : 'bg-stone-200 text-slate-700'
                            }`}
                          >
                            {opt}
                          </span>
                          <div className="flex-1">
                            <MathView content={optText} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* PHẦN II: 4 Ý Đúng / Sai */}
                {q.part === 2 && q.subOptionsJson && (
                  <div className="space-y-2 mb-4 text-xs sm:text-sm">
                    {(() => {
                      try {
                        const subs =
                          typeof q.subOptionsJson === 'string'
                            ? JSON.parse(q.subOptionsJson)
                            : q.subOptionsJson;
                        return subs.map((sub: any) => (
                          <div
                            key={sub.label}
                            className="p-3 rounded-xl border border-stone-200 bg-[#FAF9F6] flex items-center justify-between gap-3"
                          >
                            <div className="flex items-start gap-2">
                              <span className="font-mono font-bold uppercase w-5 text-center text-[#0F1B33] shrink-0">
                                {sub.label})
                              </span>
                              <MathView content={sub.content} />
                            </div>
                            <span
                              className={`text-xs font-bold shrink-0 ${
                                sub.isCorrect ? 'text-emerald-700' : 'text-rose-700'
                              }`}
                            >
                              {sub.isCorrect ? 'ĐÚNG' : 'SAI'}
                            </span>
                          </div>
                        ));
                      } catch {
                        return null;
                      }
                    })()}
                  </div>
                )}

                {/* PHẦN III: Đáp án ngắn */}
                {q.part === 3 && (
                  <div className="p-3 rounded-xl bg-[#FAF9F6] border border-stone-200 text-xs sm:text-sm text-slate-700 font-semibold mb-4 flex items-center gap-2.5">
                    <span>Đáp án ngắn:</span>
                    <span className="px-2.5 py-0.5 rounded-lg bg-white border border-stone-300 font-mono text-sm text-blue-700">
                      {q.shortAnswer}
                    </span>
                  </div>
                )}

                {/* Lời giải chi tiết */}
                {q.explanation && (
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedExplanation((prev) => ({
                          ...prev,
                          [q.id]: !prev[q.id],
                        }))
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 transition-colors cursor-pointer"
                    >
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isExpOpen ? 'rotate-180' : ''}`} />
                      {isExpOpen ? 'Ẩn lời giải' : 'Xem lời giải chi tiết'}
                    </button>

                    {isExpOpen && (
                      <div className="mt-2.5 p-4 rounded-xl bg-[#FAF9F6] border border-stone-200/80 text-sm text-slate-700">
                        <MathView content={q.explanation} />
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}

          {/* Bottom pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-3">
              <button
                type="button"
                onClick={() => {
                  setPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                disabled={page <= 1}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-xs font-semibold disabled:opacity-40 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" /> Trang trước
              </button>
              <span className="text-xs font-semibold text-slate-600 px-3 tabular-nums">
                Trang {page} / {totalPages}
              </span>
              <button
                type="button"
                onClick={() => {
                  setPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                disabled={page >= totalPages}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-stone-200 bg-white hover:bg-stone-50 text-xs font-semibold disabled:opacity-40 transition-colors cursor-pointer"
              >
                Trang sau <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default QuestionBankView;
