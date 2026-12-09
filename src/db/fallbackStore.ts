import { MATH10_CHAPTERS, MATH10_LESSONS, SeedChapterDef, SeedLessonDef } from './curriculumSeed.ts';
import { generateAllMath10Questions } from './generateMath10Bank.ts';

export interface FallbackUser {
  id: number;
  uid: string;
  email: string;
  displayName: string | null;
  photoURL: string | null;
  role: string;
  createdAt: Date;
}

export interface FallbackQuestion {
  id: number;
  lessonId: number;
  part: number;
  content: string;
  optionA: string | null;
  optionB: string | null;
  optionC: string | null;
  optionD: string | null;
  correctAnswer: string | null;
  subOptionsJson: string | null;
  shortAnswer: string | null;
  explanation: string | null;
  difficulty: string;
  questionType: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface FallbackAttempt {
  id: number;
  userId: number;
  lessonId: number | null;
  examType: string;
  score: number;
  totalQuestions: number;
  scoreScale10: string | null;
  timeSpentSeconds: number;
  answersJson: string;
  completedAt: Date;
}

interface FallbackDbState {
  chapters: SeedChapterDef[];
  lessons: SeedLessonDef[];
  questions: FallbackQuestion[];
  users: FallbackUser[];
  attempts: FallbackAttempt[];
  nextQuestionId: number;
  nextUserId: number;
  nextAttemptId: number;
}

declare global {
  var _math10FallbackStore: FallbackDbState | undefined;
}

export function getFallbackStore(): FallbackDbState {
  if (!global._math10FallbackStore) {
    const now = new Date();
    const generated = generateAllMath10Questions();
    const questions: FallbackQuestion[] = generated.map((q, idx) => ({
      id: idx + 1,
      lessonId: q.lessonOrder,
      part: q.part,
      content: q.content,
      optionA: q.optionA ?? null,
      optionB: q.optionB ?? null,
      optionC: q.optionC ?? null,
      optionD: q.optionD ?? null,
      correctAnswer: q.correctAnswer ?? null,
      subOptionsJson: q.subOptionsJson ?? null,
      shortAnswer: q.shortAnswer ?? null,
      explanation: q.explanation ?? '',
      difficulty: q.difficulty,
      questionType: q.questionType,
      createdBy: 'Hệ thống Toán 10 KNTT',
      createdAt: now,
      updatedAt: now,
    }));

    global._math10FallbackStore = {
      chapters: MATH10_CHAPTERS.map((c) => ({ ...c })),
      lessons: MATH10_LESSONS.map((l) => ({ ...l })),
      questions,
      users: [],
      attempts: [],
      nextQuestionId: questions.length + 1,
      nextUserId: 1,
      nextAttemptId: 1,
    };
  }
  return global._math10FallbackStore;
}
