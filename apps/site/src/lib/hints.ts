export type HintLevel = 1 | 2 | 3;

export const HINT_LEVELS: readonly HintLevel[] = [1, 2, 3];

/** Hint levels opened per question, keyed by the question id as a string (JSON keys are strings). */
export type HintsUsed = Record<string, HintLevel[]>;

export function revealHint(used: HintsUsed, questionId: number, level: HintLevel): HintsUsed {
  const key = String(questionId);
  const current = used[key] ?? [];
  if (current.includes(level)) return used;
  return { ...used, [key]: [...current, level] };
}

export function hintsUsedFor(used: HintsUsed | undefined, questionId: number): HintLevel[] {
  return [...(used?.[String(questionId)] ?? [])].sort((a, b) => a - b);
}

export function countHintsByLevel(used: HintsUsed | undefined): Record<HintLevel, number> {
  const counts: Record<HintLevel, number> = { 1: 0, 2: 0, 3: 0 };
  for (const levels of Object.values(used ?? {})) {
    for (const level of levels) counts[level] += 1;
  }
  return counts;
}
