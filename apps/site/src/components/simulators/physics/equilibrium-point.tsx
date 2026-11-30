'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Readout, SliderControl, useFormatNumber } from './physics-controls';
import { asRecord, numberParam } from './params';
import { resultantOf, type PolarForce } from './statics-math';
import { SvgArrow } from './svg-arrow';
import styles from './physics.module.css';

export interface EquilibriumPointParams {
  forces?: { magnitude?: number; angle?: number }[];
}

const W = 480;
const H = 300;
const CENTER_X = W / 2;
const CENTER_Y = H / 2;
const PIXELS_PER_NEWTON = 4;
const DEFAULT_FORCES: PolarForce[] = [
  { magnitude: 10, angle: 0 },
  { magnitude: 10, angle: 120 },
  { magnitude: 10, angle: 240 },
];

function initialForces(value: unknown): PolarForce[] {
  if (!Array.isArray(value) || value.length !== 3) return DEFAULT_FORCES;
  return value.map((entry, index) => {
    const record = asRecord(entry);
    return {
      magnitude: numberParam(record.magnitude, DEFAULT_FORCES[index].magnitude, 0, 30),
      angle: numberParam(record.angle, DEFAULT_FORCES[index].angle, 0, 360),
    };
  });
}

export function EquilibriumPoint({ params }: { params: EquilibriumPointParams }) {
  const t = useTranslations('simulators.physics');
  const format = useFormatNumber();
  const [forces, setForces] = useState<PolarForce[]>(() => initialForces(asRecord(params).forces));

  const result = resultantOf(forces);
  const tip = (x: number, y: number) => [CENTER_X + x * PIXELS_PER_NEWTON, CENTER_Y - y * PIXELS_PER_NEWTON] as const;

  function update(index: number, change: Partial<PolarForce>) {
    setForces((previous) => previous.map((force, i) => (i === index ? { ...force, ...change } : force)));
  }

  return (
    <div className={styles.simulator}>
      <svg viewBox={`0 0 ${W} ${H}`} className={styles.svg} role="img" aria-label={t('forcesLabel')}>
        {forces.map((force, index) => {
          const radians = (force.angle * Math.PI) / 180;
          const [x, y] = tip(force.magnitude * Math.cos(radians), force.magnitude * Math.sin(radians));
          return <SvgArrow key={index} x1={CENTER_X} y1={CENTER_Y} x2={x} y2={y} className={styles.arrowForce} />;
        })}
        {result.magnitude >= 0.05 && (
          <SvgArrow
            x1={CENTER_X}
            y1={CENTER_Y}
            x2={tip(result.x, result.y)[0]}
            y2={tip(result.x, result.y)[1]}
            className={styles.resultant}
          />
        )}
        <circle cx={CENTER_X} cy={CENTER_Y} r={6} className={styles.body} />
      </svg>
      <div className={styles.controls}>
        {forces.map((force, index) => (
          <div key={index} className={styles.simulator}>
            <SliderControl
              label={t('forceMagnitude', { n: index + 1 })}
              value={force.magnitude}
              min={0}
              max={30}
              step={1}
              unit="N"
              onChange={(magnitude) => update(index, { magnitude })}
            />
            <SliderControl
              label={t('forceAngle', { n: index + 1 })}
              value={force.angle}
              min={0}
              max={360}
              step={5}
              unit="°"
              onChange={(angle) => update(index, { angle })}
            />
          </div>
        ))}
      </div>
      <div className={styles.readouts}>
        <Readout>
          {t('resultantX')} = <strong>{format(result.x, 2)} N</strong>
        </Readout>
        <Readout>
          {t('resultantY')} = <strong>{format(result.y, 2)} N</strong>
        </Readout>
        <Readout>
          {t('resultantMagnitude')} = <strong>{format(result.magnitude, 2)} N</strong>
        </Readout>
      </div>
      <p className={result.balanced ? styles.statusOk : styles.statusWarn} role="status">
        {result.balanced ? t('pointBalanced') : t('pointUnbalanced')}
      </p>
    </div>
  );
}
