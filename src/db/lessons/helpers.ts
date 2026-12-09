export interface GeneratedQuestion {
  lessonOrder: number;
  part: 1 | 2 | 3;
  questionType: 'SINGLE_CHOICE' | 'TRUE_FALSE' | 'SHORT_ANSWER';
  content: string;
  optionA?: string;
  optionB?: string;
  optionC?: string;
  optionD?: string;
  correctAnswer?: 'A' | 'B' | 'C' | 'D';
  subOptionsJson?: string;
  shortAnswer?: string;
  explanation: string;
  difficulty: 'NHAN_BIET' | 'THONG_HIEU' | 'VAN_DUNG' | 'VAN_DUNG_CAO';
}

export type Diff = GeneratedQuestion['difficulty'];

const LETTERS: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];

export function mcq(
  lessonOrder: number,
  slotIdx: number,
  content: string,
  correct: string,
  wrongs: [string, string, string],
  explanation: string,
  difficulty: Diff = 'THONG_HIEU'
): GeneratedQuestion {
  const pos = slotIdx % 4;
  const opts = [...wrongs];
  opts.splice(pos, 0, correct);
  return {
    lessonOrder,
    part: 1,
    questionType: 'SINGLE_CHOICE',
    content,
    optionA: opts[0],
    optionB: opts[1],
    optionC: opts[2],
    optionD: opts[3],
    correctAnswer: LETTERS[pos],
    explanation,
    difficulty,
  };
}

export function tf(
  lessonOrder: number,
  content: string,
  items: [
    [string, boolean],
    [string, boolean],
    [string, boolean],
    [string, boolean]
  ],
  explanation: string,
  difficulty: Diff = 'THONG_HIEU'
): GeneratedQuestion {
  const labels: Array<'a' | 'b' | 'c' | 'd'> = ['a', 'b', 'c', 'd'];
  const subs = items.map(([text, isCorrect], idx) => ({
    label: labels[idx],
    content: text,
    isCorrect,
  }));
  return {
    lessonOrder,
    part: 2,
    questionType: 'TRUE_FALSE',
    content,
    subOptionsJson: JSON.stringify(subs),
    explanation,
    difficulty,
  };
}

export function sa(
  lessonOrder: number,
  content: string,
  shortAnswer: string,
  explanation: string,
  difficulty: Diff = 'VAN_DUNG'
): GeneratedQuestion {
  return {
    lessonOrder,
    part: 3,
    questionType: 'SHORT_ANSWER',
    content,
    shortAnswer,
    explanation,
    difficulty,
  };
}

export function graphTag(spec: Record<string, unknown>): string {
  return `[graph:${JSON.stringify(spec)}]`;
}
