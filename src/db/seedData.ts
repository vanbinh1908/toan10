import { db, isSqlConfigured, isPgConnectionError, markDbUnavailable } from './index.ts';
import { chapters, questions, lessons, quizAttempts } from './schema.ts';
import { count } from 'drizzle-orm';
import { generateAllMath10Questions } from './generateMath10Bank.ts';
import { MATH10_CHAPTERS, MATH10_LESSONS } from './curriculumSeed.ts';

let seedPromise: Promise<void> | null = null;
let seededChecked = false;

export async function ensureCurriculumSeeded() {
  const existingChapters = await db.select().from(chapters);
  const chapterIdByCode = new Map<string, number>();
  for (const ch of existingChapters) {
    chapterIdByCode.set(ch.code, ch.id);
  }

  for (const chDef of MATH10_CHAPTERS) {
    if (!chapterIdByCode.has(chDef.code)) {
      const [inserted] = await db
        .insert(chapters)
        .values({
          code: chDef.code,
          title: chDef.title,
          orderIndex: chDef.orderIndex,
          description: chDef.description,
        })
        .onConflictDoNothing()
        .returning();
      if (inserted) {
        chapterIdByCode.set(inserted.code, inserted.id);
      }
    }
  }

  // Refresh map in case of concurrent insert
  if (chapterIdByCode.size < MATH10_CHAPTERS.length) {
    const refreshed = await db.select().from(chapters);
    for (const ch of refreshed) {
      chapterIdByCode.set(ch.code, ch.id);
    }
  }

  const existingLessons = await db.select().from(lessons);
  const existingLessonOrders = new Set(existingLessons.map((l) => l.orderIndex));

  const missingLessons = MATH10_LESSONS.filter((l) => !existingLessonOrders.has(l.orderIndex));
  if (missingLessons.length > 0) {
    const chapterCodeByDefId = new Map(MATH10_CHAPTERS.map((c) => [c.id, c.code]));
    const rows = missingLessons.map((l) => {
      const chapCode = chapterCodeByDefId.get(l.chapterId)!;
      const dbChapId = chapterIdByCode.get(chapCode);
      if (!dbChapId) {
        throw new Error(`Missing chapter with code=${chapCode}`);
      }
      return {
        chapterId: dbChapId,
        lessonNumber: l.lessonNumber,
        title: l.title,
        summary: l.summary,
        orderIndex: l.orderIndex,
      };
    });
    await db.insert(lessons).values(rows);
  }
}

export async function seedFullMath10Bank(options?: { forceReplace?: boolean }) {
  const forceReplace = options?.forceReplace ?? false;

  await ensureCurriculumSeeded();

  const generated = generateAllMath10Questions();
  const [{ total }] = await db.select({ total: count() }).from(questions);
  if (!forceReplace && total >= generated.length) {
    console.log(`Toán 10 question bank already populated (${total} questions).`);
    return total;
  }

  const allLessons = await db.select().from(lessons);
  if (!allLessons.length) {
    throw new Error('No lessons found in database. Please seed chapters and lessons first.');
  }

  const lessonByOrder = new Map<number, number>();
  for (const l of allLessons) {
    lessonByOrder.set(l.orderIndex, l.id);
  }

  const rows = generated.map((q) => {
    const lessonId = lessonByOrder.get(q.lessonOrder);
    if (!lessonId) {
      throw new Error(`Missing lesson with order_index=${q.lessonOrder}`);
    }
    return {
      lessonId,
      part: q.part,
      questionType: q.questionType,
      content: q.content,
      optionA: q.optionA ?? null,
      optionB: q.optionB ?? null,
      optionC: q.optionC ?? null,
      optionD: q.optionD ?? null,
      correctAnswer: q.correctAnswer ?? null,
      subOptionsJson: q.subOptionsJson ?? null,
      shortAnswer: q.shortAnswer ?? null,
      explanation: q.explanation,
      difficulty: q.difficulty,
      createdBy: 'Hệ thống Toán 10 KNTT',
    };
  });

  await db.transaction(async (tx) => {
    if (forceReplace) {
      await tx.delete(quizAttempts);
    }
    if (forceReplace || total > 0) {
      await tx.delete(questions);
    }

    const BATCH_SIZE = 200;
    for (let i = 0; i < rows.length; i += BATCH_SIZE) {
      const batch = rows.slice(i, i + BATCH_SIZE);
      await tx.insert(questions).values(batch);
    }
  });

  console.log(`Successfully seeded ${rows.length} Toán 10 questions across ${allLessons.length} lessons.`);
  return rows.length;
}

export async function ensureDbSeededOnce(): Promise<void> {
  if (seededChecked || !isSqlConfigured()) return;
  if (!seedPromise) {
    seedPromise = (async () => {
      try {
        await seedFullMath10Bank({ forceReplace: false });
        seededChecked = true;
      } catch (err) {
        if (isPgConnectionError(err)) {
          markDbUnavailable(err);
        } else {
          console.error('Error in ensureDbSeededOnce:', err);
        }
      } finally {
        seedPromise = null;
      }
    })();
  }
  await seedPromise;
}

export async function seedStandard22Questions() {
  if (!isSqlConfigured()) {
    console.log('SQL environment variables not configured; skipping PostgreSQL seed (using in-memory bank).');
    return;
  }
  try {
    await seedFullMath10Bank({ forceReplace: false });
    seededChecked = true;
  } catch (err) {
    if (isPgConnectionError(err)) {
      markDbUnavailable(err);
    } else {
      console.error('Error seeding Toán 10 question bank:', err);
    }
  }
}
