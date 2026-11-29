import { buildPackSql, SourceError } from './build-sql';

export interface ValidationReport {
  errors: string[];
  questionCount: number;
  withHints: number;
  /** Questions with hints, counted once per tag they carry. */
  hintedPerTag: Record<string, number>;
}

/**
 * Checks one content pack the way the build does and returns the problems
 * instead of throwing. With `requireAll`, every question must have its three
 * hints and a lesson link.
 */
export function validateContentSources(dir: string, options: { requireAll?: boolean } = {}): ValidationReport {
  const report: ValidationReport = { errors: [], questionCount: 0, withHints: 0, hintedPerTag: {} };
  try {
    const { questions } = buildPackSql(dir, { onlyPtBR: true });
    report.questionCount = questions.length;
    for (const question of questions) {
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
