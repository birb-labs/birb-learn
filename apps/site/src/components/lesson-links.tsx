import { useTranslations } from 'next-intl';
import { Icon } from '@birb-learn/theme';
import { Link } from '@/i18n/navigation';
import { lessonHref } from '@/lib/content-navigation';
import type { ExportedLessonLink } from '@/lib/simulado-selection';
import styles from './lesson-links.module.css';

export function LessonLinks({ lessons }: { lessons: ExportedLessonLink[] | undefined }) {
  const t = useTranslations('simulado.results');
  if (!lessons || lessons.length === 0) return null;

  return (
    <div className={styles.box}>
      <p className={styles.label}>
        <Icon name="book-open" size={14} aria-hidden />
        {t('reviewTheory')}
      </p>
      <ul className={styles.list}>
        {lessons.map((lesson) => (
          <li key={lesson.slug}>
            <Link href={lessonHref(lesson.disciplineSlug, lesson.subjectSlug, lesson.slug)} className={styles.link}>
              {lesson.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
