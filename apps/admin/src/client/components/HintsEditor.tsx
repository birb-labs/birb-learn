import styles from './HintsEditor.module.css';

export type HintLevel = 1 | 2 | 3;
export const HINT_LEVELS: HintLevel[] = [1, 2, 3];

const LABELS: Record<HintLevel, string> = { 1: 'Dica leve', 2: 'Dica moderada', 3: 'Dica forte' };

export function HintsEditor({
  hints,
  onChange,
}: {
  hints: Record<HintLevel, string>;
  onChange: (level: HintLevel, text: string) => void;
}) {
  return (
    <div className={styles.hints}>
      {HINT_LEVELS.map((level) => (
        <div key={level} className={styles.field}>
          <label htmlFor={`hint-${level}`}>{LABELS[level]}</label>
          <textarea
            id={`hint-${level}`}
            className={styles.textarea}
            rows={3}
            value={hints[level]}
            onChange={(event) => onChange(level, event.target.value)}
          />
        </div>
      ))}
    </div>
  );
}
