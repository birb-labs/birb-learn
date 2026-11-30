'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Readout, SliderControl, useFormatNumber } from './physics-controls';
import { asRecord, numberParam } from './params';
import { hydrostaticPressure } from './fluids-math';
import { SvgArrow } from './svg-arrow';
import styles from './physics.module.css';

export interface HydrostaticPressureParams {
  depth?: number;
  density?: number;
  /** Pressure at the free surface, in pascals. */
  surface?: number;
  g?: number;
}

const W = 480;
const H = 260;
const TOP = 40;
const BOTTOM = 230;
const MAX_DEPTH = 40;
const ATM = 1.013e5;

export function HydrostaticPressure({ params }: { params: HydrostaticPressureParams }) {
  const t = useTranslations('simulators.physics');
  const format = useFormatNumber();
  const raw = asRecord(params);
  const g = numberParam(raw.g, 10, 1, 30);
  const surface = numberParam(raw.surface, 1e5, 0, 1e6);
  const [depth, setDepth] = useState(numberParam(raw.depth, 10, 0, MAX_DEPTH));
  const [density, setDensity] = useState(numberParam(raw.density, 1000, 500, 13600));

  const column = density * g * depth;
  const absolute = hydrostaticPressure({ surface, density, g, depth });
  const pointY = TOP + (depth / MAX_DEPTH) * (BOTTOM - TOP);

  return (
    <div className={styles.simulator}>
      <svg viewBox={`0 0 ${W} ${H}`} className={styles.svg} role="img" aria-label={t('pressureLabel')}>
        <rect x={120} y={TOP} width={240} height={BOTTOM - TOP} className={styles.liquid} />
        <path d={`M 120 ${TOP - 10} L 120 ${BOTTOM} L 360 ${BOTTOM} L 360 ${TOP - 10}`} className={styles.container} />
        <line x1={120} x2={360} y1={TOP} y2={TOP} className={styles.guide} />
        <line x1={240} x2={240} y1={TOP} y2={pointY} className={styles.marker} />
        <circle cx={240} cy={pointY} r={7} className={styles.body} />
        <SvgArrow x1={400} y1={TOP} x2={400} y2={pointY} className={styles.arrowFriction} />
        <text x={410} y={(TOP + pointY) / 2 + 4} className={styles.svgText}>
          h = {format(depth, 1)} m
        </text>
      </svg>
      <div className={styles.controls}>
        <SliderControl label={t('depth')} value={depth} min={0} max={MAX_DEPTH} step={0.5} unit="m" onChange={setDepth} />
        <SliderControl label={t('liquidDensity')} value={density} min={500} max={13600} step={100} unit="kg/m³" onChange={setDensity} />
      </div>
      <div className={styles.readouts}>
        <Readout>
          {t('surfacePressure')} = <strong>{format(surface, 0)} Pa</strong>
        </Readout>
        <Readout>
          {t('liquidColumnPressure')} = <strong>{format(column, 0)} Pa</strong>
        </Readout>
        <Readout>
          {t('absolutePressure')} = <strong>{format(absolute, 0)} Pa</strong>
        </Readout>
        <Readout>
          {t('absolutePressureAtm')} = <strong>{format(absolute / ATM, 2)} atm</strong>
        </Readout>
      </div>
      <p className={styles.note}>{t('pressureNote', { g: format(g, 1) })}</p>
    </div>
  );
}
