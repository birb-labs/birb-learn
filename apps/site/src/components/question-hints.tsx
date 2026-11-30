'use client';

import { useTranslations } from 'next-intl';
import { Icon } from '@birb-learn/theme';
import type { HintLevel } from '@/lib/hints';
import type { ExportedHint } from '@/lib/simulado-selection';
import styles from './question-hints.module.css';

const LABEL_KEYS = { 1: 'hintLight', 2: 'hintModerate', 3: 'hintStrong' } as const;

export function QuestionHints({
  hints,
  used,
  onReveal,
}: {
  hints: ExportedHint[] | undefined;
  used: HintLevel[];
  onReveal: (level: HintLevel) => void;
}) {
  const t = useTranslations('simulado.taking');
  if (!hints || hints.length === 0) return null;

  return (
    <div className={styles.hints}>
      <div className={styles.buttons}>
        {hints.map((hint) => (
          <button
            key={hint.level}
            type="button"
            className={styles.button}
            data-level={hint.level}
            disabled={used.includes(hint.level)}
            onClick={() => onReveal(hint.level)}
          >
            <Icon name="lightbulb" size={14} aria-hidden />
            {t(LABEL_KEYS[hint.level])}
          </button>
        ))}
      </div>
      {hints
        .filter((hint) => used.includes(hint.level))
        .map((hint) => (
          <div key={hint.level} className={styles.revealed} data-level={hint.level}>
            <p className={styles.revealedLabel}>{t(LABEL_KEYS[hint.level])}</p>
            {/* eslint-disable-next-line react/no-danger -- pre-rendered at build time from our own MDX */}
            <div dangerouslySetInnerHTML={{ __html: hint.html }} />
          </div>
        ))}
    </div>
  );
}
