import { Hono } from 'hono';
import {
  getD1Db,
  disciplines,
  disciplineTranslations,
  lessons,
  lessonBlocks,
  lessonBlockTranslations,
  lessonTranslations,
  questionAcceptedAnswers,
  questionHints,
  questionHintTranslations,
  questionLessons,
  questionMatchingPairs,
  questionMatchingPairTranslations,
  questionOptions,
  questionOptionTranslations,
  questions,
  questionTags,
  questionTranslations,
  sections,
  sectionTranslations,
  subjects,
  subjectTranslations,
  tags,
  tagTranslations,
  topics,
  topicTranslations,
} from '@birb-learn/content-schema';
import type { Env } from '../env';

export const exportRoutes = new Hono<{ Bindings: Env }>();

exportRoutes.get('/', async (c) => {
  const authHeader = c.req.header('Authorization') ?? '';
  if (authHeader !== `Bearer ${c.env.EXPORT_SECRET}`) {
    return c.json({ error: 'Unauthorized' }, 401);
  }

  const db = getD1Db(c.env.DB);
  return c.json({
    disciplines: await db.select().from(disciplines).all(),
    disciplineTranslations: await db.select().from(disciplineTranslations).all(),
    subjects: await db.select().from(subjects).all(),
    subjectTranslations: await db.select().from(subjectTranslations).all(),
    topics: await db.select().from(topics).all(),
    topicTranslations: await db.select().from(topicTranslations).all(),
    sections: await db.select().from(sections).all(),
    sectionTranslations: await db.select().from(sectionTranslations).all(),
    lessons: await db.select().from(lessons).all(),
    lessonTranslations: await db.select().from(lessonTranslations).all(),
    lessonBlocks: await db.select().from(lessonBlocks).all(),
    lessonBlockTranslations: await db.select().from(lessonBlockTranslations).all(),
    tags: await db.select().from(tags).all(),
    tagTranslations: await db.select().from(tagTranslations).all(),
    questions: await db.select().from(questions).all(),
    questionTranslations: await db.select().from(questionTranslations).all(),
    questionOptions: await db.select().from(questionOptions).all(),
    questionOptionTranslations: await db.select().from(questionOptionTranslations).all(),
    questionTags: await db.select().from(questionTags).all(),
    questionAcceptedAnswers: await db.select().from(questionAcceptedAnswers).all(),
    questionMatchingPairs: await db.select().from(questionMatchingPairs).all(),
    questionMatchingPairTranslations: await db.select().from(questionMatchingPairTranslations).all(),
    questionHints: await db.select().from(questionHints).all(),
    questionHintTranslations: await db.select().from(questionHintTranslations).all(),
    questionLessons: await db.select().from(questionLessons).all(),
  });
});
