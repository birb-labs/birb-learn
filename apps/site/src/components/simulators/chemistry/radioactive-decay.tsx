'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Readout, SliderControl, useFormatNumber } from '../physics/physics-controls';
import { asRecord, numberParam } from '../physics/params';
import styles from '../physics/physics.module.css';
import { decayRemaining, halfLivesElapsed } from './chemistry-math';

export interface RadioactiveDecayParams {
  /** Initial mass, in grams. */
  mass?: number;
  halfLife?: number;
  time?: number;
}

const W = 480;
const H = 240;
const PAD_X = 40;
const PAD_TOP = 20;
const PAD_BOTTOM = 36;
const SPAN_IN_HALF_LIVES = 8;

export function RadioactiveDecay({ params }: { params: RadioactiveDecayParams }) {
  const t = useTranslations('simulators.chemistry');
  const format = useFormatNumber();
  const raw = asRecord(params);
  const [mass, setMass] = useState(numberParam(raw.mass, 80, 10, 200));
  const [halfLife, setHalfLife] = useState(numberParam(raw.halfLife, 5, 1, 30));
  const [time, setTime] = useState(numberParam(raw.time, 10, 0, 240));

  const span = halfLife * SPAN_IN_HALF_LIVES;
  const shownTime = Math.min(time, span);
  const remaining = decayRemaining(mass, halfLife, shownTime);
  const toX = (value: number) => PAD_X + (value / span) * (W - 2 * PAD_X);
  const toY = (value: number) => PAD_TOP + (1 - value / mass) * (H - PAD_TOP - PAD_BOTTOM);
  const curve = Array.from({ length: 81 }, (_, i) => {
    const x = (span * i) / 80;
    return `${toX(x)},${toY(decayRemaining(mass, halfLife, x))}`;
  });

  return (
    <div className={styles.simulator}>
      <svg viewBox={`0 0 ${W} ${H}`} className={styles.svg} role="img" aria-label={t('decayLabel')}>
        <line x1={PAD_X} x2={W - PAD_X} y1={toY(0)} y2={toY(0)} className={styles.axis} />
        <line x1={PAD_X} x2={PAD_X} y1={PAD_TOP} y2={toY(0)} className={styles.axis} />
        {Array.from({ length: SPAN_IN_HALF_LIVES }, (_, i) => (
          <line key={i} x1={toX(halfLife * (i + 1))} x2={toX(halfLife * (i + 1))} y1={toY(0)} y2={toY(0) + 5} className={styles.axis} />
        ))}
        <path d={`M ${curve.join(' L ')}`} className={styles.curve} />
        <line x1={toX(shownTime)} x2={toX(shownTime)} y1={toY(remaining)} y2={toY(0)} className={styles.guide} />
        <line x1={PAD_X} x2={toX(shownTime)} y1={toY(remaining)} y2={toY(remaining)} className={styles.guide} />
        <circle cx={toX(shownTime)} cy={toY(remaining)} r={6} className={styles.marker} />
        <text x={W - PAD_X} y={H - 10} textAnchor="end" className={styles.svgText}>
          {t('elapsedTime')} ({t('unitDays')})
        </text>
      </svg>
      <div className={styles.controls}>
        <SliderControl label={t('initialMass')} value={mass} min={10} max={200} step={10} unit="g" onChange={setMass} />
        <SliderControl label={t('halfLife')} value={halfLife} min={1} max={30} step={1} unit={t('unitDays')} onChange={setHalfLife} />
        <SliderControl label={t('elapsedTime')} value={shownTime} min={0} max={span} step={halfLife / 2} unit={t('unitDays')} onChange={setTime} />
      </div>
      <div className={styles.readouts}>
        <Readout>
          {t('halfLivesElapsed')} = <strong>{format(halfLivesElapsed(shownTime, halfLife), 2)}</strong>
        </Readout>
        <Readout>
          {t('remainingMass')} = <strong>{format(remaining, 2)} g</strong>
        </Readout>
        <Readout>
          {t('decayedMass')} = <strong>{format(mass - remaining, 2)} g</strong>
        </Readout>
        <Readout>
          {t('remainingFraction')} = <strong>{format((remaining / mass) * 100, 1)} %</strong>
        </Readout>
      </div>
      <p className={styles.note}>{t('decayNote')}</p>
    </div>
  );
}
