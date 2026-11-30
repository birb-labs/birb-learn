'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Readout, SliderControl, useFormatNumber } from '../physics/physics-controls';
import { asRecord, numberParam } from '../physics/params';
import styles from '../physics/physics.module.css';
import { classifyPh, concentrationFromPh, hydroxideConcentration, scientific } from './inorganic-math';

export interface PhScaleParams {
  ph?: number;
}

const W = 480;
const H = 90;
const PAD_X = 20;

export function PhScale({ params }: { params: PhScaleParams }) {
  const t = useTranslations('simulators.chemistry');
  const format = useFormatNumber();
  const [ph, setPh] = useState(numberParam(asRecord(params).ph, 7, 0, 14));

  const kind = classifyPh(ph);
  const statusKey = { acid: 'solutionAcid', neutral: 'solutionNeutral', basic: 'solutionBasic' }[kind];
  const markerX = PAD_X + (ph / 14) * (W - 2 * PAD_X);

  function Power({ value, testId, label }: { value: number; testId: string; label: string }) {
    const { mantissa, exponent } = scientific(value);
    const exact = Math.abs(mantissa - 1) < 1e-9;
    return (
      <Readout>
        {label} ={' '}
        <strong data-testid={testId}>
          {exact ? '' : `${format(mantissa, 2)} × `}10<sup>{exponent}</sup> {t('unitMolPerLitre')}
        </strong>
      </Readout>
    );
  }

  return (
    <div className={styles.simulator}>
      <svg viewBox={`0 0 ${W} ${H}`} className={styles.svg} role="img" aria-label={t('phLabel')}>
        <defs>
          <linearGradient id="ph-gradient" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#d73a31" />
            <stop offset="0.25" stopColor="#f0a030" />
            <stop offset="0.5" stopColor="#4caf50" />
            <stop offset="0.75" stopColor="#2e8bc0" />
            <stop offset="1" stopColor="#5b3a9a" />
          </linearGradient>
        </defs>
        <rect x={PAD_X} y={25} width={W - 2 * PAD_X} height={28} rx={6} fill="url(#ph-gradient)" />
        {Array.from({ length: 15 }, (_, value) => (
          <text key={value} x={PAD_X + (value / 14) * (W - 2 * PAD_X)} y={72} textAnchor="middle" className={styles.svgText}>
            {value}
          </text>
        ))}
        <polygon points={`${markerX},57 ${markerX - 7},68 ${markerX + 7},68`} className={styles.pivot} />
        <line x1={markerX} x2={markerX} y1={20} y2={57} className={styles.marker} />
      </svg>
      <div className={styles.controls}>
        <SliderControl label={t('phName')} value={ph} min={0} max={14} step={0.5} unit="" onChange={setPh} />
      </div>
      <div className={styles.readouts}>
        <Readout>
          {t('phName')} = <strong>{format(ph, 1)}</strong> {' '}
          {t('pohName')} = <strong>{format(14 - ph, 1)}</strong>
        </Readout>
        <Power value={concentrationFromPh(ph)} testId="hydronium" label={t('hydronium')} />
        <Power value={hydroxideConcentration(ph)} testId="hydroxide" label={t('hydroxide')} />
      </div>
      <p className={kind === 'neutral' ? styles.statusOk : styles.statusWarn} role="status" data-testid="ph-status">
        {t(statusKey)}
      </p>
      <p className={styles.note}>{t('phNote')}</p>
    </div>
  );
}
