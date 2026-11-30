import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { migrate } from 'drizzle-orm/better-sqlite3/migrator';
import { buildHintsSql, buildPackSql } from './build-sql';

const here = path.dirname(fileURLToPath(import.meta.url));
const NAMES = { 'pt-BR': 'Nome', 'en-US': 'Name', es: 'Nombre' };

let root: string;
let packDir: string;

function write(file: string, content: string) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

function question(id: string, header: string, hints: string[] | null, resolution = '4') {
  const hintBlock = hints ? `---hints---\n${hints.map((hint) => `- ${hint}`).join('\n')}\n` : '';
  return `:::question ${id} ${header}\nQuanto é 2+2?\n${hintBlock}---resolution---\n${resolution}\n:::\n`;
}

function writePack(questions: string, extra: Record<string, unknown> = {}) {
  write(
    path.join(packDir, 'structure.json'),
    JSON.stringify({
      subject: 's',
      topic: 't',
      sections: [{ slug: 'sec', order: 1, names: NAMES, lessons: ['l1', 'l2'] }],
      reorder: [],
      tags: [{ slug: 'tg', names: NAMES }],
      ...extra,
    }),
  );
  for (const slug of ['l1', 'l2']) {
    write(path.join(packDir, 'lessons', slug, 'pt-BR.md'), `---\ntitle: Lição ${slug}\n---\n\n:::text\nTexto.\n:::\n`);
  }
  write(path.join(packDir, 'questions', 'g.pt-BR.md'), questions);
}

function freshDb() {
  const sqlite = new Database(':memory:');
  migrate(drizzle(sqlite), { migrationsFolder: path.resolve(here, '../packages/content-schema/drizzle') });
  sqlite.exec(`
    INSERT INTO disciplines (slug, "order") VALUES ('d', 1);
    INSERT INTO subjects (discipline_id, slug, "order") VALUES (1, 's', 1), (1, 's2', 2);
    INSERT INTO topics (subject_id, slug, "order") VALUES (1, 't', 1), (1, 't2', 2);
  `);
  return sqlite;
}

const count = (db: Database.Database, table: string) =>
  (db.prepare(`SELECT count(*) AS n FROM ${table}`).get() as { n: number }).n;

beforeEach(() => {
  root = fs.mkdtempSync(path.join(os.tmpdir(), 'birb-content-'));
  packDir = path.join(root, 'pack');
});

afterEach(() => {
  fs.rmSync(root, { recursive: true, force: true });
});

describe('buildPackSql hints and lesson links', () => {
  it('inserts three ordered hints and one lesson link per slug', () => {
    writePack(question('q1', 'numeric easy tg answer=4 lessons=l1,l2', ['leve', 'moderada', 'forte']));
    const db = freshDb();

    const { apply } = buildPackSql(packDir, { onlyPtBR: true });
    db.exec(apply.join('\n'));

    const hints = db
      .prepare(
        `SELECT h.level, t.text_mdx AS text, t.locale FROM question_hints h JOIN question_hint_translations t ON t.hint_id = h.id ORDER BY h.level`,
      )
      .all();
    expect(hints).toEqual([
      { level: 1, text: 'leve', locale: 'pt-BR' },
      { level: 2, text: 'moderada', locale: 'pt-BR' },
      { level: 3, text: 'forte', locale: 'pt-BR' },
    ]);
    const links = db
      .prepare(`SELECT l.slug FROM question_lessons ql JOIN lessons l ON l.id = ql.lesson_id ORDER BY l.slug`)
      .all();
    expect(links).toEqual([{ slug: 'l1' }, { slug: 'l2' }]);
  });

  it('fails with the file and line when a question has two hints', () => {
    writePack(question('q1', 'numeric easy tg answer=4 lessons=l1', ['leve', 'moderada']));

    expect(() => buildPackSql(packDir, { onlyPtBR: true })).toThrow(/g\.pt-BR\.md.*line 1.*q1.*3 hints/s);
  });

  it('fails when a lessons= slug matches no lesson of any pack', () => {
    writePack(question('q1', 'numeric easy tg answer=4 lessons=inexistente', ['a', 'b', 'c']));

    expect(() => buildPackSql(packDir, { onlyPtBR: true })).toThrow(/inexistente/);
  });

  it('accepts a lessons= slug that belongs to another pack under the same root', () => {
    write(
      path.join(root, 'other', 'structure.json'),
      JSON.stringify({ subject: 's', topic: 't', sections: [{ slug: 'o', order: 9, names: NAMES, lessons: ['lição-externa'] }], reorder: [], tags: [] }),
    );
    writePack(question('q1', 'numeric easy tg answer=4 lessons=lição-externa', ['a', 'b', 'c']));

    expect(() => buildPackSql(packDir, { onlyPtBR: true, questions: true, lessons: false })).not.toThrow();
  });

  it('accepts hints without lessons, and fails when lessons are given without hints', () => {
    writePack(question('q1', 'numeric easy tg answer=4', ['a', 'b', 'c']));
    expect(() => buildPackSql(packDir, { onlyPtBR: true })).not.toThrow();

    writePack(question('q1', 'numeric easy tg answer=4 lessons=l1', null));
    expect(() => buildPackSql(packDir, { onlyPtBR: true })).toThrow(/q1.*hints/s);
  });

  it('still builds a question that has neither hints nor lessons', () => {
    writePack(question('q1', 'numeric easy tg answer=4', null));
    const db = freshDb();

    db.exec(buildPackSql(packDir, { onlyPtBR: true }).apply.join('\n'));

    expect(count(db, 'questions')).toBe(1);
    expect(count(db, 'question_hints')).toBe(0);
    expect(count(db, 'question_lessons')).toBe(0);
  });

  it('rollback removes exactly what the apply script inserted', () => {
    writePack(question('q1', 'numeric easy tg answer=4 lessons=l1', ['a', 'b', 'c']));
    const db = freshDb();
    const { apply, rollback } = buildPackSql(packDir, { onlyPtBR: true });

    db.exec(apply.join('\n'));
    db.exec(rollback.join('\n'));

    for (const table of [
      'questions',
      'question_translations',
      'question_hints',
      'question_hint_translations',
      'question_lessons',
      'lessons',
      'sections',
      'tags',
    ]) {
      expect(count(db, table), table).toBe(0);
    }
    expect(count(db, 'topics')).toBe(2);
  });

  it('places each section under its own topic and each tag under its own subject when given', () => {
    writePack(question('q1', 'numeric easy tg answer=4 lessons=l1', ['a', 'b', 'c']), {
      sections: [{ slug: 'sec', order: 1, topic: 't2', names: NAMES, lessons: ['l1', 'l2'] }],
      tags: [{ slug: 'tg', subject: 's2', names: NAMES }],
    });
    const db = freshDb();

    db.exec(buildPackSql(packDir, { onlyPtBR: true }).apply.join('\n'));

    expect(db.prepare(`SELECT t.slug FROM sections s JOIN topics t ON t.id = s.topic_id`).get()).toEqual({ slug: 't2' });
    expect(db.prepare(`SELECT s.slug FROM tags g JOIN subjects s ON s.id = g.subject_id`).get()).toEqual({ slug: 's2' });
  });

  it('gives every inserted question a key made of the pack name and the question id', () => {
    writePack(question('q1', 'numeric easy tg answer=4 lessons=l1', ['a', 'b', 'c']));
    const db = freshDb();

    db.exec(buildPackSql(packDir, { onlyPtBR: true }).apply.join('\n'));

    expect(db.prepare(`SELECT key FROM questions`).all()).toEqual([{ key: 'pack:q1' }]);
  });

  it('refuses to apply the same pack twice instead of duplicating its questions', () => {
    writePack(question('q1', 'numeric easy tg answer=4 lessons=l1', ['a', 'b', 'c']));
    const db = freshDb();
    const { apply } = buildPackSql(packDir, { onlyPtBR: true });

    db.exec(apply.join('\n'));

    expect(() => db.exec(apply.join('\n'))).toThrow();
    expect(count(db, 'questions')).toBe(1);
  });

  it('rollback never deletes a question an admin added later with one of the pack tags, and stops at the tag it still uses', () => {
    writePack(question('q1', 'numeric easy tg answer=4 lessons=l1', ['a', 'b', 'c']));
    const db = freshDb();
    const { apply, rollback } = buildPackSql(packDir, { onlyPtBR: true });
    db.exec(apply.join('\n'));
    db.exec(`
      INSERT INTO questions (type, difficulty, correct_answer, answer_format) VALUES ('numeric', 'easy', '1', 'text');
      INSERT INTO question_translations (question_id, locale, prompt_mdx, resolution_mdx) VALUES ((SELECT max(id) FROM questions), 'pt-BR', 'manual', 'manual');
      INSERT INTO question_tags (question_id, tag_id) VALUES ((SELECT max(id) FROM questions), (SELECT id FROM tags WHERE slug = 'tg'));
    `);

    expect(() => db.exec(rollback.join('\n'))).toThrow(/FOREIGN KEY/);

    expect(db.prepare(`SELECT key FROM questions`).all()).toEqual([{ key: null }]);
    expect(count(db, 'question_translations')).toBe(1);
    expect(count(db, 'question_tags')).toBe(1);
  });

  it('rollback uses no temporary table, which D1 may not allow', () => {
    writePack(question('q1', 'numeric easy tg answer=4 lessons=l1', ['a', 'b', 'c']));

    expect(buildPackSql(packDir, { onlyPtBR: true }).rollback.join('\n')).not.toMatch(/TEMP/i);
  });
});

describe('buildHintsSql', () => {
  const NAMES3 = { 'pt-BR': 'N', 'en-US': 'N', es: 'N' };

  function writeThreeLocales() {
    write(
      path.join(packDir, 'structure.json'),
      JSON.stringify({ subject: 's', topic: 't', sections: [], reorder: [], tags: [{ slug: 'tg', names: NAMES3 }] }),
    );
    const body = (word: string) =>
      `:::question q1 numeric easy tg answer=4\nQuanto ${word}?\n---hints---\n- ${word}1\n- ${word}2\n- ${word}3\n---resolution---\n4\n:::\n`;
    write(path.join(packDir, 'questions', 'g.pt-BR.md'), body('pt'));
    write(path.join(packDir, 'questions', 'g.en-US.md'), `:::question q1\nHow much en?\n---hints---\n- en1\n- en2\n- en3\n---resolution---\n4\n:::\n`);
    write(path.join(packDir, 'questions', 'g.es.md'), `:::question q1\nCuanto es?\n---hints---\n- es1\n- es2\n- es3\n---resolution---\n4\n:::\n`.replace('g.es', 'g.es'));
  }

  function dbWithOldQuestion() {
    const db = freshDb();
    db.exec(`
      INSERT INTO questions (type, difficulty, correct_answer, answer_format) VALUES ('numeric', 'easy', '4', 'text');
      INSERT INTO question_translations (question_id, locale, prompt_mdx, resolution_mdx) VALUES (1, 'pt-BR', 'Quanto pt?', '4');
    `);
    return db;
  }

  it('adds the three hints, in every locale, to a question that is already stored and has no key', () => {
    writeThreeLocales();
    const db = dbWithOldQuestion();

    db.exec(buildHintsSql(packDir).apply.join('\n'));

    expect(
      db
        .prepare(`SELECT h.level, t.locale, t.text_mdx AS text FROM question_hints h JOIN question_hint_translations t ON t.hint_id = h.id ORDER BY h.level, t.locale`)
        .all(),
    ).toEqual([
      { level: 1, locale: 'en-US', text: 'en1' },
      { level: 1, locale: 'es', text: 'es1' },
      { level: 1, locale: 'pt-BR', text: 'pt1' },
      { level: 2, locale: 'en-US', text: 'en2' },
      { level: 2, locale: 'es', text: 'es2' },
      { level: 2, locale: 'pt-BR', text: 'pt2' },
      { level: 3, locale: 'en-US', text: 'en3' },
      { level: 3, locale: 'es', text: 'es3' },
      { level: 3, locale: 'pt-BR', text: 'pt3' },
    ]);
  });

  it('refuses to add the hints twice and rolls back to a question without hints', () => {
    writeThreeLocales();
    const db = dbWithOldQuestion();
    const { apply, rollback } = buildHintsSql(packDir);

    db.exec(apply.join('\n'));
    expect(() => db.exec(apply.join('\n'))).toThrow();
    db.exec(rollback.join('\n'));

    expect(count(db, 'question_hints')).toBe(0);
    expect(count(db, 'question_hint_translations')).toBe(0);
    expect(count(db, 'questions')).toBe(1);
  });

  it('fails the apply when the stored question cannot be found by its pt-BR prompt', () => {
    writeThreeLocales();
    const db = freshDb();

    expect(() => db.exec(buildHintsSql(packDir).apply.join('\n'))).toThrow();
  });
});
