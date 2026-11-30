'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import styles from '../physics/physics.module.css';
import { asRecord, numberParam } from '../physics/params';
import { applyEmission, elementSymbol, type Emission, type Nucleus } from './chemistry-math';

export interface DecaySeriesBalancerParams {
  A?: number;
  Z?: number;
}

const W = 480;
const H = 160;
const EMISSIONS: { kind: Emission; button: 'emitAlpha' | 'emitBeta' | 'emitGamma'; label: 'emissionAlpha' | 'emissionBeta' | 'emissionGamma' }[] = [
  { kind: 'alpha', button: 'emitAlpha', label: 'emissionAlpha' },
  { kind: 'beta', button: 'emitBeta', label: 'emissionBeta' },
  { kind: 'gamma', button: 'emitGamma', label: 'emissionGamma' },
];

export function DecaySeriesBalancer({ params }: { params: DecaySeriesBalancerParams }) {
  const t = useTranslations('simulators.chemistry');
  const raw = asRecord(params);
  const initial: Nucleus = {
    A: Math.round(numberParam(raw.A, 238, 1, 300)),
    Z: Math.round(numberParam(raw.Z, 92, 1, 118)),
  };
  const [nucleus, setNucleus] = useState<Nucleus>(initial);
  const [history, setHistory] = useState<{ kind: Emission; result: Nucleus }[]>([]);

  function emit(kind: Emission) {
    const next = applyEmission(nucleus, kind);
    // A nucleus cannot lose more protons than it has, or end up with fewer neutrons than zero.
    if (next.Z < 1 || next.A < next.Z) return;
    setNucleus(next);
    setHistory((previous) => [...previous, { kind, result: next }]);
  }

  function reset() {
    setNucleus(initial);
    setHistory([]);
  }

  return (
    <div className={styles.simulator}>
      <svg viewBox={`0 0 ${W} ${H}`} className={styles.svg} role="img" aria-label={t('nucleusLabel')}>
        <rect x={190} y={30} width={100} height={100} rx={10} className={styles.pistonLarge} />
        <text x={202} y={56} className={styles.svgText}>
          {nucleus.A}
        </text>
        <text x={202} y={118} className={styles.svgText}>
          {nucleus.Z}
        </text>
        <text x={240} y={92} textAnchor="middle" fontSize={44} className={styles.svgText} data-testid="nucleus-symbol">
          {elementSymbol(nucleus.Z)}
        </text>
      </svg>
      <p className={styles.readout} data-testid="nucleus-numbers">
        {t('massNumber')}: <strong>A = {nucleus.A}</strong>, {t('atomicNumber')}: <strong>Z = {nucleus.Z}</strong>
      </p>
      <div className={styles.buttons}>
        {EMISSIONS.map((emission) => (
          <button key={emission.kind} type="button" className={styles.button} onClick={() => emit(emission.kind)}>
            {t(emission.button)}
          </button>
        ))}
        <button type="button" className={styles.button} onClick={reset}>
          {t('resetNucleus')}
        </button>
      </div>
      <div>
        <p className={styles.readout}>
          <strong>{t('chainTitle')}</strong>
        </p>
        {history.length === 0 ? (
          <p className={styles.note}>{t('chainEmpty')}</p>
        ) : (
          <ol>
            {history.map((step, index) => (
              <li key={index}>
                {t(EMISSIONS.find((emission) => emission.kind === step.kind)!.label)}: {elementSymbol(step.result.Z)}, A = {step.result.A}, Z = {step.result.Z}
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}
