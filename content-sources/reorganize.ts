/**
 * Generates the SQL that reorganizes the content tree into the taxonomy of
 * `taxonomy.json`, plus a rollback that restores the previous structure.
 * Section, lesson and tag slugs never change, so reading progress and
 * question tags survive; only the subject `fisica` is renamed to `mecanica`.
 *
 * Usage: tsx content-sources/reorganize.ts <out-dir>
 * Apply the rollback only after the content added under the new topics is gone.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const LOCALES = ['pt-BR', 'en-US', 'es'] as const;
type Names = Record<(typeof LOCALES)[number], string>;

export interface Taxonomy {
  disciplines: { slug: string; order: number; names: Names }[];
  renameSubject: { from: string; to: string; names: Names; previousNames: Names };
  subjects: { slug: string; discipline: string; order: number; names: Names }[];
  topics: { slug: string; subject: string; order: number; names: Names }[];
  moveSections: { slug: string; topic: string; order: number; previousOrder: number }[];
  retireTopic: { slug: string; subject: string; order: number; names: Names };
}

export function loadTaxonomy(file: string): Taxonomy {
  return JSON.parse(fs.readFileSync(file, 'utf8')) as Taxonomy;
}

const q = (value: string) => `'${value.replace(/'/g, "''")}'`;
const sel = (table: string, slug: string) => `(SELECT id FROM ${table} WHERE slug = ${q(slug)})`;

function translations(table: string, fk: string, parent: string, names: Names, valueColumn = 'name'): string[] {
  return LOCALES.map(
    (locale) => `INSERT INTO ${table} (${fk}, locale, ${valueColumn}) VALUES (${parent}, ${q(locale)}, ${q(names[locale])});`,
  );
}

export function buildReorganizeSql(taxonomy: Taxonomy): { apply: string[]; rollback: string[] } {
  const apply: string[] = [];
  const undo: string[][] = [];
  const step = (forward: string[], backward: string[]) => {
    apply.push(...forward);
    undo.unshift(backward);
  };

  for (const discipline of taxonomy.disciplines) {
    const id = sel('disciplines', discipline.slug);
    step(
      [
        `INSERT INTO disciplines (slug, "order") VALUES (${q(discipline.slug)}, ${discipline.order});`,
        ...translations('discipline_translations', 'discipline_id', id, discipline.names),
      ],
      [`DELETE FROM discipline_translations WHERE discipline_id = ${id};`, `DELETE FROM disciplines WHERE slug = ${q(discipline.slug)};`],
    );
  }

  const { from, to, names, previousNames } = taxonomy.renameSubject;
  const renameNames = (target: string, values: Names) =>
    LOCALES.map(
      (locale) =>
        `UPDATE subject_translations SET name = ${q(values[locale])} WHERE locale = ${q(locale)} AND subject_id = ${sel('subjects', target)};`,
    );
  step(
    [`UPDATE subjects SET slug = ${q(to)} WHERE slug = ${q(from)};`, ...renameNames(to, names)],
    [...renameNames(to, previousNames), `UPDATE subjects SET slug = ${q(from)} WHERE slug = ${q(to)};`],
  );

  for (const subject of taxonomy.subjects) {
    const id = sel('subjects', subject.slug);
    step(
      [
        `INSERT INTO subjects (discipline_id, slug, "order") VALUES (${sel('disciplines', subject.discipline)}, ${q(subject.slug)}, ${subject.order});`,
        ...translations('subject_translations', 'subject_id', id, subject.names),
      ],
      [`DELETE FROM subject_translations WHERE subject_id = ${id};`, `DELETE FROM subjects WHERE slug = ${q(subject.slug)};`],
    );
  }

  for (const topic of taxonomy.topics) {
    const id = sel('topics', topic.slug);
    step(
      [
        `INSERT INTO topics (subject_id, slug, "order") VALUES (${sel('subjects', topic.subject)}, ${q(topic.slug)}, ${topic.order});`,
        ...translations('topic_translations', 'topic_id', id, topic.names),
      ],
      [`DELETE FROM topic_translations WHERE topic_id = ${id};`, `DELETE FROM topics WHERE slug = ${q(topic.slug)};`],
    );
  }

  const retired = taxonomy.retireTopic;
  const retiredId = sel('topics', retired.slug);
  for (const move of taxonomy.moveSections) {
    step(
      [`UPDATE sections SET topic_id = ${sel('topics', move.topic)}, "order" = ${move.order} WHERE slug = ${q(move.slug)};`],
      [`UPDATE sections SET topic_id = ${retiredId}, "order" = ${move.previousOrder} WHERE slug = ${q(move.slug)};`],
    );
  }

  // Every section has left the old topic by now; a leftover section makes this delete fail loudly.
  step(
    [`DELETE FROM topic_translations WHERE topic_id = ${retiredId};`, `DELETE FROM topics WHERE slug = ${q(retired.slug)};`],
    [
      `INSERT INTO topics (subject_id, slug, "order") VALUES (${sel('subjects', retired.subject)}, ${q(retired.slug)}, ${retired.order});`,
      ...translations('topic_translations', 'topic_id', retiredId, retired.names),
    ],
  );

  return { apply, rollback: undo.flat() };
}

function main() {
  const [outArg] = process.argv.slice(2);
  if (!outArg) {
    console.error('Usage: tsx content-sources/reorganize.ts <out-dir>');
    process.exit(2);
  }
  const outDir = path.resolve(process.env.INIT_CWD ?? process.cwd(), outArg);
  const taxonomy = loadTaxonomy(path.join(path.dirname(fileURLToPath(import.meta.url)), 'taxonomy.json'));
  const { apply, rollback } = buildReorganizeSql(taxonomy);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'apply-reorganize.sql'), apply.join('\n') + '\n');
  fs.writeFileSync(path.join(outDir, 'rollback-reorganize.sql'), rollback.join('\n') + '\n');
  console.log(`wrote ${apply.length} statements to ${path.join(outDir, 'apply-reorganize.sql')}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) main();
