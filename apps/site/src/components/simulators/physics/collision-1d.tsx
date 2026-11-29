'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Readout, SliderControl, useFormatNumber } from './physics-controls';
import { asRecord, numberParam } from './params';
import { collide1D, collisionKind } from './collisions-math';
import { SvgArrow } from './svg-arrow';
import styles from './physics.module.css';

export interface Collision1DParams {
  m1?: number;
  v1?: number;
  m2?: number;
  v2?: number;
  e?: number;
}

const W = 480;
const H = 230;
const ROW_BEFORE = 80;
const ROW_AFTER = 190;
const PIXELS_PER_MPS = 7;

const tidy = (value: number) => (Math.abs(value) < 1e-9 ? 0 : value);

function Row({ y, m1, v1, m2, v2, label }: { y: number; m1: number; v1: number; m2: number; v2: number; label: string }) {
  const width1 = 20 + m1 * 6;
  const width2 = 20 + m2 * 6;
  const x1 = 120;
  const x2 = 300;
  return (
    <g>
      <text x={14} y={y - 20} className={styles.svgText}>
        {label}
      </text>
      <rect x={x1} y={y - 26} width={width1} height={26} className={styles.block} />
      <rect x={x2} y={y - 26} width={width2} height={26} className={styles.fluidBody} />
      {v1 !== 0 && (
        <SvgArrow x1={x1 + width1 / 2} y1={y - 38} x2={x1 + width1 / 2 + v1 * PIXELS_PER_MPS} y2={y - 38} className={styles.arrowForce} />
      )}
      {v2 !== 0 && (
        <SvgArrow x1={x2 + width2 / 2} y1={y - 38} x2={x2 + width2 / 2 + v2 * PIXELS_PER_MPS} y2={y - 38} className={styles.arrowFriction} />
      )}
    </g>
  );
}

export function Collision1D({ params }: { params: Collision1DParams }) {
  const t = useTranslations('simulators.physics');
  const format = useFormatNumber();
  const raw = asRecord(params);
  const [m1, setM1] = useState(numberParam(raw.m1, 2, 1, 10));
  const [v1, setV1] = useState(numberParam(raw.v1, 3, -10, 10));
  const [m2, setM2] = useState(numberParam(raw.m2, 1, 1, 10));
  const [v2, setV2] = useState(numberParam(raw.v2, 0, -10, 10));
  const [e, setE] = useState(numberParam(raw.e, 1, 0, 1));

  const result = collide1D({ m1, v1, m2, v2, e });
  const kind = collisionKind(e);
  const kindKey = { elastic: 'kindElastic', inelastic: 'kindInelastic', perfectlyInelastic: 'kindPerfectlyInelastic' }[kind];

  return (
    <div className={styles.simulator}>
      <svg viewBox={`0 0 ${W} ${H}`} className={styles.svg} role="img" aria-label={t('collisionLabel')}>
        <Row y={ROW_BEFORE} m1={m1} v1={v1} m2={m2} v2={v2} label={t('before')} />
        <Row y={ROW_AFTER} m1={m1} v1={tidy(result.v1)} m2={m2} v2={tidy(result.v2)} label={t('after')} />
      </svg>
      <div className={styles.controls}>
        <SliderControl label={t('massN', { n: 1 })} value={m1} min={1} max={10} step={1} unit="kg" onChange={setM1} />
        <SliderControl label={t('velocityN', { n: 1 })} value={v1} min={-10} max={10} step={1} unit="m/s" onChange={setV1} />
        <SliderControl label={t('massN', { n: 2 })} value={m2} min={1} max={10} step={1} unit="kg" onChange={setM2} />
        <SliderControl label={t('velocityN', { n: 2 })} value={v2} min={-10} max={10} step={1} unit="m/s" onChange={setV2} />
        <SliderControl label={t('restitution')} value={e} min={0} max={1} step={0.05} unit="" onChange={setE} />
      </div>
      <div className={styles.readouts}>
        <Readout>
          {t('finalVelocityN', { n: 1 })} = <strong>{format(tidy(result.v1), 2)} m/s</strong>
        </Readout>
        <Readout>
          {t('finalVelocityN', { n: 2 })} = <strong>{format(tidy(result.v2), 2)} m/s</strong>
        </Readout>
        <Readout>
          {t('momentumBefore')} = <strong>{format(tidy(result.momentumBefore), 2)} kg·m/s</strong>
        </Readout>
        <Readout>
          {t('momentumAfter')} = <strong>{format(tidy(result.momentumAfter), 2)} kg·m/s</strong>
        </Readout>
        <Readout>
          {t('energyBefore')} = <strong>{format(result.energyBefore, 2)} J</strong>
        </Readout>
        <Readout>
          {t('energyAfter')} = <strong>{format(result.energyAfter, 2)} J</strong>
        </Readout>
        <Readout>
          {t('energyLost')} = <strong>{format(tidy(result.energyLost), 2)} J</strong>
        </Readout>
      </div>
      <p className={kind === 'elastic' ? styles.statusOk : styles.statusWarn} role="status">
        {t(kindKey)}
      </p>
    </div>
  );
}
