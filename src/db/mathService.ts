import { db, shouldUseFallbackDb, isPgConnectionError, markDbUnavailable } from './index.ts';
import { chapters, lessons, questions, quizAttempts, users } from './schema.ts';
import { eq, desc, and, sql, ilike, or, inArray, notInArray, count } from 'drizzle-orm';
import { getOrCreateUser } from './users.ts';
import { ensureDbSeededOnce } from './seedData.ts';
import { getFallbackStore, FallbackQuestion } from './fallbackStore.ts';

function pickRandomItems<T>(arr: T[], limit: number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy.slice(0, limit);
}

function getFallbackNumericScore(a: { scoreScale10: string | null; score: number; totalQuestions: number }): number {
  if (a.scoreScale10) {
    const parsed = parseFloat(a.scoreScale10.trim().replace(',', '.'));
    if (!Number.isNaN(parsed)) return parsed;
  }
  if (!a.totalQuestions) return 0;
  return (a.score / a.totalQuestions) * 10;
}

const EXCLUDED_GUEST_UIDS = ['guest-student', 'anonymous-student'];

export function computeRankingScore(averageScore: number, totalAttempts: number): number {
  return Math.round((averageScore * 50 + totalAttempts * 1) * 100) / 100;
}

function resolveQuestionType(part?: number, explicitType?: string): string {
  if (explicitType) return explicitType;
  if (part === 2) return 'TRUE_FALSE';
  if (part === 3) return 'SHORT_ANSWER';
  return 'SINGLE_CHOICE';
}

// ==========================================
// 1. CURRICULUM WITH STATS
// ==========================================
function getCurriculumWithStatsFallback() {
  const store = getFallbackStore();
  const statsByLesson = new Map<
    number,
    { total: number; nhanBiet: number; thongHieu: number; vanDung: number; vanDungCao: number }
  >();

  for (const q of store.questions) {
    const curr = statsByLesson.get(q.lessonId) || {
      total: 0,
      nhanBiet: 0,
      thongHieu: 0,
      vanDung: 0,
      vanDungCao: 0,
    };
    curr.total += 1;
    if (q.difficulty === 'NHAN_BIET') curr.nhanBiet += 1;
    else if (q.difficulty === 'THONG_HIEU') curr.thongHieu += 1;
    else if (q.difficulty === 'VAN_DUNG') curr.vanDung += 1;
    else if (q.difficulty === 'VAN_DUNG_CAO') curr.vanDungCao += 1;
    statsByLesson.set(q.lessonId, curr);
  }

  return [...store.chapters]
    .sort((a, b) => a.orderIndex - b.orderIndex)
    .map((chap) => {
      const chapLessons = store.lessons
        .filter((l) => l.chapterId === chap.id)
        .sort((a, b) => a.orderIndex - b.orderIndex)
        .map((les) => {
          const s = statsByLesson.get(les.id) || {
            total: 0,
            nhanBiet: 0,
            thongHieu: 0,
            vanDung: 0,
            vanDungCao: 0,
          };
          return {
            ...les,
            questionCount: s.total,
            difficultyStats: {
              nhanBiet: s.nhanBiet,
              thongHieu: s.thongHieu,
              vanDung: s.vanDung,
              vanDungCao: s.vanDungCao,
            },
          };
        });

      return {
        ...chap,
        lessons: chapLessons,
        totalQuestions: chapLessons.reduce((sum, l) => sum + l.questionCount, 0),
      };
    });
}

export async function getCurriculumWithStats() {
  if (shouldUseFallbackDb()) {
    return getCurriculumWithStatsFallback();
  }
  try {
    await ensureDbSeededOnce();
    if (shouldUseFallbackDb()) return getCurriculumWithStatsFallback();

    const allChapters = await db.select().from(chapters).orderBy(chapters.orderIndex);
    const allLessons = await db.select().from(lessons).orderBy(lessons.orderIndex);
    const questionStats = await db
      .select({
        lessonId: questions.lessonId,
        difficulty: questions.difficulty,
        part: questions.part,
        total: count(),
      })
      .from(questions)
      .groupBy(questions.lessonId, questions.difficulty, questions.part);

    const statsByLesson = new Map<
      number,
      { total: number; nhanBiet: number; thongHieu: number; vanDung: number; vanDungCao: number }
    >();

    for (const row of questionStats) {
      const curr = statsByLesson.get(row.lessonId) || {
        total: 0,
        nhanBiet: 0,
        thongHieu: 0,
        vanDung: 0,
        vanDungCao: 0,
      };
      const n = Number(row.total) || 0;
      curr.total += n;
      if (row.difficulty === 'NHAN_BIET') curr.nhanBiet += n;
      else if (row.difficulty === 'THONG_HIEU') curr.thongHieu += n;
      else if (row.difficulty === 'VAN_DUNG') curr.vanDung += n;
      else if (row.difficulty === 'VAN_DUNG_CAO') curr.vanDungCao += n;
      statsByLesson.set(row.lessonId, curr);
    }

    return allChapters.map((chap) => {
      const chapLessons = allLessons
        .filter((l) => l.chapterId === chap.id)
        .map((les) => {
          const s = statsByLesson.get(les.id) || {
            total: 0,
            nhanBiet: 0,
            thongHieu: 0,
            vanDung: 0,
            vanDungCao: 0,
          };
          return {
            ...les,
            questionCount: s.total,
            difficultyStats: {
              nhanBiet: s.nhanBiet,
              thongHieu: s.thongHieu,
              vanDung: s.vanDung,
              vanDungCao: s.vanDungCao,
            },
          };
        });

      return {
        ...chap,
        lessons: chapLessons,
        totalQuestions: chapLessons.reduce((sum, l) => sum + l.questionCount, 0),
      };
    });
  } catch (error) {
    if (isPgConnectionError(error)) {
      markDbUnavailable(error);
      return getCurriculumWithStatsFallback();
    }
    console.error('Database query failed in getCurriculumWithStats:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

// ==========================================
// 2. QUESTIONS BY LESSON / PAGINATED / IDS
// ==========================================
function getQuestionsByLessonIdFallback(lessonId: number) {
  const store = getFallbackStore();
  return store.questions
    .filter((q) => q.lessonId === lessonId)
    .sort((a, b) => a.part - b.part || a.id - b.id);
}

export async function getQuestionsByLessonId(lessonId: number) {
  if (shouldUseFallbackDb()) {
    return getQuestionsByLessonIdFallback(lessonId);
  }
  try {
    await ensureDbSeededOnce();
    if (shouldUseFallbackDb()) return getQuestionsByLessonIdFallback(lessonId);

    return await db
      .select()
      .from(questions)
      .where(eq(questions.lessonId, lessonId))
      .orderBy(questions.part, questions.id);
  } catch (error) {
    if (isPgConnectionError(error)) {
      markDbUnavailable(error);
      return getQuestionsByLessonIdFallback(lessonId);
    }
    console.error('Database query failed in getQuestionsByLessonId:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

function getPaginatedQuestionsFallback(filter: {
  part?: number;
  chapterId?: number;
  lessonId?: number;
  difficulty?: string;
  search?: string;
  page?: number;
  limit?: number;
}) {
  const store = getFallbackStore();
  const page = Math.max(1, filter.page || 1);
  const limit = Math.min(100, Math.max(1, filter.limit || 20));
  const offset = (page - 1) * limit;

  let lessonIdSet: Set<number> | null = null;
  if (filter.lessonId) {
    lessonIdSet = new Set([filter.lessonId]);
  } else if (filter.chapterId) {
    const ids = store.lessons.filter((l) => l.chapterId === filter.chapterId).map((l) => l.id);
    if (!ids.length) {
      return { items: [], total: 0, page, limit, totalPages: 1 };
    }
    lessonIdSet = new Set(ids);
  }

  const pattern = filter.search?.trim().toLowerCase() || '';

  const filtered = store.questions
    .filter((q) => {
      if (filter.part && q.part !== filter.part) return false;
      if (lessonIdSet && !lessonIdSet.has(q.lessonId)) return false;
      if (filter.difficulty && q.difficulty !== filter.difficulty) return false;
      if (pattern) {
        const haystacks = [q.content, q.explanation, q.optionA, q.optionB, q.optionC, q.optionD];
        if (!haystacks.some((h) => h && h.toLowerCase().includes(pattern))) return false;
      }
      return true;
    })
    .sort((a, b) => a.lessonId - b.lessonId || a.part - b.part || a.id - b.id);

  const totalNum = filtered.length;
  const items = filtered.slice(offset, offset + limit);

  return {
    items,
    total: totalNum,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(totalNum / limit)),
  };
}

export async function getPaginatedQuestions(filter: {
  part?: number;
  chapterId?: number;
  lessonId?: number;
  difficulty?: string;
  search?: string;
  page?: number;
  limit?: number;
}) {
  if (shouldUseFallbackDb()) {
    return getPaginatedQuestionsFallback(filter);
  }
  try {
    await ensureDbSeededOnce();
    if (shouldUseFallbackDb()) return getPaginatedQuestionsFallback(filter);

    const page = Math.max(1, filter.page || 1);
    const limit = Math.min(100, Math.max(1, filter.limit || 20));
    const offset = (page - 1) * limit;

    const conditions: any[] = [];
    if (filter.part) conditions.push(eq(questions.part, filter.part));
    if (filter.lessonId) {
      conditions.push(eq(questions.lessonId, filter.lessonId));
    } else if (filter.chapterId) {
      const chapLessons = await db
        .select({ id: lessons.id })
        .from(lessons)
        .where(eq(lessons.chapterId, filter.chapterId));
      const lessonIds = chapLessons.map((l) => l.id);
      if (lessonIds.length === 0) {
        return { items: [], total: 0, page, limit, totalPages: 1 };
      }
      conditions.push(inArray(questions.lessonId, lessonIds));
    }
    if (filter.difficulty) {
      conditions.push(eq(questions.difficulty, filter.difficulty));
    }
    if (filter.search && filter.search.trim()) {
      const pattern = `%${filter.search.trim()}%`;
      conditions.push(
        or(
          ilike(questions.content, pattern),
          ilike(questions.explanation, pattern),
          ilike(questions.optionA, pattern),
          ilike(questions.optionB, pattern),
          ilike(questions.optionC, pattern),
          ilike(questions.optionD, pattern)
        )
      );
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const [{ total }] = await db
      .select({ total: count() })
      .from(questions)
      .where(whereClause);

    const items = await db
      .select()
      .from(questions)
      .where(whereClause)
      .orderBy(questions.lessonId, questions.part, questions.id)
      .limit(limit)
      .offset(offset);

    const totalNum = Number(total) || 0;
    return {
      items,
      total: totalNum,
      page,
      limit,
      totalPages: Math.max(1, Math.ceil(totalNum / limit)),
    };
  } catch (error) {
    if (isPgConnectionError(error)) {
      markDbUnavailable(error);
      return getPaginatedQuestionsFallback(filter);
    }
    console.error('Database query failed in getPaginatedQuestions:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

export async function getAllQuestions(filter?: { part?: number; lessonId?: number }) {
  if (shouldUseFallbackDb()) {
    const store = getFallbackStore();
    return store.questions
      .filter((q) => {
        if (filter?.part && q.part !== filter.part) return false;
        if (filter?.lessonId && q.lessonId !== filter.lessonId) return false;
        return true;
      })
      .sort((a, b) => a.part - b.part || a.id - b.id);
  }
  try {
    await ensureDbSeededOnce();
    const conditions: any[] = [];
    if (filter?.part) conditions.push(eq(questions.part, filter.part));
    if (filter?.lessonId) conditions.push(eq(questions.lessonId, filter.lessonId));
    const whereClause = conditions.length ? and(...conditions) : undefined;
    return await db
      .select()
      .from(questions)
      .where(whereClause)
      .orderBy(questions.part, questions.id);
  } catch (error) {
    if (isPgConnectionError(error)) {
      markDbUnavailable(error);
      return getAllQuestions(filter);
    }
    console.error('Database query failed in getAllQuestions:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

function getQuestionsByIdsFallback(ids: number[]) {
  if (!ids.length) return [];
  const store = getFallbackStore();
  const byId = new Map(store.questions.map((q) => [q.id, q]));
  return ids.map((id) => byId.get(id)).filter((q): q is FallbackQuestion => Boolean(q));
}

export async function getQuestionsByIds(ids: number[]) {
  if (!ids.length) return [];
  if (shouldUseFallbackDb()) {
    return getQuestionsByIdsFallback(ids);
  }
  try {
    await ensureDbSeededOnce();
    if (shouldUseFallbackDb()) return getQuestionsByIdsFallback(ids);

    const rows = await db.select().from(questions).where(inArray(questions.id, ids));
    const byId = new Map(rows.map((r) => [r.id, r]));
    return ids.map((id) => byId.get(id)).filter((q): q is NonNullable<typeof q> => Boolean(q));
  } catch (error) {
    if (isPgConnectionError(error)) {
      markDbUnavailable(error);
      return getQuestionsByIdsFallback(ids);
    }
    console.error('Database query failed in getQuestionsByIds:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

// ==========================================
// 3. STANDARD 22 EXAM & LESSON DETAIL
// ==========================================
function getStandard22ExamFallback(lessonId?: number) {
  const store = getFallbackStore();
  const lessonTitle = lessonId
    ? store.lessons.find((l) => l.id === lessonId)?.title || null
    : null;

  const pool = lessonId
    ? store.questions.filter((q) => q.lessonId === lessonId)
    : store.questions;

  const part1Questions = pickRandomItems(pool.filter((q) => q.part === 1), 12);
  const part2Questions = pickRandomItems(pool.filter((q) => q.part === 2), 4);
  const part3Questions = pickRandomItems(pool.filter((q) => q.part === 3), 6);

  return {
    id: lessonId ? `luyen-tap-bai-${lessonId}-chuan-22` : 'de-toan-10-chuan-2025',
    title: lessonTitle
      ? `Đề Luyện Tập Chuẩn 22 Câu • ${lessonTitle}`
      : 'Đề Thi Tổng Hợp Môn Toán 10 Chuẩn Mới 2025 (22 Câu)',
    description:
      'Cấu trúc chuẩn Bộ GD&ĐT (3 định dạng): 12 câu nhiều phương án lựa chọn (3.0đ), 4 câu Đúng/Sai (4.0đ) và 6 câu trả lời ngắn (3.0đ).',
    durationMinutes: lessonId ? 45 : 90,
    totalQuestions: part1Questions.length + part2Questions.length + part3Questions.length,
    part1: part1Questions,
    part2: part2Questions,
    part3: part3Questions,
  };
}

export async function getStandard22Exam(lessonId?: number) {
  if (shouldUseFallbackDb()) {
    return getStandard22ExamFallback(lessonId);
  }
  try {
    await ensureDbSeededOnce();
    if (shouldUseFallbackDb()) return getStandard22ExamFallback(lessonId);

    const part1Where = lessonId
      ? and(eq(questions.part, 1), eq(questions.lessonId, lessonId))
      : eq(questions.part, 1);
    const part2Where = lessonId
      ? and(eq(questions.part, 2), eq(questions.lessonId, lessonId))
      : eq(questions.part, 2);
    const part3Where = lessonId
      ? and(eq(questions.part, 3), eq(questions.lessonId, lessonId))
      : eq(questions.part, 3);

    let lessonTitle: string | null = null;
    if (lessonId) {
      const lessonRows = await db.select().from(lessons).where(eq(lessons.id, lessonId)).limit(1);
      lessonTitle = lessonRows[0]?.title || null;
    }

    const part1Questions = await db
      .select()
      .from(questions)
      .where(part1Where)
      .orderBy(sql`RANDOM()`)
      .limit(12);

    const part2Questions = await db
      .select()
      .from(questions)
      .where(part2Where)
      .orderBy(sql`RANDOM()`)
      .limit(4);

    const part3Questions = await db
      .select()
      .from(questions)
      .where(part3Where)
      .orderBy(sql`RANDOM()`)
      .limit(6);

    return {
      id: lessonId ? `luyen-tap-bai-${lessonId}-chuan-22` : 'de-toan-10-chuan-2025',
      title: lessonTitle
        ? `Đề Luyện Tập Chuẩn 22 Câu • ${lessonTitle}`
        : 'Đề Thi Tổng Hợp Môn Toán 10 Chuẩn Mới 2025 (22 Câu)',
      description:
        'Cấu trúc chuẩn Bộ GD&ĐT (3 định dạng): 12 câu nhiều phương án lựa chọn (3.0đ), 4 câu Đúng/Sai (4.0đ) và 6 câu trả lời ngắn (3.0đ).',
      durationMinutes: lessonId ? 45 : 90,
      totalQuestions: part1Questions.length + part2Questions.length + part3Questions.length,
      part1: part1Questions,
      part2: part2Questions,
      part3: part3Questions,
    };
  } catch (error) {
    if (isPgConnectionError(error)) {
      markDbUnavailable(error);
      return getStandard22ExamFallback(lessonId);
    }
    console.error('Database query failed in getStandard22Exam:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

function getLessonDetailFallback(lessonId: number) {
  const store = getFallbackStore();
  const lesson = store.lessons.find((l) => l.id === lessonId);
  if (!lesson) return null;
  const chapter = store.chapters.find((c) => c.id === lesson.chapterId) || null;
  return { ...lesson, chapter };
}

export async function getLessonDetail(lessonId: number) {
  if (shouldUseFallbackDb()) {
    return getLessonDetailFallback(lessonId);
  }
  try {
    await ensureDbSeededOnce();
    if (shouldUseFallbackDb()) return getLessonDetailFallback(lessonId);

    const lessonResult = await db.select().from(lessons).where(eq(lessons.id, lessonId)).limit(1);
    if (!lessonResult.length) return null;

    const lesson = lessonResult[0];
    const chapterResult = await db.select().from(chapters).where(eq(chapters.id, lesson.chapterId)).limit(1);

    return {
      ...lesson,
      chapter: chapterResult[0] || null,
    };
  } catch (error) {
    if (isPgConnectionError(error)) {
      markDbUnavailable(error);
      return getLessonDetailFallback(lessonId);
    }
    console.error('Database query failed in getLessonDetail:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

// ==========================================
// 4. CRUD QUESTION
// ==========================================
export async function createQuestion(data: {
  lessonId: number;
  part?: number;
  content: string;
  optionA?: string | null;
  optionB?: string | null;
  optionC?: string | null;
  optionD?: string | null;
  correctAnswer?: string | null;
  subOptionsJson?: string | null;
  shortAnswer?: string | null;
  explanation?: string | null;
  difficulty?: string;
  questionType?: string;
  createdBy?: string;
}) {
  const part = data.part || 1;
  const questionType = resolveQuestionType(part, data.questionType);

  if (shouldUseFallbackDb()) {
    const store = getFallbackStore();
    const now = new Date();
    const created: FallbackQuestion = {
      id: store.nextQuestionId++,
      lessonId: data.lessonId,
      part,
      content: data.content,
      optionA: part === 1 ? data.optionA || null : null,
      optionB: part === 1 ? data.optionB || null : null,
      optionC: part === 1 ? data.optionC || null : null,
      optionD: part === 1 ? data.optionD || null : null,
      correctAnswer: part === 1 && data.correctAnswer ? data.correctAnswer.toUpperCase() : null,
      subOptionsJson: part === 2 ? data.subOptionsJson || null : null,
      shortAnswer: part === 3 && data.shortAnswer ? data.shortAnswer.trim() : null,
      explanation: data.explanation || '',
      difficulty: data.difficulty || 'THONG_HIEU',
      questionType,
      createdBy: data.createdBy || 'Quản trị viên',
      createdAt: now,
      updatedAt: now,
    };
    store.questions.push(created);
    return created;
  }

  try {
    await ensureDbSeededOnce();
    const result = await db
      .insert(questions)
      .values({
        lessonId: data.lessonId,
        part,
        content: data.content,
        optionA: part === 1 ? data.optionA || null : null,
        optionB: part === 1 ? data.optionB || null : null,
        optionC: part === 1 ? data.optionC || null : null,
        optionD: part === 1 ? data.optionD || null : null,
        correctAnswer: part === 1 && data.correctAnswer ? data.correctAnswer.toUpperCase() : null,
        subOptionsJson: part === 2 ? data.subOptionsJson || null : null,
        shortAnswer: part === 3 && data.shortAnswer ? data.shortAnswer.trim() : null,
        explanation: data.explanation || '',
        difficulty: data.difficulty || 'THONG_HIEU',
        questionType,
        createdBy: data.createdBy || 'Quản trị viên',
      })
      .returning();

    return result[0];
  } catch (error) {
    if (isPgConnectionError(error)) {
      markDbUnavailable(error);
      return createQuestion(data);
    }
    console.error('Database query failed in createQuestion:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

export interface UpdateQuestionInput {
  lessonId?: number;
  part?: number;
  content?: string;
  optionA?: string | null;
  optionB?: string | null;
  optionC?: string | null;
  optionD?: string | null;
  correctAnswer?: string | null;
  subOptionsJson?: string | null;
  shortAnswer?: string | null;
  explanation?: string | null;
  difficulty?: string;
  questionType?: string;
}

function buildSanitizedQuestionPatch(data: UpdateQuestionInput) {
  const patch: Record<string, any> = {
    updatedAt: new Date(),
  };

  if (data.lessonId !== undefined) patch.lessonId = Number(data.lessonId);
  if (data.part !== undefined) {
    const p = Number(data.part);
    patch.part = p;
    patch.questionType = resolveQuestionType(p, data.questionType);
  } else if (data.questionType !== undefined) {
    patch.questionType = data.questionType;
  }
  if (data.content !== undefined) patch.content = data.content;
  if (data.optionA !== undefined) patch.optionA = data.optionA ?? null;
  if (data.optionB !== undefined) patch.optionB = data.optionB ?? null;
  if (data.optionC !== undefined) patch.optionC = data.optionC ?? null;
  if (data.optionD !== undefined) patch.optionD = data.optionD ?? null;
  if (data.correctAnswer !== undefined) {
    patch.correctAnswer = data.correctAnswer ? String(data.correctAnswer).trim().toUpperCase() : null;
  }
  if (data.subOptionsJson !== undefined) patch.subOptionsJson = data.subOptionsJson ?? null;
  if (data.shortAnswer !== undefined) {
    patch.shortAnswer = data.shortAnswer ? String(data.shortAnswer).trim() : null;
  }
  if (data.explanation !== undefined) patch.explanation = data.explanation ?? '';
  if (data.difficulty !== undefined) patch.difficulty = data.difficulty;

  return patch;
}

export async function updateQuestion(id: number, data: UpdateQuestionInput) {
  const patch = buildSanitizedQuestionPatch(data);

  if (shouldUseFallbackDb()) {
    const store = getFallbackStore();
    const existing = store.questions.find((q) => q.id === id);
    if (!existing) return null;
    Object.assign(existing, patch);
    return existing;
  }

  try {
    await ensureDbSeededOnce();
    const result = await db
      .update(questions)
      .set(patch)
      .where(eq(questions.id, id))
      .returning();

    return result[0] || null;
  } catch (error) {
    if (isPgConnectionError(error)) {
      markDbUnavailable(error);
      return updateQuestion(id, data);
    }
    console.error('Database query failed in updateQuestion:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

export async function deleteQuestion(id: number) {
  if (shouldUseFallbackDb()) {
    const store = getFallbackStore();
    const idx = store.questions.findIndex((q) => q.id === id);
    if (idx === -1) return { success: false, deleted: false };
    store.questions.splice(idx, 1);
    return { success: true, deleted: true };
  }

  try {
    await ensureDbSeededOnce();
    const deletedRows = await db
      .delete(questions)
      .where(eq(questions.id, id))
      .returning({ id: questions.id });
    return { success: deletedRows.length > 0, deleted: deletedRows.length > 0 };
  } catch (error) {
    if (isPgConnectionError(error)) {
      markDbUnavailable(error);
      return deleteQuestion(id);
    }
    console.error('Database query failed in deleteQuestion:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

// ==========================================
// 5. SCORING STANDARD 22
// ==========================================
export function calculateStandard22Score(
  questionsList: any[],
  userAnswers: {
    part1?: Record<number, string>;
    part2?: Record<number, Record<string, boolean>>;
    part3?: Record<number, string>;
  }
) {
  let part1Earned = 0;
  let part2Earned = 0;
  let part3Earned = 0;
  let totalCorrectItems = 0;

  const details: any[] = [];

  const part1Questions = questionsList.filter((q) => q.part === 1);
  for (const q of part1Questions) {
    const selected = (userAnswers.part1?.[q.id] || '').trim().toUpperCase();
    const isCorrect = Boolean(selected) && selected === (q.correctAnswer || '').toUpperCase();
    const earned = isCorrect ? 0.25 : 0;
    if (isCorrect) {
      part1Earned += 0.25;
      totalCorrectItems += 1;
    }

    details.push({
      questionId: q.id,
      part: 1,
      selected,
      correct: q.correctAnswer,
      isCorrect,
      earnedScore: earned,
      maxScore: 0.25,
      explanation: q.explanation,
    });
  }

  const part2Questions = questionsList.filter((q) => q.part === 2);
  for (const q of part2Questions) {
    let subOptions = [];
    try {
      subOptions = typeof q.subOptionsJson === 'string' ? JSON.parse(q.subOptionsJson) : q.subOptionsJson || [];
    } catch {
      subOptions = [];
    }

    const userSubAnswers = userAnswers.part2?.[q.id] || {};
    let correctCountForQuestion = 0;

    const subDetails = subOptions.map((sub: any) => {
      const userChoice = userSubAnswers[sub.label];
      const isMatch = typeof userChoice === 'boolean' && userChoice === sub.isCorrect;
      if (isMatch) correctCountForQuestion++;
      return {
        label: sub.label,
        content: sub.content,
        selected: userChoice,
        correct: sub.isCorrect,
        isMatch,
      };
    });

    let earned = 0;
    if (correctCountForQuestion === 1) earned = 0.25;
    else if (correctCountForQuestion === 2) earned = 0.5;
    else if (correctCountForQuestion === 3) earned = 0.75;
    else if (correctCountForQuestion === 4) earned = 1.0;

    part2Earned += earned;
    if (correctCountForQuestion === 4) totalCorrectItems += 1;

    details.push({
      questionId: q.id,
      part: 2,
      isCorrect: correctCountForQuestion === 4,
      subDetails,
      correctCount: correctCountForQuestion,
      earnedScore: earned,
      maxScore: 1.0,
      explanation: q.explanation,
    });
  }

  const part3Questions = questionsList.filter((q) => q.part === 3);
  for (const q of part3Questions) {
    const rawUserAns = (userAnswers.part3?.[q.id] || '').trim();
    const rawExpectedAns = (q.shortAnswer || '').trim();

    const cleanUser = rawUserAns.replace(',', '.');
    const cleanExpected = rawExpectedAns.replace(',', '.');

    const numUser = parseFloat(cleanUser);
    const numExpected = parseFloat(cleanExpected);

    let isCorrect = false;
    if (cleanUser && !isNaN(numUser) && !isNaN(numExpected)) {
      isCorrect = Math.abs(numUser - numExpected) < 0.001;
    } else if (cleanUser && cleanExpected) {
      isCorrect = cleanUser.toLowerCase() === cleanExpected.toLowerCase();
    }

    const earned = isCorrect ? 0.5 : 0;
    if (isCorrect) {
      part3Earned += 0.5;
      totalCorrectItems += 1;
    }

    details.push({
      questionId: q.id,
      part: 3,
      selected: rawUserAns,
      correct: q.shortAnswer,
      isCorrect,
      earnedScore: earned,
      maxScore: 0.5,
      explanation: q.explanation,
    });
  }

  const totalScore = Math.round((part1Earned + part2Earned + part3Earned) * 100) / 100;

  return {
    totalScore,
    totalCorrectItems,
    partScores: {
      part1: Math.round(part1Earned * 100) / 100,
      part2: Math.round(part2Earned * 100) / 100,
      part3: Math.round(part3Earned * 100) / 100,
    },
    details,
  };
}

// ==========================================
// 6. ATTEMPTS, SUMMARY, LEADERBOARD, STATS
// ==========================================
export async function recordQuizAttempt(data: {
  uid: string;
  email: string;
  displayName?: string;
  lessonId?: number;
  examType?: string;
  score: number;
  totalQuestions: number;
  scoreScale10?: string;
  timeSpentSeconds: number;
  answersJson: string;
}) {
  const userRecord = await getOrCreateUser(data.uid, data.email, data.displayName);

  if (shouldUseFallbackDb()) {
    const store = getFallbackStore();
    const attempt = {
      id: store.nextAttemptId++,
      userId: userRecord.id,
      lessonId: data.lessonId || null,
      examType: data.examType || 'LESSON',
      score: data.score,
      totalQuestions: data.totalQuestions,
      scoreScale10: data.scoreScale10 || null,
      timeSpentSeconds: data.timeSpentSeconds,
      answersJson: data.answersJson,
      completedAt: new Date(),
    };
    store.attempts.push(attempt);
    return attempt;
  }

  try {
    const result = await db
      .insert(quizAttempts)
      .values({
        userId: userRecord.id,
        lessonId: data.lessonId || null,
        examType: data.examType || 'LESSON',
        score: data.score,
        totalQuestions: data.totalQuestions,
        scoreScale10: data.scoreScale10 || null,
        timeSpentSeconds: data.timeSpentSeconds,
        answersJson: data.answersJson,
      })
      .returning();

    return result[0];
  } catch (error) {
    if (isPgConnectionError(error)) {
      markDbUnavailable(error);
      return recordQuizAttempt(data);
    }
    console.error('Database query failed in recordQuizAttempt:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

function getUserAttemptsFallback(uid: string) {
  const store = getFallbackStore();
  const user = store.users.find((u) => u.uid === uid);
  if (!user) return [];

  const lessonMap = new Map(store.lessons.map((l) => [l.id, l]));
  const chapterMap = new Map(store.chapters.map((c) => [c.id, c]));

  return store.attempts
    .filter((a) => a.userId === user.id)
    .sort((a, b) => b.completedAt.getTime() - a.completedAt.getTime())
    .slice(0, 100)
    .map((a) => {
      const les = a.lessonId ? lessonMap.get(a.lessonId) : undefined;
      const chap = les ? chapterMap.get(les.chapterId) : undefined;
      return {
        id: a.id,
        score: a.score,
        totalQuestions: a.totalQuestions,
        examType: a.examType,
        scoreScale10: a.scoreScale10,
        timeSpentSeconds: a.timeSpentSeconds,
        completedAt: a.completedAt.toISOString(),
        lessonTitle: les?.title ?? null,
        lessonNumber: les?.lessonNumber ?? null,
        chapterTitle: chap?.title ?? null,
        chapterCode: chap?.code ?? null,
      };
    });
}

export async function getUserAttempts(uid: string) {
  if (shouldUseFallbackDb()) {
    return getUserAttemptsFallback(uid);
  }
  try {
    const user = await db.select().from(users).where(eq(users.uid, uid)).limit(1);
    if (!user.length) return [];

    const attempts = await db
      .select({
        id: quizAttempts.id,
        score: quizAttempts.score,
        totalQuestions: quizAttempts.totalQuestions,
        examType: quizAttempts.examType,
        scoreScale10: quizAttempts.scoreScale10,
        timeSpentSeconds: quizAttempts.timeSpentSeconds,
        completedAt: quizAttempts.completedAt,
        lessonTitle: lessons.title,
        lessonNumber: lessons.lessonNumber,
        chapterTitle: chapters.title,
        chapterCode: chapters.code,
      })
      .from(quizAttempts)
      .leftJoin(lessons, eq(quizAttempts.lessonId, lessons.id))
      .leftJoin(chapters, eq(lessons.chapterId, chapters.id))
      .where(eq(quizAttempts.userId, user[0].id))
      .orderBy(desc(quizAttempts.completedAt))
      .limit(100);

    return attempts;
  } catch (error) {
    if (isPgConnectionError(error)) {
      markDbUnavailable(error);
      return getUserAttemptsFallback(uid);
    }
    console.error('Database query failed in getUserAttempts:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

function getMemberLeaderboardFallback(options?: {
  currentUid?: string;
  minAttempts?: number;
  search?: string;
  limit?: number;
}) {
  const store = getFallbackStore();
  const minAttempts = Math.max(1, options?.minAttempts || 1);
  const limit = Math.min(200, Math.max(1, options?.limit || 100));
  const search = options?.search?.trim().toLowerCase() || '';

  const eligible = store.users
    .filter((u) => !EXCLUDED_GUEST_UIDS.includes(u.uid))
    .map((u) => {
      const userAttempts = store.attempts.filter((a) => a.userId === u.id);
      if (userAttempts.length < minAttempts) return null;

      const scores = userAttempts.map(getFallbackNumericScore);
      const totalAttempts = userAttempts.length;
      const avg = Math.round((scores.reduce((s, v) => s + v, 0) / totalAttempts) * 100) / 100;
      const best = Math.round(Math.max(...scores) * 100) / 100;
      const totalTime = userAttempts.reduce((s, a) => s + (a.timeSpentSeconds || 0), 0);
      const lastAttemptTime = Math.max(...userAttempts.map((a) => a.completedAt.getTime()));
      const fallbackName = u.email ? u.email.split('@')[0] : `Thành viên #${u.id}`;

      return {
        userId: u.id,
        uid: u.uid,
        displayName: (u.displayName && u.displayName.trim()) || fallbackName,
        photoURL: u.photoURL || null,
        role: u.role || 'student',
        totalAttempts,
        averageScore: avg,
        rankingScore: computeRankingScore(avg, totalAttempts),
        bestScore: best,
        totalTimeSeconds: totalTime,
        lastAttemptAt: new Date(lastAttemptTime).toISOString(),
        isCurrentUser: Boolean(options?.currentUid && u.uid === options.currentUid),
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  eligible.sort((a, b) => {
    if (b.rankingScore !== a.rankingScore) return b.rankingScore - a.rankingScore;
    if (b.averageScore !== a.averageScore) return b.averageScore - a.averageScore;
    if (b.totalAttempts !== a.totalAttempts) return b.totalAttempts - a.totalAttempts;
    if (b.bestScore !== a.bestScore) return b.bestScore - a.bestScore;
    if (a.totalTimeSeconds !== b.totalTimeSeconds) return a.totalTimeSeconds - b.totalTimeSeconds;
    return a.userId - b.userId;
  });

  const rankedAll = eligible.map((entry, idx) => ({
    rank: idx + 1,
    userId: entry.userId,
    displayName: entry.displayName,
    photoURL: entry.photoURL,
    role: entry.role,
    totalAttempts: entry.totalAttempts,
    averageScore: entry.averageScore,
    rankingScore: entry.rankingScore,
    bestScore: entry.bestScore,
    totalTimeSeconds: entry.totalTimeSeconds,
    lastAttemptAt: entry.lastAttemptAt,
    isCurrentUser: entry.isCurrentUser,
  }));

  const currentUserEntry = rankedAll.find((e) => e.isCurrentUser) || null;
  const filtered = search
    ? rankedAll.filter((e) => e.displayName.toLowerCase().includes(search))
    : rankedAll;

  return {
    leaderboard: filtered.slice(0, limit),
    totalMembers: rankedAll.length,
    currentUserEntry,
    minAttempts,
  };
}

export async function getMemberLeaderboard(options?: {
  currentUid?: string;
  minAttempts?: number;
  search?: string;
  limit?: number;
}) {
  if (shouldUseFallbackDb()) {
    return getMemberLeaderboardFallback(options);
  }
  try {
    const minAttempts = Math.max(1, options?.minAttempts || 1);
    const limit = Math.min(200, Math.max(1, options?.limit || 100));
    const search = options?.search?.trim().toLowerCase() || '';

    const numericScoreExpr = sql<number>`COALESCE(
      NULLIF(REPLACE(TRIM(${quizAttempts.scoreScale10}), ',', '.'), '')::double precision,
      (${quizAttempts.score}::double precision / NULLIF(${quizAttempts.totalQuestions}, 0)) * 10.0
    )`;

    const rows = await db
      .select({
        userId: users.id,
        uid: users.uid,
        email: users.email,
        displayName: users.displayName,
        photoURL: users.photoURL,
        role: users.role,
        totalAttempts: sql<number>`COUNT(${quizAttempts.id})::int`,
        averageScore: sql<number>`ROUND(AVG(${numericScoreExpr})::numeric, 2)::float8`,
        bestScore: sql<number>`ROUND(MAX(${numericScoreExpr})::numeric, 2)::float8`,
        totalTimeSeconds: sql<number>`COALESCE(SUM(${quizAttempts.timeSpentSeconds}), 0)::int`,
        lastAttemptAt: sql<string>`MAX(${quizAttempts.completedAt})`,
      })
      .from(quizAttempts)
      .innerJoin(users, eq(quizAttempts.userId, users.id))
      .where(notInArray(users.uid, EXCLUDED_GUEST_UIDS))
      .groupBy(users.id, users.uid, users.email, users.displayName, users.photoURL, users.role);

    const eligible = rows
      .filter((r) => Number(r.totalAttempts) >= minAttempts)
      .map((r) => {
        const fallbackName = r.email ? r.email.split('@')[0] : `Thành viên #${r.userId}`;
        const totalAttempts = Number(r.totalAttempts) || 0;
        const averageScore = Number(r.averageScore) || 0;
        return {
          userId: r.userId,
          uid: r.uid,
          displayName: (r.displayName && r.displayName.trim()) || fallbackName,
          photoURL: r.photoURL || null,
          role: r.role || 'student',
          totalAttempts,
          averageScore,
          rankingScore: computeRankingScore(averageScore, totalAttempts),
          bestScore: Number(r.bestScore) || 0,
          totalTimeSeconds: Number(r.totalTimeSeconds) || 0,
          lastAttemptAt: r.lastAttemptAt ? new Date(r.lastAttemptAt).toISOString() : null,
          isCurrentUser: Boolean(options?.currentUid && r.uid === options.currentUid),
        };
      });

    eligible.sort((a, b) => {
      if (b.rankingScore !== a.rankingScore) return b.rankingScore - a.rankingScore;
      if (b.averageScore !== a.averageScore) return b.averageScore - a.averageScore;
      if (b.totalAttempts !== a.totalAttempts) return b.totalAttempts - a.totalAttempts;
      if (b.bestScore !== a.bestScore) return b.bestScore - a.bestScore;
      if (a.totalTimeSeconds !== b.totalTimeSeconds) return a.totalTimeSeconds - b.totalTimeSeconds;
      return a.userId - b.userId;
    });

    const rankedAll = eligible.map((entry, idx) => ({
      rank: idx + 1,
      userId: entry.userId,
      displayName: entry.displayName,
      photoURL: entry.photoURL,
      role: entry.role,
      totalAttempts: entry.totalAttempts,
      averageScore: entry.averageScore,
      rankingScore: entry.rankingScore,
      bestScore: entry.bestScore,
      totalTimeSeconds: entry.totalTimeSeconds,
      lastAttemptAt: entry.lastAttemptAt,
      isCurrentUser: entry.isCurrentUser,
    }));

    const currentUserEntry = rankedAll.find((e) => e.isCurrentUser) || null;
    const filtered = search
      ? rankedAll.filter((e) => e.displayName.toLowerCase().includes(search))
      : rankedAll;

    return {
      leaderboard: filtered.slice(0, limit),
      totalMembers: rankedAll.length,
      currentUserEntry,
      minAttempts,
    };
  } catch (error) {
    if (isPgConnectionError(error)) {
      markDbUnavailable(error);
      return getMemberLeaderboardFallback(options);
    }
    console.error('Database query failed in getMemberLeaderboard:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

function getUserAttemptSummaryFallback(uid: string) {
  const store = getFallbackStore();
  const user = store.users.find((u) => u.uid === uid);
  const board = getMemberLeaderboardFallback({ currentUid: uid, minAttempts: 1, limit: 1 });
  if (!user) {
    return {
      totalAttempts: 0,
      averageScore: 0,
      rankingScore: 0,
      bestScore: 0,
      lowestScore: 0,
      totalTimeSeconds: 0,
      rank: null,
      totalRankedMembers: board.totalMembers,
    };
  }

  const attempts = store.attempts.filter((a) => a.userId === user.id);
  if (!attempts.length) {
    return {
      totalAttempts: 0,
      averageScore: 0,
      rankingScore: 0,
      bestScore: 0,
      lowestScore: 0,
      totalTimeSeconds: 0,
      rank: null,
      totalRankedMembers: board.totalMembers,
    };
  }

  const scores = attempts.map(getFallbackNumericScore);
  const totalAttempts = attempts.length;
  const avg = Math.round((scores.reduce((s, v) => s + v, 0) / totalAttempts) * 100) / 100;
  const best = Math.round(Math.max(...scores) * 100) / 100;
  const lowest = Math.round(Math.min(...scores) * 100) / 100;
  const totalTime = attempts.reduce((s, a) => s + (a.timeSpentSeconds || 0), 0);

  return {
    totalAttempts,
    averageScore: avg,
    rankingScore: computeRankingScore(avg, totalAttempts),
    bestScore: best,
    lowestScore: lowest,
    totalTimeSeconds: totalTime,
    rank: board.currentUserEntry?.rank ?? null,
    totalRankedMembers: board.totalMembers,
  };
}

export async function getUserAttemptSummary(uid: string) {
  if (shouldUseFallbackDb()) {
    return getUserAttemptSummaryFallback(uid);
  }
  try {
    const user = await db.select().from(users).where(eq(users.uid, uid)).limit(1);
    if (!user.length) {
      const board = await getMemberLeaderboard({ minAttempts: 1, limit: 1 });
      return {
        totalAttempts: 0,
        averageScore: 0,
        rankingScore: 0,
        bestScore: 0,
        lowestScore: 0,
        totalTimeSeconds: 0,
        rank: null,
        totalRankedMembers: board.totalMembers,
      };
    }

    const numericScoreExpr = sql<number>`COALESCE(
      NULLIF(REPLACE(TRIM(${quizAttempts.scoreScale10}), ',', '.'), '')::double precision,
      (${quizAttempts.score}::double precision / NULLIF(${quizAttempts.totalQuestions}, 0)) * 10.0
    )`;

    const [agg] = await db
      .select({
        totalAttempts: sql<number>`COUNT(${quizAttempts.id})::int`,
        averageScore: sql<number>`COALESCE(ROUND(AVG(${numericScoreExpr})::numeric, 2), 0)::float8`,
        bestScore: sql<number>`COALESCE(ROUND(MAX(${numericScoreExpr})::numeric, 2), 0)::float8`,
        lowestScore: sql<number>`COALESCE(ROUND(MIN(${numericScoreExpr})::numeric, 2), 0)::float8`,
        totalTimeSeconds: sql<number>`COALESCE(SUM(${quizAttempts.timeSpentSeconds}), 0)::int`,
      })
      .from(quizAttempts)
      .where(eq(quizAttempts.userId, user[0].id));

    const board = await getMemberLeaderboard({ currentUid: uid, minAttempts: 1, limit: 1 });
    const totalAttempts = Number(agg?.totalAttempts) || 0;
    const averageScore = Number(agg?.averageScore) || 0;

    return {
      totalAttempts,
      averageScore,
      rankingScore: totalAttempts > 0 ? computeRankingScore(averageScore, totalAttempts) : 0,
      bestScore: Number(agg?.bestScore) || 0,
      lowestScore: Number(agg?.lowestScore) || 0,
      totalTimeSeconds: Number(agg?.totalTimeSeconds) || 0,
      rank: board.currentUserEntry?.rank ?? null,
      totalRankedMembers: board.totalMembers,
    };
  } catch (error) {
    if (isPgConnectionError(error)) {
      markDbUnavailable(error);
      return getUserAttemptSummaryFallback(uid);
    }
    console.error('Database query failed in getUserAttemptSummary:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}

function getSystemStatsFallback() {
  const store = getFallbackStore();
  return {
    chaptersCount: store.chapters.length,
    lessonsCount: store.lessons.length,
    questionsCount: store.questions.length,
    usersCount: store.users.length,
    attemptsCount: store.attempts.length,
  };
}

export async function getSystemStats() {
  if (shouldUseFallbackDb()) {
    return getSystemStatsFallback();
  }
  try {
    await ensureDbSeededOnce();
    if (shouldUseFallbackDb()) return getSystemStatsFallback();

    const [{ chaptersCount }] = await db.select({ chaptersCount: count() }).from(chapters);
    const [{ lessonsCount }] = await db.select({ lessonsCount: count() }).from(lessons);
    const [{ questionsCount }] = await db.select({ questionsCount: count() }).from(questions);
    const [{ usersCount }] = await db.select({ usersCount: count() }).from(users);
    const [{ attemptsCount }] = await db.select({ attemptsCount: count() }).from(quizAttempts);

    return {
      chaptersCount: Number(chaptersCount) || 0,
      lessonsCount: Number(lessonsCount) || 0,
      questionsCount: Number(questionsCount) || 0,
      usersCount: Number(usersCount) || 0,
      attemptsCount: Number(attemptsCount) || 0,
    };
  } catch (error) {
    if (isPgConnectionError(error)) {
      markDbUnavailable(error);
      return getSystemStatsFallback();
    }
    console.error('Database query failed in getSystemStats:', error);
    throw new Error('Database query failed. Please try again later.', { cause: error });
  }
}
