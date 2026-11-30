import { sql } from 'drizzle-orm';
import {
  type AnySQLiteColumn,
  check,
  integer,
  primaryKey,
  sqliteTable,
  text,
  unique,
} from 'drizzle-orm/sqlite-core';
import { CODE_KINDS, LANGUAGES } from './code-languages';

export const LOCALES = ['pt-BR', 'en-US', 'es'] as const;
export type Locale = (typeof LOCALES)[number];

/**
 * Runtime guard for `Locale` — the Drizzle `text(..., { enum: LOCALES })`
 * option is TypeScript-only and is not enforced by a database constraint,
 * so a bogus locale key (e.g. `"en"` instead of `"en-US"`) coming from an
 * untyped request body would otherwise silently write to the `locale`
 * column and be invisible to every reader (`resolveTranslation` only ever
 * looks up `'pt-BR'` or the requested `Locale`). Use this to validate keys
 * of an incoming translation map before writing them.
 */
export function isValidLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

// Content hierarchy, top to bottom:
//   discipline (matéria, e.g. Mathematics)
//     -> subject (assunto geral, e.g. Calculus)
//       -> topic (assunto específico, e.g. Limits)
//         -> section (grupo de lições)
//           -> lesson
export const disciplines = sqliteTable('disciplines', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  slug: text('slug').notNull().unique(),
  order: integer('order').notNull(),
});

export const disciplineTranslations = sqliteTable(
  'discipline_translations',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    disciplineId: integer('discipline_id')
      .notNull()
      .references(() => disciplines.id),
    locale: text('locale', { enum: LOCALES }).notNull(),
    name: text('name').notNull(),
  },
  (table) => [unique().on(table.disciplineId, table.locale)],
);

export const subjects = sqliteTable('subjects', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  // `.notNull()` here is enforced at the app layer (see the subject write
  // routes in apps/admin/src/worker/routes/lessons.ts), not by SQLite: the
  // migration backfilling this column onto pre-existing rows can't add a
  // NOT NULL constraint without a full table rebuild -- the same tradeoff
  // already made for `tags.subjectId`.
  disciplineId: integer('discipline_id')
    .notNull()
    .references(() => disciplines.id),
  slug: text('slug').notNull().unique(),
  order: integer('order').notNull(),
});

export const subjectTranslations = sqliteTable(
  'subject_translations',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    subjectId: integer('subject_id')
      .notNull()
      .references(() => subjects.id),
    locale: text('locale', { enum: LOCALES }).notNull(),
    name: text('name').notNull(),
  },
  (table) => [unique().on(table.subjectId, table.locale)],
);

export const topics = sqliteTable('topics', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  subjectId: integer('subject_id')
    .notNull()
    .references(() => subjects.id),
  slug: text('slug').notNull().unique(),
  order: integer('order').notNull(),
});

export const topicTranslations = sqliteTable(
  'topic_translations',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    topicId: integer('topic_id')
      .notNull()
      .references(() => topics.id),
    locale: text('locale', { enum: LOCALES }).notNull(),
    name: text('name').notNull(),
  },
  (table) => [unique().on(table.topicId, table.locale)],
);

export const sections = sqliteTable('sections', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  topicId: integer('topic_id')
    .notNull()
    .references(() => topics.id),
  slug: text('slug').notNull().unique(),
  order: integer('order').notNull(),
});

export const sectionTranslations = sqliteTable(
  'section_translations',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    sectionId: integer('section_id')
      .notNull()
      .references(() => sections.id),
    locale: text('locale', { enum: LOCALES }).notNull(),
    name: text('name').notNull(),
  },
  (table) => [unique().on(table.sectionId, table.locale)],
);

export const lessons = sqliteTable('lessons', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  sectionId: integer('section_id')
    .notNull()
    .references(() => sections.id),
  slug: text('slug').notNull().unique(),
  order: integer('order').notNull(),
});

export const lessonTranslations = sqliteTable(
  'lesson_translations',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    lessonId: integer('lesson_id')
      .notNull()
      .references(() => lessons.id),
    locale: text('locale', { enum: LOCALES }).notNull(),
    title: text('title').notNull(),
  },
  (table) => [unique().on(table.lessonId, table.locale)],
);

export const LESSON_BLOCK_TYPES = [
  'text',
  'curiosity',
  'real_world_application',
  'solved_exercise',
  'simulator',
  'code_snippet',
  'code_exercise',
] as const;
export type LessonBlockType = (typeof LESSON_BLOCK_TYPES)[number];

export const lessonBlocks = sqliteTable('lesson_blocks', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  lessonId: integer('lesson_id')
    .notNull()
    .references(() => lessons.id),
  order: integer('order').notNull(),
  type: text('type', { enum: LESSON_BLOCK_TYPES }).notNull(),
  // Only set (and only meaningful) when type === 'simulator': which
  // registered component to render, and its freeform JSON configuration.
  // Both are structural (shared across locales) -- see the design doc's
  // "Data model" section.
  simulatorKey: text('simulator_key'),
  simulatorParams: text('simulator_params'),
  // Only set when type === 'code_exercise': the task kind and its language.
  // Structural (shared across locales) so they cannot diverge between
  // translations; the localized payload lives in `payloadJson`.
  codeKind: text('code_kind', { enum: CODE_KINDS }),
  codeLanguage: text('code_language', { enum: LANGUAGES }),
});

export const lessonBlockTranslations = sqliteTable(
  'lesson_block_translations',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    blockId: integer('block_id')
      .notNull()
      .references(() => lessonBlocks.id),
    locale: text('locale', { enum: LOCALES }).notNull(),
    // Nullable because each block `type` only uses a subset -- see
    // `validateLessonBlockTranslation` in apps/admin/src/worker/routes/lessons.ts
    // for which columns each type requires to be non-null/non-blank.
    title: text('title'),
    bodyMdx: text('body_mdx'),
    promptMdx: text('prompt_mdx'),
    resolutionMdx: text('resolution_mdx'),
    caption: text('caption'),
    // JSON of a CodeSnippetPayload (code_snippet) or CodeTaskPayload
    // (code_exercise); localized because comments, printed strings and
    // expected outputs change per locale. See ./code-payloads.
    payloadJson: text('payload_json'),
  },
  (table) => [unique().on(table.blockId, table.locale)],
);

export const questions = sqliteTable('questions', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  type: text('type', {
    enum: [
      'multiple_choice',
      'multiple_response',
      'numeric',
      'true_false',
      'short_text',
      'ordering',
      'matching',
      'code',
    ],
  }).notNull(),
  difficulty: text('difficulty', { enum: ['easy', 'medium', 'hard'] }).notNull(),
  correctAnswer: text('correct_answer'),
  answerFormat: text('answer_format', { enum: ['text', 'math'] }).notNull().default('text'),
  // Only set when type === 'code': the task kind and its language.
  codeKind: text('code_kind', { enum: CODE_KINDS }),
  codeLanguage: text('code_language', { enum: LANGUAGES }),
  // Stable identity for content-pack imports; null for hand-authored questions.
  // SQLite allows many NULLs in a unique index.
  key: text('key').unique(),
});

export const questionTranslations = sqliteTable(
  'question_translations',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    questionId: integer('question_id')
      .notNull()
      .references(() => questions.id),
    locale: text('locale', { enum: LOCALES }).notNull(),
    promptMdx: text('prompt_mdx').notNull(),
    resolutionMdx: text('resolution_mdx').notNull(),
    // JSON of a CodeTaskPayload; only set for type === 'code'.
    codeJson: text('code_json'),
  },
  (table) => [unique().on(table.questionId, table.locale)],
);

export const questionOptions = sqliteTable('question_options', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  questionId: integer('question_id')
    .notNull()
    .references(() => questions.id),
  isCorrect: integer('is_correct', { mode: 'boolean' }).notNull(),
  order: integer('order').notNull(),
});

export const questionOptionTranslations = sqliteTable(
  'question_option_translations',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    optionId: integer('option_id')
      .notNull()
      .references(() => questionOptions.id),
    locale: text('locale', { enum: LOCALES }).notNull(),
    textMdx: text('text_mdx').notNull(),
  },
  (table) => [unique().on(table.optionId, table.locale)],
);

export const tags = sqliteTable('tags', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  slug: text('slug').notNull().unique(),
  parentTagId: integer('parent_tag_id').references((): AnySQLiteColumn => tags.id),
  // `.notNull()` here is enforced at the app layer (see the tag write
  // routes in apps/admin/src/worker/routes/questions.ts), not by SQLite:
  // the migration backfilling this column onto pre-existing rows can't
  // add a NOT NULL constraint without a full table rebuild, the same
  // tradeoff already made for `isValidLocale` above.
  subjectId: integer('subject_id')
    .notNull()
    .references(() => subjects.id),
});

export const tagTranslations = sqliteTable(
  'tag_translations',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    tagId: integer('tag_id')
      .notNull()
      .references(() => tags.id),
    locale: text('locale', { enum: LOCALES }).notNull(),
    name: text('name').notNull(),
  },
  (table) => [unique().on(table.tagId, table.locale)],
);

export const questionTags = sqliteTable(
  'question_tags',
  {
    questionId: integer('question_id')
      .notNull()
      .references(() => questions.id),
    tagId: integer('tag_id')
      .notNull()
      .references(() => tags.id),
  },
  (table) => [primaryKey({ columns: [table.questionId, table.tagId] })],
);

export const questionAcceptedAnswers = sqliteTable('question_accepted_answers', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  questionId: integer('question_id')
    .notNull()
    .references(() => questions.id),
  text: text('text').notNull(),
  locale: text('locale', { enum: LOCALES }),
});

export const questionMatchingPairs = sqliteTable('question_matching_pairs', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  questionId: integer('question_id')
    .notNull()
    .references(() => questions.id),
  order: integer('order').notNull(),
});

export const questionMatchingPairTranslations = sqliteTable(
  'question_matching_pair_translations',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    pairId: integer('pair_id')
      .notNull()
      .references(() => questionMatchingPairs.id),
    locale: text('locale', { enum: LOCALES }).notNull(),
    leftMdx: text('left_mdx').notNull(),
    rightMdx: text('right_mdx').notNull(),
  },
  (table) => [unique().on(table.pairId, table.locale)],
);

export const questionLessons = sqliteTable(
  'question_lessons',
  {
    questionId: integer('question_id')
      .notNull()
      .references(() => questions.id),
    lessonId: integer('lesson_id')
      .notNull()
      .references(() => lessons.id),
  },
  (table) => [primaryKey({ columns: [table.questionId, table.lessonId] })],
);

export const HINT_LEVELS = [1, 2, 3] as const;
export type HintLevel = (typeof HINT_LEVELS)[number];

export const questionHints = sqliteTable(
  'question_hints',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    questionId: integer('question_id')
      .notNull()
      .references(() => questions.id),
    level: integer('level').notNull(),
  },
  (table) => [
    unique().on(table.questionId, table.level),
    check('question_hints_level_range', sql`${table.level} between 1 and 3`),
  ],
);

export const questionHintTranslations = sqliteTable(
  'question_hint_translations',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    hintId: integer('hint_id')
      .notNull()
      .references(() => questionHints.id),
    locale: text('locale', { enum: LOCALES }).notNull(),
    textMdx: text('text_mdx').notNull(),
  },
  (table) => [unique().on(table.hintId, table.locale)],
);
