import styles from './LessonPicker.module.css';

export interface LessonTreeDiscipline {
  slug: string;
  name: string;
  subjects: {
    slug: string;
    name: string;
    topics: {
      slug: string;
      name: string;
      sections: {
        slug: string;
        name: string;
        lessons: { id: number; slug: string; title: string }[];
      }[];
    }[];
  }[];
}

export function LessonPicker({
  tree,
  selectedLessonIds,
  onChange,
}: {
  tree: LessonTreeDiscipline[];
  selectedLessonIds: number[];
  onChange: (lessonIds: number[]) => void;
}) {
  function toggle(id: number) {
    onChange(selectedLessonIds.includes(id) ? selectedLessonIds.filter((lessonId) => lessonId !== id) : [...selectedLessonIds, id]);
  }

  return (
    <div>
      {tree.flatMap((discipline) =>
        discipline.subjects.flatMap((subject) =>
          subject.topics.flatMap((topic) =>
            topic.sections.map((section) => (
              <div key={section.slug}>
                <p className={styles.heading}>
                  {`${discipline.name} / ${subject.name} / ${topic.name} / ${section.name}`}
                </p>
                {section.lessons.map((lesson) => (
                  <label key={lesson.id} className={styles.row}>
                    <input
                      type="checkbox"
                      checked={selectedLessonIds.includes(lesson.id)}
                      onChange={() => toggle(lesson.id)}
                    />
                    {lesson.title}
                  </label>
                ))}
              </div>
            )),
          ),
        ),
      )}
    </div>
  );
}
