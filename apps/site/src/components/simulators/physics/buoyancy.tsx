'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Readout, SliderControl, useFormatNumber } from './physics-controls';
import { asRecord, numberParam } from './params';
import { buoyancy } from './fluids-math';
import styles from './physics.module.css';

export interface BuoyancyParams {
  bodyDensity?: number;
  fluidDensity?: number;
  /** In litres. */
  volume?: number;
  g?: number;
}

const W = 480;
const H = 240;
const TANK_TOP = 30;
const TANK_BOTTOM = 215;
const WATER_Y = 80;
const BODY_X = 190;
const BODY_WIDTH = 100;
const BODY_HEIGHT = 70;

export function Buoyancy({ params }: { params: BuoyancyParams }) {
  const t = useTranslations('simulators.physics');
  const format = useFormatNumber();
  const raw = asRecord(params);
  const g = numberParam(raw.g, 10, 1, 30);
  const [bodyDensity, setBodyDensity] = useState(numberParam(raw.bodyDensity, 800, 100, 3000));
  const [fluidDensity, setFluidDensity] = useState(numberParam(raw.fluidDensity, 1000, 500, 1500));
  const [volume, setVolume] = useState(numberParam(raw.volume, 10, 1, 50));

  const result = buoyancy({ bodyDensity, fluidDensity, volume: volume / 1000, g });
  // A floating body has its submerged fraction below the surface line; a sinking one rests on the bottom.
  const bodyTop = result.floats ? WATER_Y - BODY_HEIGHT * (1 - result.submergedFraction) : TANK_BOTTOM - BODY_HEIGHT;

  return (
    <div className={styles.simulator}>
      <svg viewBox={`0 0 ${W} ${H}`} className={styles.svg} role="img" aria-label={t('buoyancyLabel')}>
        <rect x={60} y={WATER_Y} width={W - 120} height={TANK_BOTTOM - WATER_Y} className={styles.liquid} />
        <path d={`M 60 ${TANK_TOP} L 60 ${TANK_BOTTOM} L ${W - 60} ${TANK_BOTTOM} L ${W - 60} ${TANK_TOP}`} className={styles.container} />
        <line x1={60} x2={W - 60} y1={WATER_Y} y2={WATER_Y} className={styles.guide} />
        <rect x={BODY_X} y={bodyTop} width={BODY_WIDTH} height={BODY_HEIGHT} className={styles.fluidBody} />
      </svg>
      <div className={styles.controls}>
        <SliderControl label={t('bodyDensity')} value={bodyDensity} min={100} max={3000} step={50} unit="kg/m³" onChange={setBodyDensity} />
        <SliderControl label={t('fluidDensity')} value={fluidDensity} min={500} max={1500} step={50} unit="kg/m³" onChange={setFluidDensity} />
        <SliderControl label={t('bodyVolume')} value={volume} min={1} max={50} step={1} unit="L" onChange={setVolume} />
      </div>
      <div className={styles.readouts}>
        <Readout>
          {t('bodyWeight')} = <strong>{format(result.weight, 1)} N</strong>
        </Readout>
        <Readout>
          {t('thrust')} = <strong>{format(result.thrust, 1)} N</strong>
        </Readout>
        <Readout>
          {t('apparentWeight')} = <strong>{format(result.apparentWeight, 1)} N</strong>
        </Readout>
        <Readout>
          {t('submergedFraction')} = <strong>{format(result.submergedFraction * 100, 0)} %</strong>
        </Readout>
      </div>
      <p className={result.floats ? styles.statusOk : styles.statusWarn} role="status">
        {result.floats ? t('bodyFloats') : t('bodySinks')}
      </p>
    </div>
  );
}
