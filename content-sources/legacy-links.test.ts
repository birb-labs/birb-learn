import { beforeEach, describe, expect, it } from 'vitest';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { migrate } from 'drizzle-orm/better-sqlite3/migrator';
import { buildLegacyLinksSql } from './legacy-links';

const here = path.dirname(fileURLToPath(import.meta.url));
const mapping = { 'tag-a': ['lesson-1', 'lesson-2'], 'tag-b': ['lesson-3'], 'tag-missing': ['lesson-1'] };

let db: Database.Database;

beforeEach(() => {
  db = new Database(':memory:');
  migrate(drizzle(db), { migrationsFolder: path.resolve(here, '../packages/content-schema/drizzle') });
  db.exec(`
    INSERT INTO disciplines (slug, "order") VALUES ('d', 1);
    INSERT INTO subjects (discipline_id, slug, "order") VALUES (1, 's', 1);
    INSERT INTO topics (subject_id, slug, "order") VALUES (1, 't', 1);
    INSERT INTO sections (topic_id, slug, "order") VALUES (1, 'sec', 1);
    INSERT INTO lessons (section_id, slug, "order") VALUES (1, 'lesson-1', 1), (1, 'lesson-2', 2), (1, 'lesson-3', 3);
    INSERT INTO tags (slug, subject_id) VALUES ('tag-a', 1), ('tag-b', 1), ('other', 1);
    INSERT INTO questions (type, difficulty, correct_answer, answer_format) VALUES
      ('numeric', 'easy', '1', 'text'), ('numeric', 'easy', '1', 'text'), ('numeric', 'easy', '1', 'text');
    INSERT INTO question_tags (question_id, tag_id) VALUES (1, 1), (2, 1), (2, 2), (3, 3);
  `);
});

const links = () =>
  db
    .prepare(`SELECT ql.question_id AS q, l.slug FROM question_lessons ql JOIN lessons l ON l.id = ql.lesson_id ORDER BY q, l.slug`)
    .all();

describe('buildLegacyLinksSql', () => {
  it('links each tagged question to the lessons of every tag it carries', () => {
    db.exec(buildLegacyLinksSql(mapping).apply.join('\n'));

    expect(links()).toEqual([
      { q: 1, slug: 'lesson-1' },
      { q: 1, slug: 'lesson-2' },
      { q: 2, slug: 'lesson-1' },
      { q: 2, slug: 'lesson-2' },
      { q: 2, slug: 'lesson-3' },
    ]);
  });

  it('can run twice and keeps links that were added by hand', () => {
    db.exec(`INSERT INTO question_lessons (question_id, lesson_id) VALUES (3, 1);`);
    const { apply } = buildLegacyLinksSql(mapping);

    db.exec(apply.join('\n'));
    db.exec(apply.join('\n'));

    expect(links()).toHaveLength(6);
  });

  it('rollback removes the links it added for tagged questions', () => {
    const { apply, rollback } = buildLegacyLinksSql(mapping);
    db.exec(apply.join('\n'));

    db.exec(rollback.join('\n'));

    expect(links()).toEqual([]);
  });
});
