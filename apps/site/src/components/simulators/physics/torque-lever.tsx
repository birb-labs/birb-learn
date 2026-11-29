'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Readout, SliderControl, useFormatNumber } from './physics-controls';
import { asRecord, numberParam } from './params';
import { netTorque } from './statics-math';
import { SvgArrow } from './svg-arrow';
import styles from './physics.module.css';

export interface TorqueLeverParams {
  force?: number;
  arm?: number;
  angle?: number;
  loadForce?: number;
  loadArm?: number;
}

const W = 480;
const H = 220;
const PIVOT_X = W / 2;
const BEAM_Y = 140;
const PIXELS_PER_METRE = 100;
const PIXELS_PER_NEWTON = 1.1;

export function TorqueLever({ params }: { params: TorqueLeverParams }) {
  const t = useTranslations('simulators.physics');
  const format = useFormatNumber();
  const raw = asRecord(params);
  const [force, setForce] = useState(numberParam(raw.force, 20, 0, 100));
  const [arm, setArm] = useState(numberParam(raw.arm, 0.5, 0.1, 2));
  const [angle, setAngle] = useState(numberParam(raw.angle, 90, 0, 180));
  const [loadForce, setLoadForce] = useState(numberParam(raw.loadForce, 10, 0, 100));
  const [loadArm, setLoadArm] = useState(numberParam(raw.loadArm, 1, 0.1, 2));

  const result = netTorque({ force, arm, angle }, { force: loadForce, arm: loadArm });

  const appliedX = PIVOT_X - arm * PIXELS_PER_METRE;
  const radians = (angle * Math.PI) / 180;
  const forceLength = Math.max(8, force * PIXELS_PER_NEWTON);
  const loadX = PIVOT_X + loadArm * PIXELS_PER_METRE;
  const loadLength = Math.max(8, loadForce * PIXELS_PER_NEWTON);

  const statusKey = { balanced: 'leverBalanced', counterclockwise: 'leverCounterclockwise', clockwise: 'leverClockwise' }[result.state];

  return (
    <div className={styles.simulator}>
      <svg viewBox={`0 0 ${W} ${H}`} className={styles.svg} role="img" aria-label={t('torqueLeverLabel')}>
        <line x1={PIVOT_X - 210} x2={PIVOT_X + 210} y1={BEAM_Y} y2={BEAM_Y} className={styles.beam} />
        <polygon points={`${PIVOT_X},${BEAM_Y + 4} ${PIVOT_X - 16},${BEAM_Y + 36} ${PIVOT_X + 16},${BEAM_Y + 36}`} className={styles.pivot} />
        <SvgArrow
          x1={appliedX - forceLength * Math.cos(radians)}
          y1={BEAM_Y - forceLength * Math.sin(radians)}
          x2={appliedX}
          y2={BEAM_Y}
          className={styles.arrowForce}
        />
        <SvgArrow x1={loadX} y1={BEAM_Y - loadLength} x2={loadX} y2={BEAM_Y} className={styles.arrowFriction} />
        <text x={appliedX} y={BEAM_Y + 22} textAnchor="middle" className={styles.svgText}>
          F
        </text>
        <text x={loadX} y={BEAM_Y + 22} textAnchor="middle" className={styles.svgText}>
          P
        </text>
      </svg>
      <div className={styles.controls}>
        <SliderControl label={t('leverForce')} value={force} min={0} max={100} step={1} unit="N" onChange={setForce} />
        <SliderControl label={t('leverArm')} value={arm} min={0.1} max={2} step={0.1} unit="m" onChange={setArm} />
        <SliderControl label={t('leverAngle')} value={angle} min={0} max={180} step={5} unit="°" onChange={setAngle} />
        <SliderControl label={t('loadWeight')} value={loadForce} min={0} max={100} step={1} unit="N" onChange={setLoadForce} />
        <SliderControl label={t('loadArm')} value={loadArm} min={0.1} max={2} step={0.1} unit="m" onChange={setLoadArm} />
      </div>
      <div className={styles.readouts}>
        <Readout>
          {t('torqueApplied')} = <strong>{format(result.applied, 2)} N·m</strong>
        </Readout>
        <Readout>
          {t('torqueLoad')} = <strong>{format(result.load, 2)} N·m</strong>
        </Readout>
        <Readout>
          {t('torqueNet')} = <strong>{format(result.net, 2)} N·m</strong>
        </Readout>
      </div>
      <p className={result.state === 'balanced' ? styles.statusOk : styles.statusWarn} role="status">
        {t(statusKey)}
      </p>
    </div>
  );
}
