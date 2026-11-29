import { beforeEach, describe, expect, it } from 'vitest';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { migrate } from 'drizzle-orm/better-sqlite3/migrator';
import { buildReorganizeSql, loadTaxonomy } from './reorganize';

const here = path.dirname(fileURLToPath(import.meta.url));
const taxonomy = loadTaxonomy(path.join(here, 'taxonomy.json'));

const T = (pt: string) => `'${pt}'`;

/** The production structure before the reorganization: Física holds one subject with a single Mecânica topic. */
function productionLikeDb() {
  const db = new Database(':memory:');
  migrate(drizzle(db), { migrationsFolder: path.resolve(here, '../packages/content-schema/drizzle') });
  db.exec(`
    INSERT INTO disciplines (slug, "order") VALUES ('matematica', 1), ('fisica', 2);
    INSERT INTO discipline_translations (discipline_id, locale, name) VALUES
      (1, 'pt-BR', 'Matemática'), (1, 'en-US', 'Mathematics'), (1, 'es', 'Matemáticas'),
      (2, 'pt-BR', 'Física'), (2, 'en-US', 'Physics'), (2, 'es', 'Física');
    INSERT INTO subjects (discipline_id, slug, "order") VALUES (1, 'calculo', 1), (2, 'fisica', 2);
    INSERT INTO subject_translations (subject_id, locale, name) VALUES
      (1, 'pt-BR', 'Cálculo'), (1, 'en-US', 'Calculus'), (1, 'es', 'Cálculo'),
      (2, 'pt-BR', 'Física'), (2, 'en-US', 'Physics'), (2, 'es', 'Física');
    INSERT INTO topics (subject_id, slug, "order") VALUES (1, 'limites', 1), (2, 'mecanica', 1);
    INSERT INTO topic_translations (topic_id, locale, name) VALUES
      (1, 'pt-BR', 'Limites'), (1, 'en-US', 'Limits'), (1, 'es', 'Límites'),
      (2, 'pt-BR', 'Mecânica'), (2, 'en-US', 'Mechanics'), (2, 'es', 'Mecánica');
    INSERT INTO sections (topic_id, slug, "order") VALUES
      (1, 'ideia-intuitiva-de-limite', 1),
      (2, 'lancamento-de-projeteis', 1), (2, 'trabalho-potencia-rendimento', 2), (2, 'dinamica-de-newton', 3),
      (2, 'energia', 4), (2, 'gravitacao', 5), (2, 'revisao-de-mecanica', 6);
    INSERT INTO section_translations (section_id, locale, name)
      SELECT id, 'pt-BR', slug FROM sections;
    INSERT INTO lessons (section_id, slug, "order") VALUES
      (1, 'o-que-e-um-limite', 1), (2, 'lancamento-horizontal', 1), (2, 'lancamento-obliquo', 2),
      (3, 'trabalho', 1), (4, 'plano-inclinado', 1), (5, 'energia-cinetica', 1),
      (6, 'leis-de-kepler', 1), (7, 'resumo-de-formulas', 1);
    INSERT INTO lesson_translations (lesson_id, locale, title) SELECT id, 'pt-BR', slug FROM lessons;
    INSERT INTO tags (slug, parent_tag_id, subject_id) VALUES ('energia', NULL, 2);
    INSERT INTO tags (slug, parent_tag_id, subject_id) VALUES ('energia-cinetica', 1, 2);
    INSERT INTO tag_translations (tag_id, locale, name) SELECT id, 'pt-BR', slug FROM tags;
    INSERT INTO questions (type, difficulty, correct_answer, answer_format) VALUES ('numeric', 'easy', '1', 'text');
    INSERT INTO question_translations (question_id, locale, prompt_mdx, resolution_mdx) VALUES (1, 'pt-BR', 'p', 'r');
    INSERT INTO question_tags (question_id, tag_id) VALUES (1, 2);
  `);
  return db;
}

function snapshot(db: Database.Database) {
  const rows = (sql: string) => db.prepare(sql).all();
  return {
    disciplines: rows(`SELECT slug FROM disciplines ORDER BY slug`),
    subjects: rows(
      `SELECT s.slug, s."order", d.slug AS discipline, t.name FROM subjects s JOIN disciplines d ON d.id = s.discipline_id JOIN subject_translations t ON t.subject_id = s.id AND t.locale = 'pt-BR' ORDER BY s.slug`,
    ),
    topics: rows(`SELECT t.slug, t."order", s.slug AS subject FROM topics t JOIN subjects s ON s.id = t.subject_id ORDER BY t.slug`),
    topicNames: rows(`SELECT count(*) AS n FROM topic_translations`),
    sections: rows(`SELECT s.slug, s."order", t.slug AS topic FROM sections s JOIN topics t ON t.id = s.topic_id ORDER BY s.slug`),
    lessons: rows(`SELECT slug FROM lessons ORDER BY slug`),
    tags: rows(`SELECT g.slug, s.slug AS subject FROM tags g JOIN subjects s ON s.id = g.subject_id ORDER BY g.slug`),
  };
}

let db: Database.Database;
beforeEach(() => {
  db = productionLikeDb();
});

describe('buildReorganizeSql', () => {
  it('moves every Física section to its topic and leaves section, lesson and tag slugs unchanged', () => {
    const before = snapshot(db);
    db.exec(buildReorganizeSql(taxonomy).apply.join('\n'));
    const after = snapshot(db);

    expect(after.sections.map((s) => (s as { slug: string }).slug)).toEqual(before.sections.map((s) => (s as { slug: string }).slug));
    expect(after.lessons).toEqual(before.lessons);
    expect(after.tags.map((t) => (t as { slug: string }).slug)).toEqual(before.tags.map((t) => (t as { slug: string }).slug));
    const topicOf = Object.fromEntries(after.sections.map((s) => [(s as { slug: string }).slug, (s as { topic: string }).topic]));
    expect(topicOf).toMatchObject({
      'ideia-intuitiva-de-limite': 'limites',
      'lancamento-de-projeteis': 'cinematica',
      'dinamica-de-newton': 'dinamica',
      'trabalho-potencia-rendimento': 'trabalho-e-energia',
      energia: 'trabalho-e-energia',
      gravitacao: 'gravitacao',
      'revisao-de-mecanica': 'revisao-de-mecanica',
    });
  });

  it('replaces the Física subject by Mecânica and Fluidos and creates Química with its two subjects', () => {
    db.exec(buildReorganizeSql(taxonomy).apply.join('\n'));
    const { subjects, disciplines, topics } = snapshot(db);

    expect(disciplines).toEqual([{ slug: 'fisica' }, { slug: 'matematica' }, { slug: 'quimica' }]);
    expect(subjects).toEqual([
      { slug: 'calculo', order: 1, discipline: 'matematica', name: 'Cálculo' },
      { slug: 'fluidos', order: 3, discipline: 'fisica', name: 'Fluidos' },
      { slug: 'mecanica', order: 2, discipline: 'fisica', name: 'Mecânica' },
      { slug: 'quimica-inorganica', order: 5, discipline: 'quimica', name: 'Química Inorgânica' },
      { slug: 'quimica-nuclear', order: 4, discipline: 'quimica', name: 'Química Nuclear' },
    ]);
    expect(topics.map((t) => (t as { slug: string }).slug)).toEqual([
      'cinematica',
      'dinamica',
      'estatica',
      'funcoes-inorganicas',
      'gravitacao',
      'hidrostatica',
      'limites',
      'radioatividade',
      'reacoes-inorganicas',
      'revisao-de-mecanica',
      'trabalho-e-energia',
    ]);
  });

  it('gives every new topic, subject and discipline all three locale names', () => {
    db.exec(buildReorganizeSql(taxonomy).apply.join('\n'));

    const missing = db
      .prepare(
        `SELECT 'topic' AS kind, t.slug FROM topics t WHERE (SELECT count(*) FROM topic_translations WHERE topic_id = t.id) <> 3
         UNION ALL SELECT 'subject', s.slug FROM subjects s WHERE (SELECT count(*) FROM subject_translations WHERE subject_id = s.id) <> 3
         UNION ALL SELECT 'discipline', d.slug FROM disciplines d WHERE (SELECT count(*) FROM discipline_translations WHERE discipline_id = d.id) <> 3`,
      )
      .all();
    expect(missing).toEqual([]);
  });

  it('keeps the tags on the renamed subject and the questions on their tags', () => {
    db.exec(buildReorganizeSql(taxonomy).apply.join('\n'));

    expect(snapshot(db).tags).toEqual([
      { slug: 'energia', subject: 'mecanica' },
      { slug: 'energia-cinetica', subject: 'mecanica' },
    ]);
    expect(db.prepare(`SELECT count(*) AS n FROM question_tags`).get()).toEqual({ n: 1 });
  });

  it('leaves no foreign key violation and no lesson outside the Mecânica or Fluidos subjects', () => {
    db.exec(buildReorganizeSql(taxonomy).apply.join('\n'));

    expect(db.pragma('foreign_key_check')).toEqual([]);
    const outside = db
      .prepare(
        `SELECT l.slug FROM lessons l JOIN sections se ON se.id = l.section_id JOIN topics t ON t.id = se.topic_id JOIN subjects s ON s.id = t.subject_id
         WHERE s.slug NOT IN ('calculo', 'mecanica', 'fluidos')`,
      )
      .all();
    expect(outside).toEqual([]);
  });

  it('rollback restores the structure that existed before', () => {
    const before = snapshot(db);
    const { apply, rollback } = buildReorganizeSql(taxonomy);

    db.exec(apply.join('\n'));
    db.exec(rollback.join('\n'));

    expect(snapshot(db)).toEqual(before);
    expect(db.pragma('foreign_key_check')).toEqual([]);
  });
});
