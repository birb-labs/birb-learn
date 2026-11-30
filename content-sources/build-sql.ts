/**
 * Turns the Markdown sources under `content-sources/<discipline>/` into SQL
 * that inserts them into the content database (local SQLite or the admin's
 * D1), plus a rollback script that removes exactly what was inserted.
 *
 * Usage: tsx content-sources/build-sql.ts <discipline-dir> <out-dir> [--lessons] [--questions]
 *
 * Every foreign key is resolved with a sub-select on a unique slug, so the
 * script needs no knowledge of the target's current ids.
 *
 * Source format:
 * - `structure.json`: sections (with their lesson slugs, in order), section
 *   reorders and question tags.
 * - `lessons/<slug>/<locale>.md`: `---\ntitle: …\n---` front matter, then
 *   blocks fenced as `:::<type> [args]` … `:::`. Types: `text`,
 *   `curiosity <title>`, `real_world_application <title>`,
 *   `solved_exercise [title]` (prompt, then `---resolution---`, then the
 *   resolution) and `simulator <key> [json params]` (first body line is the
 *   title, the rest the plain-text caption). Translations must repeat the
 *   pt-BR block sequence; structural fields come from pt-BR.
 * - `questions/<group>.<locale>.md`: `:::question <id> <type> <difficulty>
 *   <tag,tag> [answer=…] [format=math]`, with the prompt, then `---options---`
 *   (`- [x] correct` / `- [ ] wrong`; ordering items in the correct order),
 *   `---pairs---` (`- left ||| right`), `---answers---`, `---hints---` (exactly
 *   three `- ` items, from the lightest to the strongest) and `---resolution---`.
 *   A `lessons=<slug>,<slug>` header token links the question to the lessons
 *   that teach it; a question has both hints and `lessons=`, or neither.
 *   Translations only need `:::question <id>`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const LOCALES = ['pt-BR', 'en-US', 'es'] as const;
type Locale = (typeof LOCALES)[number];
// `--only-pt-BR` builds pt-BR translations only; the site falls back to pt-BR.
let activeLocales: readonly Locale[] = LOCALES;
const BLOCK_TYPES = ['text', 'curiosity', 'real_world_application', 'solved_exercise', 'simulator'] as const;
type BlockType = (typeof BLOCK_TYPES)[number];
const QUESTION_TYPES = ['multiple_choice', 'multiple_response', 'numeric', 'true_false', 'short_text', 'ordering', 'matching'] as const;
type QuestionType = (typeof QUESTION_TYPES)[number];

interface Named {
  slug: string;
  names: Record<Locale, string>;
}

interface Structure {
  topic: string;
  subject: string;
  /** A section's `topic` and a tag's `subject` override the defaults above. */
  sections: (Named & { order: number; lessons: string[]; topic?: string })[];
  reorder: { table: 'sections'; slug: string; order: number; previousOrder: number }[];
  tags: (Named & { parent?: string; subject?: string })[];
}

interface Block {
  type: BlockType;
  title: string | null;
  bodyMdx: string | null;
  promptMdx: string | null;
  resolutionMdx: string | null;
  caption: string | null;
  simulatorKey: string | null;
  simulatorParams: string | null;
}

interface Lesson {
  title: string;
  blocks: Block[];
}

interface QuestionText {
  prompt: string;
  resolution: string;
  options: string[];
  pairs: [string, string][];
  answers: string[];
  hints: string[];
  /** A JavaScript expression giving the numeric answer; used only by the validator, never stored. */
  check: string | null;
}

interface Question {
  id: string;
  type: QuestionType;
  difficulty: 'easy' | 'medium' | 'hard';
  tags: string[];
  correctAnswer: string | null;
  answerFormat: 'text' | 'math';
  correctOptions: boolean[];
  lessons: string[];
  text: Partial<Record<Locale, QuestionText>>;
}

export class SourceError extends Error {}

function fail(file: string, message: string): never {
  throw new SourceError(`${file}: ${message}`);
}

function q(value: string | number | null): string {
  if (value === null) return 'NULL';
  if (typeof value === 'number') return String(value);
  return `'${value.replace(/'/g, "''")}'`;
}

function trimBlock(lines: string[]): string {
  return lines.join('\n').replace(/^\s*\n/, '').replace(/\s+$/, '');
}

/** Splits `:::type args … :::` fences. Returns header args and body lines. */
function splitFences(file: string, source: string): { header: string; body: string[]; line: number }[] {
  const fences: { header: string; body: string[]; line: number }[] = [];
  let current: { header: string; body: string[]; line: number } | null = null;
  source.split('\n').forEach((line, index) => {
    if (current === null) {
      if (line.startsWith(':::') && line.trim() !== ':::') {
        current = { header: line.slice(3).trim(), body: [], line: index + 1 };
      } else if (line.trim() !== '' && !line.startsWith('<!--')) {
        fail(file, `line ${index + 1}: text outside a ::: block`);
      }
      return;
    }
    if (line.trim() === ':::') {
      fences.push(current);
      current = null;
      return;
    }
    if (line.startsWith(':::')) fail(file, `line ${index + 1}: nested ::: block (missing a closing :::?)`);
    current.body.push(line);
  });
  if (current !== null) fail(file, `block opened at line ${(current as { line: number }).line} is never closed`);
  return fences;
}

function splitSections(file: string, body: string[], markers: string[]): Record<string, string[]> {
  const parts: Record<string, string[]> = { '': [] };
  let key = '';
  for (const line of body) {
    const match = /^---([a-z]+)---$/.exec(line.trim());
    if (match) {
      if (!markers.includes(match[1])) fail(file, `unknown section marker ${line.trim()}`);
      key = match[1];
      parts[key] = [];
      continue;
    }
    parts[key].push(line);
  }
  return parts;
}

function parseLesson(file: string): Lesson {
  const source = fs.readFileSync(file, 'utf8');
  const frontMatter = /^---\ntitle: (.+)\n---\n/.exec(source);
  if (!frontMatter) fail(file, 'missing "---\\ntitle: …\\n---" front matter');
  const blocks = splitFences(file, source.slice(frontMatter[0].length)).map(({ header, body, line }): Block => {
    const [type, ...rest] = header.split(' ');
    if (!(BLOCK_TYPES as readonly string[]).includes(type)) fail(file, `line ${line}: unknown block type "${type}"`);
    const args = rest.join(' ').trim();
    const block: Block = {
      type: type as BlockType,
      title: null,
      bodyMdx: null,
      promptMdx: null,
      resolutionMdx: null,
      caption: null,
      simulatorKey: null,
      simulatorParams: null,
    };
    if (type === 'text') {
      block.bodyMdx = trimBlock(body);
    } else if (type === 'curiosity' || type === 'real_world_application') {
      if (!args) fail(file, `line ${line}: ${type} needs a title after the type`);
      block.title = args;
      block.bodyMdx = trimBlock(body);
    } else if (type === 'solved_exercise') {
      block.title = args || null;
      const parts = splitSections(file, body, ['resolution']);
      if (!parts.resolution) fail(file, `line ${line}: solved_exercise needs a ---resolution--- marker`);
      block.promptMdx = trimBlock(parts['']);
      block.resolutionMdx = trimBlock(parts.resolution);
    } else {
      const match = /^(\S+)(?:\s+(\{.*\}))?$/.exec(args);
      if (args && !match) fail(file, `line ${line}: simulator header must be ":::simulator <key> [json]"`);
      if (match) {
        block.simulatorKey = match[1];
        block.simulatorParams = match[2] ?? '{}';
        JSON.parse(block.simulatorParams);
      }
      const text = trimBlock(body).split('\n');
      block.title = text[0]?.trim() || null;
      block.caption = trimBlock(text.slice(1)) || null;
    }
    for (const field of ['bodyMdx', 'promptMdx', 'resolutionMdx'] as const) {
      if (block[field] !== null && block[field]!.trim() === '') fail(file, `line ${line}: empty ${field}`);
    }
    return block;
  });
  if (blocks.length === 0) fail(file, 'lesson has no blocks');
  return { title: frontMatter[1].trim(), blocks };
}

function loadLesson(dir: string, slug: string): Record<Locale, Lesson> {
  const lessons = {} as Record<Locale, Lesson>;
  for (const locale of activeLocales) {
    const file = path.join(dir, 'lessons', slug, `${locale}.md`);
    if (!fs.existsSync(file)) fail(file, 'missing translation');
    lessons[locale] = parseLesson(file);
  }
  const base = lessons['pt-BR'];
  for (const locale of activeLocales) {
    const lesson = lessons[locale];
    const file = path.join(dir, 'lessons', slug, `${locale}.md`);
    if (lesson.blocks.length !== base.blocks.length) {
      fail(file, `has ${lesson.blocks.length} blocks, pt-BR has ${base.blocks.length}`);
    }
    lesson.blocks.forEach((block, index) => {
      const reference = base.blocks[index];
      if (block.type !== reference.type) fail(file, `block ${index + 1} is ${block.type}, pt-BR has ${reference.type}`);
      if (block.type === 'simulator') {
        if (reference.simulatorKey === null) fail(file, `pt-BR simulator block ${index + 1} has no key`);
        if (block.simulatorKey !== null && block.simulatorKey !== reference.simulatorKey) {
          fail(file, `simulator block ${index + 1} key differs from pt-BR`);
        }
      }
    });
  }
  return lessons;
}

function parseQuestions(file: string): Map<string, { header: string[]; text: QuestionText; line: number }> {
  const source = fs.readFileSync(file, 'utf8');
  const result = new Map<string, { header: string[]; text: QuestionText; line: number }>();
  for (const { header, body, line } of splitFences(file, source)) {
    const tokens = header.split(/\s+/);
    if (tokens[0] !== 'question' || !tokens[1]) fail(file, `line ${line}: expected ":::question <id> …"`);
    const id = tokens[1];
    if (result.has(id)) fail(file, `line ${line}: duplicate question id ${id}`);
    const parts = splitSections(file, body, ['options', 'pairs', 'answers', 'hints', 'resolution', 'check']);
    if (!parts.resolution) fail(file, `line ${line}: question ${id} needs ---resolution---`);
    const listItems = (lines: string[] | undefined) =>
      (lines ?? [])
        .join('\n')
        .split(/\n(?=- )/)
        .map((item) => item.trim())
        .filter((item) => item !== '');
    const options = listItems(parts.options).map((item) => {
      const match = /^- (\[[x ]\] )?([\s\S]+)$/.exec(item);
      if (!match) fail(file, `line ${line}: bad option "${item}"`);
      return (match[1] ?? '') + match[2].trim();
    });
    const pairs = listItems(parts.pairs).map((item): [string, string] => {
      const [left, right] = item.slice(2).split('|||').map((side) => side.trim());
      if (!left || !right) fail(file, `line ${line}: pair needs "left ||| right"`);
      return [left, right];
    });
    const answers = listItems(parts.answers).map((item) => item.slice(2).trim());
    const hints = listItems(parts.hints).map((item) => item.slice(2).trim());
    result.set(id, {
      header: tokens.slice(2),
      line,
      text: {
        prompt: trimBlock(parts['']),
        resolution: trimBlock(parts.resolution),
        options,
        pairs,
        answers,
        hints,
        check: parts.check ? trimBlock(parts.check) : null,
      },
    });
    if (!result.get(id)!.text.prompt) fail(file, `line ${line}: question ${id} has an empty prompt`);
  }
  return result;
}

function loadQuestions(dir: string, knownTags: Set<string>, knownLessons: Set<string>): Question[] {
  const questionDir = path.join(dir, 'questions');
  if (!fs.existsSync(questionDir)) return [];
  const groups = [...new Set(fs.readdirSync(questionDir).map((name) => name.replace(/\.(pt-BR|en-US|es)\.md$/, '')))].sort();
  const questions: Question[] = [];
  const seen = new Set<string>();
  for (const group of groups) {
    const byLocale = {} as Record<Locale, ReturnType<typeof parseQuestions>>;
    for (const locale of activeLocales) {
      const file = path.join(questionDir, `${group}.${locale}.md`);
      if (!fs.existsSync(file)) fail(file, 'missing translation');
      byLocale[locale] = parseQuestions(file);
    }
    const baseFile = path.join(questionDir, `${group}.pt-BR.md`);
    for (const [id, entry] of byLocale['pt-BR']) {
      if (seen.has(id)) fail(baseFile, `question id ${id} used twice`);
      seen.add(id);
      const [type, difficulty, tagList, ...extras] = entry.header;
      if (!(QUESTION_TYPES as readonly string[]).includes(type)) fail(baseFile, `line ${entry.line}: unknown type "${type}"`);
      if (!['easy', 'medium', 'hard'].includes(difficulty)) fail(baseFile, `line ${entry.line}: bad difficulty "${difficulty}"`);
      const tags = (tagList ?? '').split(',').filter(Boolean);
      if (tags.length === 0) fail(baseFile, `line ${entry.line}: question ${id} needs tags`);
      for (const tag of tags) if (!knownTags.has(tag)) fail(baseFile, `line ${entry.line}: unknown tag "${tag}"`);
      let correctAnswer: string | null = null;
      let answerFormat: 'text' | 'math' = 'text';
      let lessonSlugs: string[] = [];
      for (const extra of extras) {
        if (extra.startsWith('answer=')) correctAnswer = extra.slice('answer='.length);
        else if (extra === 'format=math') answerFormat = 'math';
        else if (extra.startsWith('lessons=')) lessonSlugs = extra.slice('lessons='.length).split(',').filter(Boolean);
        else fail(baseFile, `line ${entry.line}: unknown header token "${extra}"`);
      }
      const correctOptions = entry.text.options.map((option) => option.startsWith('[x] '));
      const question: Question = {
        id,
        type: type as QuestionType,
        difficulty: difficulty as Question['difficulty'],
        tags,
        correctAnswer,
        answerFormat,
        correctOptions,
        lessons: lessonSlugs,
        text: {},
      };
      validateQuestionShape(baseFile, entry.line, question, entry.text);
      validateHintsAndLessons(baseFile, entry.line, question, entry.text, knownLessons);
      for (const locale of activeLocales) {
        const localized = byLocale[locale].get(id);
        const file = path.join(questionDir, `${group}.${locale}.md`);
        if (!localized) fail(file, `missing question ${id}`);
        const text = localized.text;
        if (text.options.length !== entry.text.options.length) fail(file, `question ${id}: option count differs from pt-BR`);
        if (text.pairs.length !== entry.text.pairs.length) fail(file, `question ${id}: pair count differs from pt-BR`);
        if (text.hints.length !== entry.text.hints.length) fail(file, `question ${id}: hint count differs from pt-BR`);
        question.text[locale] = {
          ...text,
          options: text.options.map((option) => option.replace(/^\[[x ]\] /, '')),
        };
      }
      for (const locale of activeLocales) {
        if (locale !== 'pt-BR' && byLocale[locale].size !== byLocale['pt-BR'].size) {
          fail(path.join(questionDir, `${group}.${locale}.md`), 'question count differs from pt-BR');
        }
      }
      questions.push(question);
    }
  }
  return questions;
}

function validateQuestionShape(file: string, line: number, question: Question, text: QuestionText) {
  const where = `line ${line} (${question.id})`;
  const correct = question.correctOptions.filter(Boolean).length;
  switch (question.type) {
    case 'multiple_choice':
      if (text.options.length < 2 || correct !== 1) fail(file, `${where}: multiple_choice needs ≥2 options and exactly one [x]`);
      break;
    case 'multiple_response':
      if (text.options.length < 2 || correct < 1) fail(file, `${where}: multiple_response needs ≥2 options and at least one [x]`);
      break;
    case 'ordering':
      if (text.options.length < 2) fail(file, `${where}: ordering needs ≥2 items (listed in the correct order)`);
      break;
    case 'matching':
      if (text.pairs.length < 2) fail(file, `${where}: matching needs ≥2 pairs`);
      break;
    case 'true_false':
      if (question.correctAnswer !== 'true' && question.correctAnswer !== 'false') fail(file, `${where}: true_false needs answer=true|false`);
      break;
    case 'numeric':
      if (question.correctAnswer === null || !/^[+-]?\d+(\.\d+)?$/.test(question.correctAnswer)) {
        fail(file, `${where}: numeric needs a canonical answer=<number>`);
      }
      break;
    case 'short_text':
      if (text.answers.length === 0) fail(file, `${where}: short_text needs ---answers---`);
      break;
  }
}

function validateHintsAndLessons(file: string, line: number, question: Question, text: QuestionText, knownLessons: Set<string>) {
  const where = `line ${line} (${question.id})`;
  const hasHints = text.hints.length > 0;
  const hasLessons = question.lessons.length > 0;
  if (hasHints && text.hints.length !== 3) {
    fail(file, `${where}: needs exactly 3 hints (light, moderate, strong), found ${text.hints.length}`);
  }
  if (hasLessons && !hasHints) fail(file, `${where}: has lessons= but no ---hints--- section`);
  for (const slug of question.lessons) {
    if (!knownLessons.has(slug)) fail(file, `${where}: lessons= points to unknown lesson "${slug}"`);
  }
}

const sel = (table: string, slug: string) => `(SELECT id FROM ${table} WHERE slug = ${q(slug)})`;

function buildLessonSql(dir: string, structure: Structure, out: string[], rollback: string[]) {
  for (const section of structure.sections) {
    out.push(
      `INSERT INTO sections (topic_id, slug, "order") VALUES (${sel('topics', section.topic ?? structure.topic)}, ${q(section.slug)}, ${section.order});`,
    );
    for (const locale of LOCALES) {
      out.push(
        `INSERT INTO section_translations (section_id, locale, name) VALUES (${sel('sections', section.slug)}, ${q(locale)}, ${q(section.names[locale])});`,
      );
    }
    section.lessons.forEach((slug, index) => {
      const lessons = loadLesson(dir, slug);
      out.push(`INSERT INTO lessons (section_id, slug, "order") VALUES (${sel('sections', section.slug)}, ${q(slug)}, ${index + 1});`);
      for (const locale of activeLocales) {
        out.push(
          `INSERT INTO lesson_translations (lesson_id, locale, title) VALUES (${sel('lessons', slug)}, ${q(locale)}, ${q(lessons[locale].title)});`,
        );
      }
      lessons['pt-BR'].blocks.forEach((block, blockIndex) => {
        const order = blockIndex + 1;
        out.push(
          `INSERT INTO lesson_blocks (lesson_id, "order", type, simulator_key, simulator_params) VALUES (${sel('lessons', slug)}, ${order}, ${q(block.type)}, ${q(block.simulatorKey)}, ${q(block.simulatorParams)});`,
        );
        const blockId = `(SELECT id FROM lesson_blocks WHERE lesson_id = ${sel('lessons', slug)} AND "order" = ${order})`;
        for (const locale of activeLocales) {
          const localized = lessons[locale].blocks[blockIndex];
          out.push(
            `INSERT INTO lesson_block_translations (block_id, locale, title, body_mdx, prompt_mdx, resolution_mdx, caption) VALUES (${blockId}, ${q(locale)}, ${q(localized.title)}, ${q(localized.bodyMdx)}, ${q(localized.promptMdx)}, ${q(localized.resolutionMdx)}, ${q(localized.caption)});`,
          );
        }
      });
      const lessonId = sel('lessons', slug);
      rollback.unshift(
        `DELETE FROM lesson_block_translations WHERE block_id IN (SELECT id FROM lesson_blocks WHERE lesson_id = ${lessonId});`,
        `DELETE FROM lesson_blocks WHERE lesson_id = ${lessonId};`,
        `DELETE FROM lesson_translations WHERE lesson_id = ${lessonId};`,
        `DELETE FROM lessons WHERE slug = ${q(slug)};`,
      );
    });
    rollback.push(
      `DELETE FROM section_translations WHERE section_id = ${sel('sections', section.slug)};`,
      `DELETE FROM sections WHERE slug = ${q(section.slug)};`,
    );
  }
  for (const change of structure.reorder) {
    out.push(`UPDATE ${change.table} SET "order" = ${change.order} WHERE slug = ${q(change.slug)};`);
    rollback.push(`UPDATE ${change.table} SET "order" = ${change.previousOrder} WHERE slug = ${q(change.slug)};`);
  }
}

/** Adds translations for `locales` to lessons that were already inserted. */
function buildTranslationSql(dir: string, structure: Structure, locales: Locale[], out: string[], rollback: string[]) {
  for (const section of structure.sections) {
    for (const slug of section.lessons) {
      const lessons = loadLesson(dir, slug);
      const lessonId = sel('lessons', slug);
      for (const locale of locales) {
        out.push(`INSERT INTO lesson_translations (lesson_id, locale, title) VALUES (${lessonId}, ${q(locale)}, ${q(lessons[locale].title)});`);
        lessons[locale].blocks.forEach((block, blockIndex) => {
          const blockId = `(SELECT id FROM lesson_blocks WHERE lesson_id = ${lessonId} AND "order" = ${blockIndex + 1})`;
          out.push(
            `INSERT INTO lesson_block_translations (block_id, locale, title, body_mdx, prompt_mdx, resolution_mdx, caption) VALUES (${blockId}, ${q(locale)}, ${q(block.title)}, ${q(block.bodyMdx)}, ${q(block.promptMdx)}, ${q(block.resolutionMdx)}, ${q(block.caption)});`,
          );
        });
        rollback.push(
          `DELETE FROM lesson_block_translations WHERE locale = ${q(locale)} AND block_id IN (SELECT id FROM lesson_blocks WHERE lesson_id = ${lessonId});`,
          `DELETE FROM lesson_translations WHERE locale = ${q(locale)} AND lesson_id = ${lessonId};`,
        );
      }
    }
  }
}

/**
 * Adds translations for `locales` to questions inserted earlier. Questions
 * have no slug, so each one is found by its (unique) pt-BR prompt.
 */
function buildQuestionTranslationSql(questions: Question[], locales: Locale[], out: string[], rollback: string[]) {
  const prompts = new Set<string>();
  for (const question of questions) {
    const ptPrompt = question.text['pt-BR']!.prompt;
    if (prompts.has(ptPrompt)) throw new SourceError(`${question.id}: pt-BR prompt is not unique`);
    prompts.add(ptPrompt);
    const questionId = `(SELECT question_id FROM question_translations WHERE locale = 'pt-BR' AND prompt_mdx = ${q(ptPrompt)})`;
    out.push(`-- ${question.id}`);
    for (const locale of locales) {
      const text = question.text[locale]!;
      out.push(
        `INSERT INTO question_translations (question_id, locale, prompt_mdx, resolution_mdx) VALUES (${questionId}, ${q(locale)}, ${q(text.prompt)}, ${q(text.resolution)});`,
      );
      text.options.forEach((option, index) => {
        const optionId = `(SELECT id FROM question_options WHERE question_id = ${questionId} AND "order" = ${index + 1})`;
        out.push(`INSERT INTO question_option_translations (option_id, locale, text_mdx) VALUES (${optionId}, ${q(locale)}, ${q(option)});`);
      });
      text.pairs.forEach(([left, right], index) => {
        const pairId = `(SELECT id FROM question_matching_pairs WHERE question_id = ${questionId} AND "order" = ${index + 1})`;
        out.push(
          `INSERT INTO question_matching_pair_translations (pair_id, locale, left_mdx, right_mdx) VALUES (${pairId}, ${q(locale)}, ${q(left)}, ${q(right)});`,
        );
      });
      for (const answer of text.answers) {
        out.push(`INSERT INTO question_accepted_answers (question_id, text, locale) VALUES (${questionId}, ${q(answer)}, ${q(locale)});`);
      }
      text.hints.forEach((hint, index) => {
        const hintId = `(SELECT id FROM question_hints WHERE question_id = ${questionId} AND level = ${index + 1})`;
        out.push(`INSERT INTO question_hint_translations (hint_id, locale, text_mdx) VALUES (${hintId}, ${q(locale)}, ${q(hint)});`);
      });
      rollback.push(
        `DELETE FROM question_hint_translations WHERE locale = ${q(locale)} AND hint_id IN (SELECT id FROM question_hints WHERE question_id = ${questionId});`,
        `DELETE FROM question_option_translations WHERE locale = ${q(locale)} AND option_id IN (SELECT id FROM question_options WHERE question_id = ${questionId});`,
        `DELETE FROM question_matching_pair_translations WHERE locale = ${q(locale)} AND pair_id IN (SELECT id FROM question_matching_pairs WHERE question_id = ${questionId});`,
        `DELETE FROM question_accepted_answers WHERE locale = ${q(locale)} AND question_id = ${questionId};`,
        `DELETE FROM question_translations WHERE locale = ${q(locale)} AND question_id = ${questionId};`,
      );
    }
  }
}

function buildQuestionSql(pack: string, structure: Structure, questions: Question[], out: string[], rollback: string[]) {
  for (const tag of structure.tags) {
    out.push(
      `INSERT INTO tags (slug, parent_tag_id, subject_id) VALUES (${q(tag.slug)}, ${tag.parent ? sel('tags', tag.parent) : 'NULL'}, ${sel('subjects', tag.subject ?? structure.subject)});`,
    );
    for (const locale of LOCALES) {
      out.push(`INSERT INTO tag_translations (tag_id, locale, name) VALUES (${sel('tags', tag.slug)}, ${q(locale)}, ${q(tag.names[locale])});`);
    }
  }
  const lastQuestion = '(SELECT max(id) FROM questions)';
  for (const question of questions) {
    out.push(`-- ${question.id}`);
    out.push(
      `INSERT INTO questions (type, difficulty, correct_answer, answer_format, key) VALUES (${q(question.type)}, ${q(question.difficulty)}, ${q(question.correctAnswer)}, ${q(question.answerFormat)}, ${q(`${pack}:${question.id}`)});`,
    );
    for (const locale of activeLocales) {
      const text = question.text[locale]!;
      out.push(
        `INSERT INTO question_translations (question_id, locale, prompt_mdx, resolution_mdx) VALUES (${lastQuestion}, ${q(locale)}, ${q(text.prompt)}, ${q(text.resolution)});`,
      );
    }
    const optionCount = question.text['pt-BR']!.options.length;
    for (let index = 0; index < optionCount; index++) {
      const isCorrect = question.type === 'ordering' ? 1 : question.correctOptions[index] ? 1 : 0;
      out.push(`INSERT INTO question_options (question_id, is_correct, "order") VALUES (${lastQuestion}, ${isCorrect}, ${index + 1});`);
      for (const locale of activeLocales) {
        out.push(
          `INSERT INTO question_option_translations (option_id, locale, text_mdx) VALUES ((SELECT max(id) FROM question_options), ${q(locale)}, ${q(question.text[locale]!.options[index])});`,
        );
      }
    }
    const pairCount = question.text['pt-BR']!.pairs.length;
    for (let index = 0; index < pairCount; index++) {
      out.push(`INSERT INTO question_matching_pairs (question_id, "order") VALUES (${lastQuestion}, ${index + 1});`);
      for (const locale of activeLocales) {
        const [left, right] = question.text[locale]!.pairs[index];
        out.push(
          `INSERT INTO question_matching_pair_translations (pair_id, locale, left_mdx, right_mdx) VALUES ((SELECT max(id) FROM question_matching_pairs), ${q(locale)}, ${q(left)}, ${q(right)});`,
        );
      }
    }
    for (const locale of activeLocales) {
      for (const answer of question.text[locale]!.answers) {
        out.push(`INSERT INTO question_accepted_answers (question_id, text, locale) VALUES (${lastQuestion}, ${q(answer)}, ${q(locale)});`);
      }
    }
    for (const tag of question.tags) {
      out.push(`INSERT INTO question_tags (question_id, tag_id) VALUES (${lastQuestion}, ${sel('tags', tag)});`);
    }
    for (const slug of question.lessons) {
      out.push(`INSERT INTO question_lessons (question_id, lesson_id) VALUES (${lastQuestion}, ${sel('lessons', slug)});`);
    }
    for (let index = 0; index < question.text['pt-BR']!.hints.length; index++) {
      out.push(`INSERT INTO question_hints (question_id, level) VALUES (${lastQuestion}, ${index + 1});`);
      for (const locale of activeLocales) {
        out.push(
          `INSERT INTO question_hint_translations (hint_id, locale, text_mdx) VALUES ((SELECT max(id) FROM question_hints), ${q(locale)}, ${q(question.text[locale]!.hints[index])});`,
        );
      }
    }
  }
  const ourTags = `(SELECT id FROM tags WHERE slug IN (${structure.tags.map((tag) => q(tag.slug)).join(', ')}))`;
  // Questions are found by their key, so a question added later by hand with one of the pack's tags is left alone.
  const ourQuestions = `(SELECT id FROM questions WHERE key LIKE ${q(`${pack}:%`)})`;
  rollback.push(
    `DELETE FROM question_lessons WHERE question_id IN ${ourQuestions};`,
    `DELETE FROM question_hint_translations WHERE hint_id IN (SELECT id FROM question_hints WHERE question_id IN ${ourQuestions});`,
    `DELETE FROM question_hints WHERE question_id IN ${ourQuestions};`,
    `DELETE FROM question_option_translations WHERE option_id IN (SELECT id FROM question_options WHERE question_id IN ${ourQuestions});`,
    `DELETE FROM question_options WHERE question_id IN ${ourQuestions};`,
    `DELETE FROM question_matching_pair_translations WHERE pair_id IN (SELECT id FROM question_matching_pairs WHERE question_id IN ${ourQuestions});`,
    `DELETE FROM question_matching_pairs WHERE question_id IN ${ourQuestions};`,
    `DELETE FROM question_accepted_answers WHERE question_id IN ${ourQuestions};`,
    `DELETE FROM question_translations WHERE question_id IN ${ourQuestions};`,
    `DELETE FROM question_tags WHERE question_id IN ${ourQuestions};`,
    `DELETE FROM questions WHERE key LIKE ${q(`${pack}:%`)};`,
    `DELETE FROM tag_translations WHERE tag_id IN ${ourTags};`,
    ...structure.tags
      .filter((tag) => tag.parent)
      .map((tag) => `DELETE FROM tags WHERE slug = ${q(tag.slug)};`),
    ...structure.tags.filter((tag) => !tag.parent).map((tag) => `DELETE FROM tags WHERE slug = ${q(tag.slug)};`),
  );
}

/**
 * Every lesson slug a question may link to: the lessons of all packs under the
 * same root, plus the ones already in the database but in no pack
 * (`existing-lessons.json`, a JSON array of slugs, optional).
 */
export function collectLessonSlugs(root: string): Set<string> {
  const slugs = new Set<string>();
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    const file = path.join(root, entry.name, 'structure.json');
    if (!entry.isDirectory() || !fs.existsSync(file)) continue;
    const structure = JSON.parse(fs.readFileSync(file, 'utf8')) as Structure;
    for (const section of structure.sections) for (const slug of section.lessons) slugs.add(slug);
  }
  const existing = path.join(root, 'existing-lessons.json');
  if (fs.existsSync(existing)) {
    for (const slug of JSON.parse(fs.readFileSync(existing, 'utf8')) as string[]) slugs.add(slug);
  }
  return slugs;
}

/**
 * Adds hints (in every locale of the pack) to questions that are already stored and have no key.
 * Each question is found by its pt-BR prompt, like in the translation-only mode.
 */
export function buildHintsSql(dir: string): { apply: string[]; rollback: string[] } {
  activeLocales = LOCALES;
  const structure = JSON.parse(fs.readFileSync(path.join(dir, 'structure.json'), 'utf8')) as Structure;
  const questions = loadQuestions(dir, new Set(structure.tags.map((tag) => tag.slug)), collectLessonSlugs(path.dirname(dir)));
  const apply: string[] = [];
  const rollback: string[] = [];
  for (const question of questions) {
    const ptHints = question.text['pt-BR']!.hints;
    if (ptHints.length === 0) continue;
    const questionId = `(SELECT question_id FROM question_translations WHERE locale = 'pt-BR' AND prompt_mdx = ${q(question.text['pt-BR']!.prompt)})`;
    apply.push(`-- ${question.id}`);
    ptHints.forEach((_, index) => {
      apply.push(`INSERT INTO question_hints (question_id, level) VALUES (${questionId}, ${index + 1});`);
      for (const locale of LOCALES) {
        apply.push(
          `INSERT INTO question_hint_translations (hint_id, locale, text_mdx) VALUES ((SELECT max(id) FROM question_hints), ${q(locale)}, ${q(question.text[locale]!.hints[index])});`,
        );
      }
    });
    rollback.push(
      `DELETE FROM question_hint_translations WHERE hint_id IN (SELECT id FROM question_hints WHERE question_id = ${questionId});`,
      `DELETE FROM question_hints WHERE question_id = ${questionId};`,
    );
  }
  return { apply, rollback };
}

export interface BuildOptions {
  /** Build pt-BR translations only; the site falls back to pt-BR for the other locales. */
  onlyPtBR?: boolean;
  lessons?: boolean;
  questions?: boolean;
}

export interface QuestionSummary {
  id: string;
  type: string;
  tags: string[];
  correctAnswer: string | null;
  hintCount: number;
  lessons: string[];
  check: string | null;
}

export interface BuiltPack {
  apply: string[];
  rollback: string[];
  questionCount: number;
  questions: QuestionSummary[];
}

/** Builds the apply and rollback statements of one pack. Throws a `SourceError` naming the file and line of a bad source. */
export function buildPackSql(dir: string, options: BuildOptions = {}): BuiltPack {
  activeLocales = options.onlyPtBR ? ['pt-BR'] : LOCALES;
  const structure = JSON.parse(fs.readFileSync(path.join(dir, 'structure.json'), 'utf8')) as Structure;
  const apply: string[] = [];
  const lessonRollback: string[] = [];
  const questionRollback: string[] = [];
  let questionCount = 0;
  let summaries: QuestionSummary[] = [];
  if (options.lessons ?? true) buildLessonSql(dir, structure, apply, lessonRollback);
  if (options.questions ?? true) {
    const questions = loadQuestions(
      dir,
      new Set(structure.tags.map((tag) => tag.slug)),
      collectLessonSlugs(path.dirname(dir)),
    );
    buildQuestionSql(path.basename(path.resolve(dir)), structure, questions, apply, questionRollback);
    questionCount = questions.length;
    summaries = questions.map((question) => ({
      id: question.id,
      type: question.type,
      tags: question.tags,
      correctAnswer: question.correctAnswer,
      hintCount: question.text['pt-BR']!.hints.length,
      lessons: question.lessons,
      check: question.text['pt-BR']!.check,
    }));
  }
  // Question rows reference lessons, so they are removed first.
  return { apply, rollback: [...questionRollback, ...lessonRollback], questionCount, questions: summaries };
}

function main() {
  const [dirArg, outArg, ...flags] = process.argv.slice(2);
  if (!dirArg || !outArg) {
    console.error('Usage: tsx content-sources/build-sql.ts <discipline-dir> <out-dir> [--lessons] [--questions]');
    process.exit(2);
  }
  const base = process.env.INIT_CWD ?? process.cwd();
  const dir = path.resolve(base, dirArg);
  const outDir = path.resolve(base, outArg);
  if (flags.includes('--only-pt-BR')) activeLocales = ['pt-BR'];
  const contentFlags = flags.filter((flag) => flag !== '--only-pt-BR');
  const wantLessons = contentFlags.length === 0 || contentFlags.includes('--lessons');
  const wantQuestions = contentFlags.length === 0 || contentFlags.includes('--questions');
  const structure = JSON.parse(fs.readFileSync(path.join(dir, 'structure.json'), 'utf8')) as Structure;
  const out: string[] = [];
  const rollback: string[] = [];
  if (flags.includes('--add-hints')) {
    try {
      const built = buildHintsSql(dir);
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, 'apply-hints.sql'), built.apply.join('\n') + '\n');
      fs.writeFileSync(path.join(outDir, 'rollback-hints.sql'), built.rollback.join('\n') + '\n');
      console.log(`wrote ${built.apply.length} statements to ${path.join(outDir, 'apply-hints.sql')}`);
    } catch (error) {
      if (error instanceof SourceError) {
        console.error(error.message);
        process.exit(1);
      }
      throw error;
    }
    return;
  }
  const addQuestionLocalesFlag = flags.find((flag) => flag.startsWith('--add-question-locales='));
  if (addQuestionLocalesFlag) {
    // Translation-only run for questions inserted earlier with --only-pt-BR.
    const locales = addQuestionLocalesFlag.split('=')[1].split(',') as Locale[];
    for (const locale of locales) {
      if (!(LOCALES as readonly string[]).includes(locale) || locale === 'pt-BR') {
        console.error(`--add-question-locales: invalid locale ${locale}`);
        process.exit(2);
      }
    }
    activeLocales = ['pt-BR', ...locales];
    try {
      const questions = loadQuestions(
        dir,
        new Set(structure.tags.map((tag) => tag.slug)),
        collectLessonSlugs(path.dirname(dir)),
      );
      buildQuestionTranslationSql(questions, locales, out, rollback);
      console.log(`questions: ${questions.length}`);
    } catch (error) {
      if (error instanceof SourceError) {
        console.error(error.message);
        process.exit(1);
      }
      throw error;
    }
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'apply-question-translations.sql'), out.join('\n') + '\n');
    fs.writeFileSync(path.join(outDir, 'rollback-question-translations.sql'), rollback.join('\n') + '\n');
    console.log(`wrote ${out.length} statements to ${path.join(outDir, 'apply-question-translations.sql')}`);
    return;
  }
  const addLocalesFlag = flags.find((flag) => flag.startsWith('--add-lesson-locales='));
  if (addLocalesFlag) {
    // Translation-only run for lessons inserted earlier with --only-pt-BR.
    const locales = addLocalesFlag.split('=')[1].split(',') as Locale[];
    for (const locale of locales) {
      if (!(LOCALES as readonly string[]).includes(locale) || locale === 'pt-BR') {
        console.error(`--add-lesson-locales: invalid locale ${locale}`);
        process.exit(2);
      }
    }
    activeLocales = ['pt-BR', ...locales];
    try {
      buildTranslationSql(dir, structure, locales, out, rollback);
    } catch (error) {
      if (error instanceof SourceError) {
        console.error(error.message);
        process.exit(1);
      }
      throw error;
    }
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'apply-lesson-translations.sql'), out.join('\n') + '\n');
    fs.writeFileSync(path.join(outDir, 'rollback-lesson-translations.sql'), rollback.join('\n') + '\n');
    console.log(`wrote ${out.length} statements to ${path.join(outDir, 'apply-lesson-translations.sql')}`);
    return;
  }
  try {
    const built = buildPackSql(dir, {
      onlyPtBR: flags.includes('--only-pt-BR'),
      lessons: wantLessons,
      questions: wantQuestions,
    });
    out.push(...built.apply);
    rollback.push(...built.rollback);
    if (wantQuestions) console.log(`questions: ${built.questionCount}`);
  } catch (error) {
    if (error instanceof SourceError) {
      console.error(error.message);
      process.exit(1);
    }
    throw error;
  }
  fs.mkdirSync(outDir, { recursive: true });
  const suffix = wantLessons && wantQuestions ? 'all' : wantLessons ? 'lessons' : 'questions';
  fs.writeFileSync(path.join(outDir, `apply-${suffix}.sql`), out.join('\n') + '\n');
  fs.writeFileSync(path.join(outDir, `rollback-${suffix}.sql`), rollback.join('\n') + '\n');
  console.log(`wrote ${out.length} statements to ${path.join(outDir, `apply-${suffix}.sql`)}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) main();
