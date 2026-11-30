'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Readout, SliderControl, useFormatNumber } from './physics-controls';
import { asRecord, numberParam } from './params';
import { pascalForce, pistonTravel } from './fluids-math';
import { SvgArrow } from './svg-arrow';
import styles from './physics.module.css';

export interface HydraulicPressParams {
  force?: number;
  smallArea?: number;
  largeArea?: number;
}

const W = 480;
const H = 220;
const BASE_Y = 190;
const PISTON_HEIGHT = 14;
const MAX_PISTON_WIDTH = 170;
const MAX_AREA = 5000;

export function HydraulicPress({ params }: { params: HydraulicPressParams }) {
  const t = useTranslations('simulators.physics');
  const format = useFormatNumber();
  const raw = asRecord(params);
  const [force, setForce] = useState(numberParam(raw.force, 50, 1, 200));
  const [smallArea, setSmallArea] = useState(numberParam(raw.smallArea, 100, 10, 500));
  const [largeArea, setLargeArea] = useState(numberParam(raw.largeArea, 5000, 100, MAX_AREA));

  const largeForce = pascalForce(force, smallArea, largeArea);
  // Pressure in pascals: the areas are in cm2.
  const pressure = force / (smallArea * 1e-4);
  const smallWidth = Math.max(16, (smallArea / MAX_AREA) * MAX_PISTON_WIDTH * 4);
  const largeWidth = Math.max(16, (largeArea / MAX_AREA) * MAX_PISTON_WIDTH);
  const smallX = 70;
  const largeX = 330;

  return (
    <div className={styles.simulator}>
      <svg viewBox={`0 0 ${W} ${H}`} className={styles.svg} role="img" aria-label={t('pressLabel')}>
        <rect x={smallX - 30} y={BASE_Y - 40} width={largeX + largeWidth / 2 - smallX + 60} height={40} className={styles.liquid} />
        <rect x={smallX - smallWidth / 2} y={BASE_Y - 40 - PISTON_HEIGHT} width={smallWidth} height={PISTON_HEIGHT} className={styles.pistonSmall} />
        <rect x={largeX - largeWidth / 2} y={BASE_Y - 40 - PISTON_HEIGHT} width={largeWidth} height={PISTON_HEIGHT} className={styles.pistonLarge} />
        <SvgArrow x1={smallX} y1={20} x2={smallX} y2={BASE_Y - 40 - PISTON_HEIGHT - 2} className={styles.arrowForce} />
        <SvgArrow x1={largeX} y1={20} x2={largeX} y2={BASE_Y - 40 - PISTON_HEIGHT - 2} className={styles.arrowFriction} />
        <text x={smallX + 10} y={30} className={styles.svgText}>
          F₁
        </text>
        <text x={largeX + 10} y={30} className={styles.svgText}>
          F₂
        </text>
      </svg>
      <div className={styles.controls}>
        <SliderControl label={t('smallForce')} value={force} min={1} max={200} step={1} unit="N" onChange={setForce} />
        <SliderControl label={t('smallArea')} value={smallArea} min={10} max={500} step={10} unit="cm²" onChange={setSmallArea} />
        <SliderControl label={t('largeArea')} value={largeArea} min={100} max={MAX_AREA} step={100} unit="cm²" onChange={setLargeArea} />
      </div>
      <div className={styles.readouts}>
        <Readout>
          {t('largeForce')} = <strong>{format(largeForce, 1)} N</strong>
        </Readout>
        <Readout>
          {t('fluidPressure')} = <strong>{format(pressure, 0)} Pa</strong>
        </Readout>
        <Readout>
          {t('forceGain')} = <strong>{format(largeArea / smallArea, 1)}×</strong>
        </Readout>
        <Readout>
          {t('largeTravel')} = <strong>{format(pistonTravel(1, smallArea, largeArea), 3)} cm</strong>
        </Readout>
      </div>
    </div>
  );
}
