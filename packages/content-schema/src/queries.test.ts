import { beforeEach, describe, expect, it } from 'vitest';
import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { migrate } from 'drizzle-orm/better-sqlite3/migrator';
import { eq } from 'drizzle-orm';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import * as schema from './schema';
import {
  getAllLessonSlugs,
  getContentTree,
  getLessonBySlug,
  getLessonForAdminEdit,
  getQuestionForAdminEdit,
  getQuestionsForExport,
  getSubjects,
  getTagTree,
} from './queries';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function createTestDb() {
  const sqlite = new Database(':memory:');
  const db = drizzle(sqlite, { schema });
  migrate(db, { migrationsFolder: path.resolve(__dirname, '../drizzle') });
  return db;
}

type TestDb = ReturnType<typeof createTestDb>;

function seedFixture(db: TestDb) {
  db.insert(schema.disciplines).values({ slug: 'matematica', order: 1 }).run();
  const discipline = db.select().from(schema.disciplines).all()[0];
  db.insert(schema.disciplineTranslations)
    .values({ disciplineId: discipline.id, locale: 'pt-BR', name: 'Matemática' })
    .run();

  db.insert(schema.subjects).values({ disciplineId: discipline.id, slug: 'calculo', order: 1 }).run();
  const subject = db.select().from(schema.subjects).all()[0];
  db.insert(schema.subjectTranslations)
    .values({ subjectId: subject.id, locale: 'pt-BR', name: 'Cálculo' })
    .run();

  db.insert(schema.topics).values({ subjectId: subject.id, slug: 'limites', order: 1 }).run();
  const topic = db.select().from(schema.topics).all()[0];
  db.insert(schema.topicTranslations)
    .values({ topicId: topic.id, locale: 'pt-BR', name: 'Limites' })
    .run();

  db.insert(schema.sections)
    .values({ topicId: topic.id, slug: 'limites-laterais', order: 1 })
    .run();
  const section = db.select().from(schema.sections).all()[0];
  db.insert(schema.sectionTranslations)
    .values({ sectionId: section.id, locale: 'pt-BR', name: 'Limites Laterais' })
    .run();

  db.insert(schema.lessons)
    .values([
      { sectionId: section.id, slug: 'definicao-de-limite', order: 1 },
      { sectionId: section.id, slug: 'limites-laterais-exemplo', order: 2 },
    ])
    .run();
  const lessons = db.select().from(schema.lessons).all();
  const definicaoLesson = lessons.find((l) => l.slug === 'definicao-de-limite')!;
  const exemploLesson = lessons.find((l) => l.slug === 'limites-laterais-exemplo')!;
  db.insert(schema.lessonTranslations)
    .values([
      { lessonId: definicaoLesson.id, locale: 'pt-BR', title: 'Definição de Limite' },
      { lessonId: exemploLesson.id, locale: 'pt-BR', title: 'Exemplo de Limite Lateral' },
    ])
    .run();

  db.insert(schema.lessonBlocks)
    .values([
      { lessonId: definicaoLesson.id, order: 1, type: 'text' },
      { lessonId: definicaoLesson.id, order: 2, type: 'curiosity' },
      { lessonId: exemploLesson.id, order: 1, type: 'text' },
    ])
    .run();
  const blocks = db.select().from(schema.lessonBlocks).all();
  const definicaoTextBlock = blocks.find((b) => b.lessonId === definicaoLesson.id && b.type === 'text')!;
  const definicaoCuriosityBlock = blocks.find((b) => b.lessonId === definicaoLesson.id && b.type === 'curiosity')!;
  const exemploTextBlock = blocks.find((b) => b.lessonId === exemploLesson.id)!;
  db.insert(schema.lessonBlockTranslations)
    .values([
      { blockId: definicaoTextBlock.id, locale: 'pt-BR', bodyMdx: '# Definição\n\nConteúdo de exemplo.' },
      { blockId: definicaoCuriosityBlock.id, locale: 'pt-BR', title: 'Você sabia?', bodyMdx: 'Uma curiosidade de exemplo.' },
      { blockId: exemploTextBlock.id, locale: 'pt-BR', bodyMdx: '# Exemplo\n\nOutro conteúdo.' },
    ])
    .run();

  db.insert(schema.tags).values({ slug: 'limites', subjectId: subject.id }).run();
  const topicTag = db.select().from(schema.tags).all()[0];
  db.insert(schema.tagTranslations)
    .values({ tagId: topicTag.id, locale: 'pt-BR', name: 'Limites' })
    .run();

  db.insert(schema.tags)
    .values({ slug: 'limites-laterais', subjectId: subject.id, parentTagId: topicTag.id })
    .run();
  const subtopicTag = db.select().from(schema.tags).where(eq(schema.tags.slug, 'limites-laterais')).get()!;
  db.insert(schema.tagTranslations)
    .values({ tagId: subtopicTag.id, locale: 'pt-BR', name: 'Limites Laterais' })
    .run();

  db.insert(schema.questions)
    .values({
      type: 'multiple_choice',
      difficulty: 'easy',
      correctAnswer: null,
    })
    .run();
  const mcQuestion = db.select().from(schema.questions).all()[0];
  db.insert(schema.questionTranslations)
    .values({
      questionId: mcQuestion.id,
      locale: 'pt-BR',
      promptMdx: 'Qual é o valor de $1 + 1$?',
      resolutionMdx: 'A soma de $1 + 1$ é $2$.',
    })
    .run();

  db.insert(schema.questionOptions)
    .values([
      { questionId: mcQuestion.id, isCorrect: false, order: 1 },
      { questionId: mcQuestion.id, isCorrect: true, order: 2 },
    ])
    .run();
  const mcOptions = db.select().from(schema.questionOptions).where(eq(schema.questionOptions.questionId, mcQuestion.id)).all();
  db.insert(schema.questionOptionTranslations)
    .values([
      { optionId: mcOptions[0].id, locale: 'pt-BR', textMdx: '1' },
      { optionId: mcOptions[1].id, locale: 'pt-BR', textMdx: '2' },
    ])
    .run();

  db.insert(schema.questionTags).values({ questionId: mcQuestion.id, tagId: topicTag.id }).run();

  db.insert(schema.questions)
    .values({
      type: 'numeric',
      difficulty: 'medium',
      correctAnswer: '1.5',
    })
    .run();
  const numericQuestion = db.select().from(schema.questions).all()[1];
  db.insert(schema.questionTranslations)
    .values({
      questionId: numericQuestion.id,
      locale: 'pt-BR',
      promptMdx: 'Quanto é $3 \\div 2$?',
      resolutionMdx: 'A divisão de $3$ por $2$ é igual a $1.5$.',
    })
    .run();

  db.insert(schema.questionTags)
    .values([
      { questionId: numericQuestion.id, tagId: topicTag.id },
      { questionId: numericQuestion.id, tagId: subtopicTag.id },
    ])
    .run();

  db.insert(schema.questions)
    .values({
      type: 'multiple_response',
      difficulty: 'hard',
      correctAnswer: null,
    })
    .run();
  const multiResponseQuestion = db.select().from(schema.questions).all()[2];
  db.insert(schema.questionTranslations)
    .values({
      questionId: multiResponseQuestion.id,
      locale: 'pt-BR',
      promptMdx: 'Quais das afirmações abaixo são verdadeiras?',
      resolutionMdx: 'A primeira e a terceira afirmações são verdadeiras.',
    })
    .run();

  db.insert(schema.questionOptions)
    .values([
      { questionId: multiResponseQuestion.id, isCorrect: true, order: 1 },
      { questionId: multiResponseQuestion.id, isCorrect: false, order: 2 },
      { questionId: multiResponseQuestion.id, isCorrect: true, order: 3 },
    ])
    .run();
  const multiResponseOptions = db
    .select()
    .from(schema.questionOptions)
    .where(eq(schema.questionOptions.questionId, multiResponseQuestion.id))
    .all();
  db.insert(schema.questionOptionTranslations)
    .values([
      { optionId: multiResponseOptions[0].id, locale: 'pt-BR', textMdx: 'Afirmação 1' },
      { optionId: multiResponseOptions[1].id, locale: 'pt-BR', textMdx: 'Afirmação 2' },
      { optionId: multiResponseOptions[2].id, locale: 'pt-BR', textMdx: 'Afirmação 3' },
    ])
    .run();

  db.insert(schema.questionTags).values({ questionId: multiResponseQuestion.id, tagId: topicTag.id }).run();

  db.insert(schema.questions)
    .values({
      type: 'true_false',
      difficulty: 'easy',
      correctAnswer: 'true',
    })
    .run();
  const trueFalseQuestion = db.select().from(schema.questions).all()[3];
  db.insert(schema.questionTranslations)
    .values({
      questionId: trueFalseQuestion.id,
      locale: 'pt-BR',
      promptMdx: 'O limite de uma função constante é sempre ela mesma?',
      resolutionMdx: 'Sim, $\\lim_{x \\to a} c = c$.',
    })
    .run();

  db.insert(schema.questionTags).values({ questionId: trueFalseQuestion.id, tagId: topicTag.id }).run();

  db.insert(schema.questions)
    .values({
      type: 'short_text',
      difficulty: 'medium',
      correctAnswer: null,
    })
    .run();
  const shortTextQuestion = db.select().from(schema.questions).all()[4];
  db.insert(schema.questionTranslations)
    .values({
      questionId: shortTextQuestion.id,
      locale: 'pt-BR',
      promptMdx: 'Como se chama o teorema que garante uma raiz entre dois pontos de sinais opostos?',
      resolutionMdx: 'Teorema do Valor Intermediário.',
    })
    .run();

  db.insert(schema.questionAcceptedAnswers)
    .values([
      { questionId: shortTextQuestion.id, text: 'Teorema do Valor Intermediário' },
      { questionId: shortTextQuestion.id, text: 'TVI' },
    ])
    .run();

  db.insert(schema.questions)
    .values({
      type: 'ordering',
      difficulty: 'medium',
      correctAnswer: null,
    })
    .run();
  const orderingQuestion = db.select().from(schema.questions).all()[5];
  db.insert(schema.questionTranslations)
    .values({
      questionId: orderingQuestion.id,
      locale: 'pt-BR',
      promptMdx: 'Ordene os passos para calcular $\\lim_{x\\to 3}\\frac{x^2-9}{x-3}$.',
      resolutionMdx: 'Fatorar, cancelar, substituir.',
    })
    .run();

  db.insert(schema.questionOptions)
    .values([
      { questionId: orderingQuestion.id, isCorrect: false, order: 1 },
      { questionId: orderingQuestion.id, isCorrect: false, order: 2 },
      { questionId: orderingQuestion.id, isCorrect: false, order: 3 },
    ])
    .run();
  const orderingOptions = db
    .select()
    .from(schema.questionOptions)
    .where(eq(schema.questionOptions.questionId, orderingQuestion.id))
    .all();
  db.insert(schema.questionOptionTranslations)
    .values([
      { optionId: orderingOptions[0].id, locale: 'pt-BR', textMdx: 'Fatorar o numerador' },
      { optionId: orderingOptions[1].id, locale: 'pt-BR', textMdx: 'Cancelar o fator comum' },
      { optionId: orderingOptions[2].id, locale: 'pt-BR', textMdx: 'Substituir $x=3$' },
    ])
    .run();

  db.insert(schema.questions)
    .values({
      type: 'matching',
      difficulty: 'hard',
      correctAnswer: null,
    })
    .run();
  const matchingQuestion = db.select().from(schema.questions).all()[6];
  db.insert(schema.questionTranslations)
    .values({
      questionId: matchingQuestion.id,
      locale: 'pt-BR',
      promptMdx: 'Associe cada tipo de descontinuidade à sua descrição.',
      resolutionMdx: 'Ver Lição 5.1.',
    })
    .run();

  db.insert(schema.questionMatchingPairs)
    .values([
      { questionId: matchingQuestion.id, order: 1 },
      { questionId: matchingQuestion.id, order: 2 },
    ])
    .run();
  const matchingPairs = db
    .select()
    .from(schema.questionMatchingPairs)
    .where(eq(schema.questionMatchingPairs.questionId, matchingQuestion.id))
    .all();
  db.insert(schema.questionMatchingPairTranslations)
    .values([
      {
        pairId: matchingPairs[0].id,
        locale: 'pt-BR',
        leftMdx: 'Removível',
        rightMdx: 'O limite existe mas difere de $f(a)$',
      },
      {
        pairId: matchingPairs[1].id,
        locale: 'pt-BR',
        leftMdx: 'Salto',
        rightMdx: 'Os limites laterais existem mas discordam',
      },
    ])
    .run();

  db.insert(schema.questions)
    .values({
      type: 'short_text',
      difficulty: 'hard',
      correctAnswer: null,
      answerFormat: 'math',
    })
    .run();
  const mathShortTextQuestion = db.select().from(schema.questions).all()[7];
  db.insert(schema.questionTranslations)
    .values({
      questionId: mathShortTextQuestion.id,
      locale: 'pt-BR',
      promptMdx: 'Calcule $\\lim_{x \\to 2} (3x + 1)$.',
      resolutionMdx: 'Substituição direta: $3(2)+1=7$.',
    })
    .run();

  db.insert(schema.questionAcceptedAnswers)
    .values([{ questionId: mathShortTextQuestion.id, text: '7' }])
    .run();
}

describe('content-schema queries', () => {
  let db: TestDb;

  beforeEach(() => {
    db = createTestDb();
    seedFixture(db);
  });

  it('getContentTree returns the full nested hierarchy in the requested locale', async () => {
    const tree = await getContentTree(db, 'pt-BR');

    expect(tree).toHaveLength(1);
    expect(tree[0].slug).toBe('matematica');
    expect(tree[0].name).toBe('Matemática');
    expect(typeof tree[0].id).toBe('number');
    expect(tree[0].subjects).toHaveLength(1);
    const [subject] = tree[0].subjects;
    expect(subject.slug).toBe('calculo');
    expect(subject.name).toBe('Cálculo');
    expect(subject.topics).toHaveLength(1);
    expect(subject.topics[0].slug).toBe('limites');
    expect(subject.topics[0].name).toBe('Limites');
    expect(subject.topics[0].sections).toHaveLength(1);
    expect(subject.topics[0].sections[0].slug).toBe('limites-laterais');
    expect(subject.topics[0].sections[0].name).toBe('Limites Laterais');
    expect(subject.topics[0].sections[0].lessons).toHaveLength(2);
    expect(subject.topics[0].sections[0].lessons.map((l) => l.slug)).toEqual([
      'definicao-de-limite',
      'limites-laterais-exemplo',
    ]);
    expect(subject.topics[0].sections[0].lessons[0].title).toBe('Definição de Limite');
    // The tree payload must not carry full lesson bodies.
    expect(subject.topics[0].sections[0].lessons[0]).not.toHaveProperty('bodyMdx');
  });

  it('getContentTree only nests each subject under its own discipline', async () => {
    db.insert(schema.disciplines).values({ slug: 'fisica', order: 2 }).run();
    const physics = db.select().from(schema.disciplines).where(eq(schema.disciplines.slug, 'fisica')).get()!;
    db.insert(schema.disciplineTranslations)
      .values({ disciplineId: physics.id, locale: 'pt-BR', name: 'Física' })
      .run();
    db.insert(schema.subjects).values({ disciplineId: physics.id, slug: 'mecanica', order: 1 }).run();
    const mechanics = db.select().from(schema.subjects).where(eq(schema.subjects.slug, 'mecanica')).get()!;
    db.insert(schema.subjectTranslations)
      .values({ subjectId: mechanics.id, locale: 'pt-BR', name: 'Mecânica' })
      .run();

    const tree = await getContentTree(db, 'pt-BR');

    expect(tree.map((d) => d.slug)).toEqual(['matematica', 'fisica']);
    expect(tree[0].subjects.map((s) => s.slug)).toEqual(['calculo']);
    expect(tree[1].subjects.map((s) => s.slug)).toEqual(['mecanica']);
  });

  it('getContentTree falls back to pt-BR names when a locale has no translation', async () => {
    const tree = await getContentTree(db, 'en-US');

    expect(tree[0].name).toBe('Matemática');
    expect(tree[0].subjects[0].name).toBe('Cálculo');
    expect(tree[0].subjects[0].topics[0].name).toBe('Limites');
  });

  it('getAllLessonSlugs returns every lesson slug regardless of locale', async () => {
    const slugs = await getAllLessonSlugs(db);
    expect(slugs.sort()).toEqual(['definicao-de-limite', 'limites-laterais-exemplo']);
  });

  it('getLessonBySlug returns the lesson with its ancestor chain in the requested locale', async () => {
    const lesson = await getLessonBySlug(db, 'definicao-de-limite', 'pt-BR');

    expect(lesson).toBeDefined();
    expect(lesson!.title).toBe('Definição de Limite');
    expect(lesson!.blocks).toHaveLength(2);
    expect(lesson!.blocks[0].type).toBe('text');
    expect(lesson!.blocks[0].bodyMdx).toContain('Conteúdo de exemplo');
    expect(lesson!.blocks[1].type).toBe('curiosity');
    expect(lesson!.blocks[1].title).toBe('Você sabia?');
    expect(lesson!.section).toEqual({ slug: 'limites-laterais', name: 'Limites Laterais' });
    expect(lesson!.topic).toEqual({ slug: 'limites', name: 'Limites' });
    expect(lesson!.subject).toEqual({ slug: 'calculo', name: 'Cálculo' });
    expect(lesson!.discipline).toEqual({ slug: 'matematica', name: 'Matemática' });
    expect(lesson!.isFallback).toBe(false);
  });

  it('getLessonBySlug falls back to pt-BR and sets isFallback when untranslated', async () => {
    const lesson = await getLessonBySlug(db, 'definicao-de-limite', 'es');

    expect(lesson).toBeDefined();
    expect(lesson!.title).toBe('Definição de Limite');
    expect(lesson!.isFallback).toBe(true);
  });

  it('getLessonBySlug prefers the real translation over the fallback when one exists', async () => {
    const lessonRow = db.select().from(schema.lessons).where(eq(schema.lessons.slug, 'definicao-de-limite')).get()!;
    db.insert(schema.lessonTranslations)
      .values({ lessonId: lessonRow.id, locale: 'en-US', title: 'Definition of Limit' })
      .run();

    const lesson = await getLessonBySlug(db, 'definicao-de-limite', 'en-US');

    expect(lesson!.title).toBe('Definition of Limit');
    // isFallback is still true overall: this lesson's blocks have no en-US
    // translations, so they fall back to pt-BR even though the title doesn't.
    expect(lesson!.isFallback).toBe(true);
  });

  it('getLessonBySlug returns the code columns of a code_exercise and falls back to the pt-BR payload', async () => {
    const lessonRow = db.select().from(schema.lessons).where(eq(schema.lessons.slug, 'definicao-de-limite')).get()!;
    const block = db
      .insert(schema.lessonBlocks)
      .values({ lessonId: lessonRow.id, order: 3, type: 'code_exercise', codeKind: 'write', codeLanguage: 'python' })
      .returning()
      .get();
    db.insert(schema.lessonBlockTranslations)
      .values({
        blockId: block.id,
        locale: 'pt-BR',
        title: 'Dobro',
        promptMdx: 'Escreva o dobro.',
        resolutionMdx: 'Multiplique por 2.',
        payloadJson: '{"starterCode":"# pt-BR"}',
      })
      .run();

    const ptBr = await getLessonBySlug(db, 'definicao-de-limite', 'pt-BR');
    const exercise = ptBr!.blocks.find((b) => b.type === 'code_exercise')!;
    expect(exercise.codeKind).toBe('write');
    expect(exercise.codeLanguage).toBe('python');
    expect(exercise.payloadJson).toBe('{"starterCode":"# pt-BR"}');

    const enUs = await getLessonBySlug(db, 'definicao-de-limite', 'en-US');
    const fallback = enUs!.blocks.find((b) => b.type === 'code_exercise')!;
    expect(fallback.codeKind).toBe('write');
    expect(fallback.payloadJson).toBe('{"starterCode":"# pt-BR"}');
    expect(enUs!.isFallback).toBe(true);

    // Non-code blocks carry nulls for the new fields.
    const text = ptBr!.blocks.find((b) => b.type === 'text')!;
    expect(text.codeKind).toBeNull();
    expect(text.codeLanguage).toBeNull();
    expect(text.payloadJson).toBeNull();
  });

  it('getLessonForAdminEdit returns the code columns of a code block', async () => {
    const lessonRow = db.select().from(schema.lessons).where(eq(schema.lessons.slug, 'definicao-de-limite')).get()!;
    const block = db
      .insert(schema.lessonBlocks)
      .values({ lessonId: lessonRow.id, order: 3, type: 'code_exercise', codeKind: 'find_bug', codeLanguage: 'ruby' })
      .returning()
      .get();
    db.insert(schema.lessonBlockTranslations)
      .values({ blockId: block.id, locale: 'pt-BR', promptMdx: 'p', resolutionMdx: 'r', payloadJson: '{"a":1}' })
      .run();

    const edit = await getLessonForAdminEdit(db, lessonRow.id);
    const edited = edit!.blocks.find((b) => b.type === 'code_exercise')!;
    expect(edited.codeKind).toBe('find_bug');
    expect(edited.codeLanguage).toBe('ruby');
    expect(edited.translations['pt-BR']!.payloadJson).toBe('{"a":1}');
  });

  it('getLessonBySlug returns undefined for an unknown slug', async () => {
    expect(await getLessonBySlug(db, 'does-not-exist', 'pt-BR')).toBeUndefined();
  });

  it('getLessonBySlug marks isFallback true when a block has no translation for the requested locale', async () => {
    const lessonRow = db.select().from(schema.lessons).where(eq(schema.lessons.slug, 'definicao-de-limite')).get()!;
    db.insert(schema.lessonTranslations)
      .values({ lessonId: lessonRow.id, locale: 'en-US', title: 'Definition of Limit' })
      .run();
    const blocksForLesson = db.select().from(schema.lessonBlocks).where(eq(schema.lessonBlocks.lessonId, lessonRow.id)).all();
    db.insert(schema.lessonBlockTranslations)
      .values({ blockId: blocksForLesson[0].id, locale: 'en-US', bodyMdx: '# Definition\n\nSample content.' })
      .run();
    // The second block (curiosity) is deliberately left untranslated for en-US.

    const lesson = await getLessonBySlug(db, 'definicao-de-limite', 'en-US');

    expect(lesson!.title).toBe('Definition of Limit'); // has its own en-US row
    expect(lesson!.blocks[0].bodyMdx).toContain('Sample content'); // has its own en-US row
    expect(lesson!.blocks[1].title).toBe('Você sabia?'); // fell back to pt-BR
    expect(lesson!.isFallback).toBe(true); // lesson-level flag is true because ANY block fell back
  });

  it('getLessonForAdminEdit returns lesson structure and every block with its per-locale translations', async () => {
    const lessonRow = db.select().from(schema.lessons).where(eq(schema.lessons.slug, 'definicao-de-limite')).get()!;

    const edit = await getLessonForAdminEdit(db, lessonRow.id);

    expect(edit).toBeDefined();
    expect(edit!.slug).toBe('definicao-de-limite');
    expect(edit!.translations['pt-BR']!.title).toBe('Definição de Limite');
    expect(edit!.blocks).toHaveLength(2);
    expect(edit!.blocks[0].type).toBe('text');
    expect(edit!.blocks[0].translations['pt-BR']!.bodyMdx).toContain('Conteúdo de exemplo');
    expect(edit!.blocks[1].type).toBe('curiosity');
    expect(edit!.blocks[1].translations['pt-BR']!.title).toBe('Você sabia?');
    expect(edit!.blocks[1].translations['en-US']).toBeUndefined();
  });

  it('getLessonForAdminEdit returns undefined for an unknown id', async () => {
    expect(await getLessonForAdminEdit(db, 999999)).toBeUndefined();
  });

  it('getTagTree returns topics with their subtopics nested in the requested locale', async () => {
    const subject = db.select().from(schema.subjects).all()[0];
    const tree = await getTagTree(db, 'pt-BR', subject.id);

    expect(tree).toHaveLength(1);
    expect(tree[0].slug).toBe('limites');
    expect(tree[0].name).toBe('Limites');
    expect(tree[0].subtopics).toHaveLength(1);
    expect(tree[0].subtopics[0].slug).toBe('limites-laterais');
    expect(tree[0].subtopics[0].name).toBe('Limites Laterais');
  });

  it('getTagTree scopes tags to the given subject, excluding tags from other subjects', async () => {
    const subject = db.select().from(schema.subjects).all()[0];
    db.insert(schema.subjects).values({ disciplineId: subject.disciplineId, slug: 'fisica', order: 2 }).run();
    const otherSubject = db.select().from(schema.subjects).where(eq(schema.subjects.slug, 'fisica')).get()!;
    db.insert(schema.tags).values({ slug: 'cinematica', subjectId: otherSubject.id }).run();

    const tree = await getTagTree(db, 'pt-BR', subject.id);

    expect(tree.map((t) => t.slug)).toEqual(['limites']);
  });

  it('getSubjects returns every subject with its translated name in the requested locale', async () => {
    const subjects = await getSubjects(db, 'pt-BR');

    expect(subjects).toHaveLength(1);
    expect(subjects[0].slug).toBe('calculo');
    expect(subjects[0].name).toBe('Cálculo');
  });

  it('getQuestionsForExport returns every question with its options and tags in the requested locale', async () => {
    const exported = await getQuestionsForExport(db, 'pt-BR');

    expect(exported).toHaveLength(8);

    const mc = exported.find((q) => q.type === 'multiple_choice')!;
    expect(mc).toBeDefined();
    expect(mc.options).toHaveLength(2);
    expect(mc.options.find((o) => o.isCorrect)?.textMdx).toBe('2');
    expect(mc.correctAnswer).toBeNull();
    expect(mc.tagIds).toHaveLength(1);
    expect(mc.isFallback).toBe(false);

    const numeric = exported.find((q) => q.type === 'numeric')!;
    expect(numeric).toBeDefined();
    expect(numeric.options).toHaveLength(0);
    expect(numeric.correctAnswer).toBe('1.5');
    expect(numeric.tagIds).toHaveLength(2);

    const multiResponse = exported.find((q) => q.type === 'multiple_response')!;
    expect(multiResponse).toBeDefined();
    expect(multiResponse.options).toHaveLength(3);
    expect(multiResponse.options.filter((o) => o.isCorrect)).toHaveLength(2);
    expect(multiResponse.correctAnswer).toBeNull();
    expect(multiResponse.tagIds).toHaveLength(1);
  });

  it('getQuestionsForExport falls back to pt-BR and sets isFallback for an untranslated question', async () => {
    const exported = await getQuestionsForExport(db, 'en-US');
    const mc = exported.find((q) => q.type === 'multiple_choice')!;

    expect(mc.promptMdx).toBe('Qual é o valor de $1 + 1$?');
    expect(mc.isFallback).toBe(true);
  });

  it('getQuestionsForExport returns a true_false question with its correctAnswer', async () => {
    const exported = await getQuestionsForExport(db, 'pt-BR');
    const trueFalse = exported.find((q) => q.type === 'true_false')!;

    expect(trueFalse).toBeDefined();
    expect(trueFalse.correctAnswer).toBe('true');
    expect(trueFalse.options).toHaveLength(0);
    expect(trueFalse.acceptedAnswers).toHaveLength(0);
    expect(trueFalse.matchingPairs).toHaveLength(0);
  });

  it('getQuestionsForExport gives a locale with no accepted answers of its own the pt-BR ones and marks the question as a fallback', async () => {
    const question = db.select().from(schema.questions).all().find((q) => q.type === 'short_text' && q.answerFormat === 'text')!;
    db.update(schema.questionAcceptedAnswers)
      .set({ locale: 'pt-BR' })
      .where(eq(schema.questionAcceptedAnswers.questionId, question.id))
      .run();

    const exported = await getQuestionsForExport(db, 'en-US');
    const shortText = exported.find((q) => q.id === question.id)!;

    expect(shortText.acceptedAnswers.map((a) => a.text).sort()).toEqual(['TVI', 'Teorema do Valor Intermediário'].sort());
    expect(shortText.isFallback).toBe(true);
  });

  it('getQuestionsForExport prefers the accepted answers a locale has over the pt-BR ones', async () => {
    const shortText = db.select().from(schema.questions).all().find((q) => q.type === 'short_text' && q.answerFormat === 'text')!;
    db.update(schema.questionAcceptedAnswers)
      .set({ locale: 'pt-BR' })
      .where(eq(schema.questionAcceptedAnswers.questionId, shortText.id))
      .run();
    db.insert(schema.questionAcceptedAnswers).values({ questionId: shortText.id, text: 'IVT', locale: 'en-US' }).run();

    const exported = await getQuestionsForExport(db, 'en-US');
    const found = exported.find((q) => q.id === shortText.id)!;

    expect(found.acceptedAnswers.map((a) => a.text)).toEqual(['IVT']);
  });

  it('getQuestionsForExport returns a short_text question with its pt-BR-locale accepted answers', async () => {
    const exported = await getQuestionsForExport(db, 'pt-BR');
    const shortText = exported.find((q) => q.type === 'short_text' && q.answerFormat === 'text')!;

    expect(shortText).toBeDefined();
    expect(shortText.acceptedAnswers.map((a) => a.text).sort()).toEqual(
      ['TVI', 'Teorema do Valor Intermediário'].sort(),
    );
  });

  it('getQuestionsForExport excludes text-mode accepted answers authored for a different locale', async () => {
    const shortTextQuestion = db
      .select()
      .from(schema.questions)
      .all()
      .find((q) => q.type === 'short_text' && q.answerFormat === 'text')!;
    db.insert(schema.questionAcceptedAnswers)
      .values({ questionId: shortTextQuestion.id, text: 'Intermediate Value Theorem', locale: 'en-US' })
      .run();

    const exportedPtBr = await getQuestionsForExport(db, 'pt-BR');
    const shortTextPtBr = exportedPtBr.find((q) => q.id === shortTextQuestion.id)!;
    expect(shortTextPtBr.acceptedAnswers.map((a) => a.text)).not.toContain('Intermediate Value Theorem');

    const exportedEnUs = await getQuestionsForExport(db, 'en-US');
    const shortTextEnUs = exportedEnUs.find((q) => q.id === shortTextQuestion.id)!;
    expect(shortTextEnUs.acceptedAnswers.map((a) => a.text)).toContain('Intermediate Value Theorem');
  });

  it('getQuestionsForExport includes a math-mode accepted answer (locale NULL) in every locale', async () => {
    const exportedPtBr = await getQuestionsForExport(db, 'pt-BR');
    const exportedEnUs = await getQuestionsForExport(db, 'en-US');
    const mathPtBr = exportedPtBr.find((q) => q.answerFormat === 'math')!;
    const mathEnUs = exportedEnUs.find((q) => q.answerFormat === 'math')!;

    expect(mathPtBr.acceptedAnswers.map((a) => a.text)).toEqual(['7']);
    expect(mathEnUs.acceptedAnswers.map((a) => a.text)).toEqual(['7']);
  });

  it('getQuestionsForExport returns "text" as the default answerFormat for a plain short_text question', async () => {
    const exported = await getQuestionsForExport(db, 'pt-BR');
    const plainShortText = exported.find(
      (q) => q.type === 'short_text' && q.promptMdx.includes('garante uma raiz'),
    );

    expect(plainShortText).toBeDefined();
    expect(plainShortText!.answerFormat).toBe('text');
  });

  it('getQuestionsForExport returns an ordering question with its options in correct order', async () => {
    const exported = await getQuestionsForExport(db, 'pt-BR');
    const ordering = exported.find((q) => q.type === 'ordering')!;

    expect(ordering).toBeDefined();
    expect(ordering.options.map((o) => o.textMdx)).toEqual([
      'Fatorar o numerador',
      'Cancelar o fator comum',
      'Substituir $x=3$',
    ]);
  });

  it('getQuestionsForExport returns a matching question with its pairs', async () => {
    const exported = await getQuestionsForExport(db, 'pt-BR');
    const matching = exported.find((q) => q.type === 'matching')!;

    expect(matching).toBeDefined();
    expect(matching.matchingPairs).toHaveLength(2);
    expect(matching.matchingPairs[0].leftMdx).toBe('Removível');
    expect(matching.matchingPairs[0].rightMdx).toBe('O limite existe mas difere de $f(a)$');
  });

  it('getQuestionForAdminEdit returns every locale translation and separates shared vs per-locale accepted answers', async () => {
    const mcQuestion = db.select().from(schema.questions).all().find((q) => q.type === 'multiple_choice')!;
    const mathQuestion = db.select().from(schema.questions).all().find((q) => q.answerFormat === 'math')!;

    const mcEdit = await getQuestionForAdminEdit(db, mcQuestion.id);
    expect(mcEdit).toBeDefined();
    expect(mcEdit!.translations['pt-BR']!.promptMdx).toBe('Qual é o valor de $1 + 1$?');
    expect(mcEdit!.translations['pt-BR']!.options).toHaveLength(2);

    const mathEdit = await getQuestionForAdminEdit(db, mathQuestion.id);
    expect(mathEdit!.acceptedAnswersShared).toEqual(['7']);
    expect(mathEdit!.acceptedAnswersByLocale).toEqual({});
  });

  it('getQuestionsForExport returns a code question with its code fields', async () => {
    const question = db
      .insert(schema.questions)
      .values({ type: 'code', difficulty: 'medium', key: 'cs-test-code', codeKind: 'predict_output', codeLanguage: 'postgresql' })
      .returning()
      .get();
    db.insert(schema.questionTranslations)
      .values({
        questionId: question.id,
        locale: 'pt-BR',
        promptMdx: 'Qual a saída?',
        resolutionMdx: 'A saída é 1.',
        codeJson: '{"starterCode":"SELECT 1;","expectedOutput":"1"}',
      })
      .run();

    const exported = await getQuestionsForExport(db, 'en-US');
    const code = exported.find((q) => q.type === 'code')!;
    expect(code).toBeDefined();
    expect(code.codeKind).toBe('predict_output');
    expect(code.codeLanguage).toBe('postgresql');
    expect(code.codeJson).toBe('{"starterCode":"SELECT 1;","expectedOutput":"1"}');
    expect(code.isFallback).toBe(true);

    const mc = exported.find((q) => q.type === 'multiple_choice')!;
    expect(mc.codeKind).toBeNull();
    expect(mc.codeLanguage).toBeNull();
    expect(mc.codeJson).toBeNull();

    const edit = await getQuestionForAdminEdit(db, question.id);
    expect(edit!.codeKind).toBe('predict_output');
    expect(edit!.codeLanguage).toBe('postgresql');
    expect(edit!.translations['pt-BR']!.codeJson).toBe('{"starterCode":"SELECT 1;","expectedOutput":"1"}');
  });

  it('enforces a unique question key but allows many null keys', () => {
    db.insert(schema.questions).values({ type: 'code', difficulty: 'easy', key: 'dup' }).run();
    expect(() => db.insert(schema.questions).values({ type: 'code', difficulty: 'easy', key: 'dup' }).run()).toThrow();
    db.insert(schema.questions).values({ type: 'code', difficulty: 'easy' }).run();
    db.insert(schema.questions).values({ type: 'code', difficulty: 'easy' }).run();
  });

  it('getQuestionForAdminEdit returns undefined for an unknown id', async () => {
    expect(await getQuestionForAdminEdit(db, 999999)).toBeUndefined();
  });
});

describe('isValidLocale', () => {
  it('accepts every supported locale', () => {
    for (const locale of schema.LOCALES) {
      expect(schema.isValidLocale(locale)).toBe(true);
    }
  });

  it('rejects near-miss and unknown locale strings', () => {
    // `resolveTranslation` only ever looks for the requested locale or `pt-BR`, so a
    // value like `en` written to a `locale` column would be invisible forever.
    for (const value of ['en', 'pt', 'es-ES', 'pt-br', 'EN-US', '']) {
      expect(schema.isValidLocale(value)).toBe(false);
    }
  });
});

describe('question hints and lesson links', () => {
  let db: TestDb;
  let questionId: number;
  let otherQuestionId: number;
  let lessonId: number;

  beforeEach(() => {
    db = createTestDb();
    seedFixture(db);
    const allQuestions = db.select().from(schema.questions).all();
    questionId = allQuestions.find((q) => q.type === 'multiple_choice')!.id;
    otherQuestionId = allQuestions.find((q) => q.type === 'numeric')!.id;
    lessonId = db.select().from(schema.lessons).where(eq(schema.lessons.slug, 'definicao-de-limite')).get()!.id;
  });

  function addHint(forQuestionId: number, level: number, texts: Partial<Record<schema.Locale, string>>) {
    db.insert(schema.questionHints).values({ questionId: forQuestionId, level }).run();
    const hint = db
      .select()
      .from(schema.questionHints)
      .where(eq(schema.questionHints.questionId, forQuestionId))
      .all()
      .find((h) => h.level === level)!;
    for (const [locale, textMdx] of Object.entries(texts)) {
      db.insert(schema.questionHintTranslations)
        .values({ hintId: hint.id, locale: locale as schema.Locale, textMdx: textMdx! })
        .run();
    }
  }

  it('exports hints ordered by level and an empty list for a question without hints', async () => {
    addHint(questionId, 3, { 'pt-BR': 'forte' });
    addHint(questionId, 1, { 'pt-BR': 'leve' });
    addHint(questionId, 2, { 'pt-BR': 'moderada' });

    const exported = await getQuestionsForExport(db, 'pt-BR');

    expect(exported.find((q) => q.id === questionId)!.hints).toEqual([
      { level: 1, textMdx: 'leve' },
      { level: 2, textMdx: 'moderada' },
      { level: 3, textMdx: 'forte' },
    ]);
    expect(exported.find((q) => q.id === otherQuestionId)!.hints).toEqual([]);
  });

  it('falls back to the pt-BR hint text and marks the question as a fallback', async () => {
    addHint(questionId, 1, { 'pt-BR': 'leve' });
    db.insert(schema.questionTranslations)
      .values({ questionId, locale: 'en-US', promptMdx: 'p', resolutionMdx: 'r' })
      .run();
    const options = db.select().from(schema.questionOptions).where(eq(schema.questionOptions.questionId, questionId)).all();
    for (const option of options) {
      db.insert(schema.questionOptionTranslations).values({ optionId: option.id, locale: 'en-US', textMdx: 'o' }).run();
    }

    const exported = await getQuestionsForExport(db, 'en-US');
    const question = exported.find((q) => q.id === questionId)!;

    expect(question.hints).toEqual([{ level: 1, textMdx: 'leve' }]);
    expect(question.isFallback).toBe(true);
  });

  it('exports lesson links with the discipline and subject slugs and the translated title', async () => {
    db.insert(schema.questionLessons).values({ questionId, lessonId }).run();

    const exported = await getQuestionsForExport(db, 'pt-BR');

    expect(exported.find((q) => q.id === questionId)!.lessonLinks).toEqual([
      {
        lessonId,
        slug: 'definicao-de-limite',
        title: 'Definição de Limite',
        disciplineSlug: 'matematica',
        subjectSlug: 'calculo',
      },
    ]);
    expect(exported.find((q) => q.id === otherQuestionId)!.lessonLinks).toEqual([]);
  });

  it('rejects a hint level outside 1 to 3 and a repeated level for the same question', () => {
    expect(() => db.insert(schema.questionHints).values({ questionId, level: 4 }).run()).toThrow();
    db.insert(schema.questionHints).values({ questionId, level: 1 }).run();
    expect(() => db.insert(schema.questionHints).values({ questionId, level: 1 }).run()).toThrow();
  });
});

describe('getQuestionForAdminEdit hints and lesson links', () => {
  it('returns hints by level with their translations and the linked lesson ids', async () => {
    const db = createTestDb();
    seedFixture(db);
    const question = db.select().from(schema.questions).all()[0];
    const lesson = db.select().from(schema.lessons).all()[0];
    db.insert(schema.questionLessons).values({ questionId: question.id, lessonId: lesson.id }).run();
    db.insert(schema.questionHints).values([
      { questionId: question.id, level: 2 },
      { questionId: question.id, level: 1 },
    ]).run();
    const hints = db.select().from(schema.questionHints).all();
    for (const hint of hints) {
      db.insert(schema.questionHintTranslations)
        .values({ hintId: hint.id, locale: 'pt-BR', textMdx: `pt ${hint.level}` })
        .run();
    }

    const edit = await getQuestionForAdminEdit(db, question.id);

    expect(edit!.hints).toEqual([
      { level: 1, translations: { 'pt-BR': 'pt 1' } },
      { level: 2, translations: { 'pt-BR': 'pt 2' } },
    ]);
    expect(edit!.lessonIds).toEqual([lesson.id]);
  });
});
