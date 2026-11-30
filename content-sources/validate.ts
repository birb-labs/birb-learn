import { buildPackSql, SourceError } from './build-sql';

export interface ValidationReport {
  errors: string[];
  questionCount: number;
  withHints: number;
  /** Questions with hints, counted once per tag they carry. */
  hintedPerTag: Record<string, number>;
}

/** Evaluates a check expression; only `Math` is in scope. */
function evaluateCheck(expression: string): number {
  const value: unknown = new Function('Math', `"use strict"; return (${expression});`)(Math);
  if (typeof value !== 'number' || !Number.isFinite(value)) throw new Error(`gives ${String(value)}, not a number`);
  return value;
}

/**
 * Checks one content pack the way the build does and returns the problems
 * instead of throwing. With `requireAll`, every question must have its three
 * hints, a lesson link and, when it is numeric, a `---check---` expression
 * that reproduces its answer.
 */
export function validateContentSources(dir: string, options: { requireAll?: boolean } = {}): ValidationReport {
  const report: ValidationReport = { errors: [], questionCount: 0, withHints: 0, hintedPerTag: {} };
  try {
    const { questions } = buildPackSql(dir, { onlyPtBR: true });
    report.questionCount = questions.length;
    for (const question of questions) {
      if (question.type === 'numeric') {
        if (question.check === null) {
          if (options.requireAll) report.errors.push(`question ${question.id} is numeric and has no ---check--- expression`);
        } else {
          try {
            const computed = evaluateCheck(question.check);
            const stated = Number(question.correctAnswer);
            if (Math.abs(computed - stated) > 1e-9 * Math.max(1, Math.abs(stated))) {
              report.errors.push(`question ${question.id}: the check expression gives ${computed} but the answer is ${question.correctAnswer}`);
            }
          } catch (error) {
            report.errors.push(`question ${question.id}: the check expression is not valid (${error instanceof Error ? error.message : String(error)})`);
          }
        }
      }
      if (question.hintCount === 0) {
        if (options.requireAll) report.errors.push(`question ${question.id} has no hints and no lessons= link`);
        continue;
      }
      report.withHints += 1;
      for (const tag of question.tags) report.hintedPerTag[tag] = (report.hintedPerTag[tag] ?? 0) + 1;
    }
  } catch (error) {
    if (!(error instanceof SourceError)) throw error;
    report.errors.push(error.message);
  }
  return report;
}
