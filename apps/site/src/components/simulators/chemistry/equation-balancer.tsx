'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Readout } from '../physics/physics-controls';
import { asRecord } from '../physics/params';
import styles from '../physics/physics.module.css';
import { checkBalance, parseFormula } from './inorganic-math';

export interface EquationBalancerParams {
  equation?: {
    reactants?: { formula?: string }[];
    products?: { formula?: string }[];
  };
}

interface Equation {
  reactants: string[];
  products: string[];
}

const DEFAULT_EQUATION: Equation = { reactants: ['H2', 'O2'], products: ['H2O'] };
const MAX_COEFFICIENT = 12;

function formulasOf(value: unknown): string[] | null {
  if (!Array.isArray(value) || value.length === 0 || value.length > 4) return null;
  const formulas = value.map((entry) => asRecord(entry).formula);
  if (!formulas.every((formula): formula is string => typeof formula === 'string')) return null;
  try {
    formulas.forEach(parseFormula);
  } catch {
    return null;
  }
  return formulas;
}

function readEquation(params: unknown): Equation {
  const raw = asRecord(asRecord(params).equation);
  const reactants = formulasOf(raw.reactants);
  const products = formulasOf(raw.products);
  return reactants && products ? { reactants, products } : DEFAULT_EQUATION;
}

/** Renders the digits of a formula as subscripts, so `H2O` reads H₂O. */
function Formula({ formula }: { formula: string }) {
  return (
    <span>
      {formula.split(/(\d+)/).map((part, index) => (/^\d+$/.test(part) ? <sub key={index}>{part}</sub> : part))}
    </span>
  );
}

const W = 480;
const H = 110;

export function EquationBalancer({ params }: { params: EquationBalancerParams }) {
  const t = useTranslations('simulators.chemistry');
  const [equation] = useState(() => readEquation(params));
  const [coefficients, setCoefficients] = useState<{ reactants: number[]; products: number[] }>(() => ({
    reactants: equation.reactants.map(() => 1),
    products: equation.products.map(() => 1),
  }));

  function change(side: 'reactants' | 'products', index: number, delta: number) {
    setCoefficients((previous) => ({
      ...previous,
      [side]: previous[side].map((value, i) =>
        i === index ? Math.min(MAX_COEFFICIENT, Math.max(1, value + delta)) : value,
      ),
    }));
  }

  const result = checkBalance(
    equation.reactants.map((formula, i) => ({ formula, coefficient: coefficients.reactants[i] })),
    equation.products.map((formula, i) => ({ formula, coefficient: coefficients.products[i] })),
  );
  const total = (side: Record<string, number>) => Object.values(side).reduce((sum, value) => sum + value, 0);
  // The beam tilts towards the side that has more atoms.
  const tilt = Math.max(-18, Math.min(18, (total(result.left) - total(result.right)) * 3));
  const elements = Object.keys({ ...result.left, ...result.right }).sort();

  function SideControls({ side }: { side: 'reactants' | 'products' }) {
    return (
      <>
        {equation[side].map((formula, index) => (
          <span key={`${side}-${index}`} className={styles.buttons}>
            <button
              type="button"
              className={styles.button}
              aria-label={t('decreaseCoefficient', { formula })}
              disabled={coefficients[side][index] <= 1}
              onClick={() => change(side, index, -1)}
            >
              -
            </button>
            <strong aria-label={t('coefficientOf', { formula })}>{coefficients[side][index]}</strong>
            <button
              type="button"
              className={styles.button}
              aria-label={t('increaseCoefficient', { formula })}
              disabled={coefficients[side][index] >= MAX_COEFFICIENT}
              onClick={() => change(side, index, 1)}
            >
              +
            </button>
            <Formula formula={formula} />
            {index < equation[side].length - 1 && <span> + </span>}
          </span>
        ))}
      </>
    );
  }

  return (
    <div className={styles.simulator}>
      <svg viewBox={`0 0 ${W} ${H}`} className={styles.svg} role="img" aria-label={t('balancerLabel')}>
        <g transform={`rotate(${tilt} ${W / 2} 50)`}>
          <line x1={90} x2={W - 90} y1={50} y2={50} className={styles.beam} />
          <rect x={90} y={52} width={90} height={26} className={styles.block} />
          <rect x={W - 180} y={52} width={90} height={26} className={styles.fluidBody} />
        </g>
        <polygon points={`${W / 2},50 ${W / 2 - 16},95 ${W / 2 + 16},95`} className={styles.pivot} />
      </svg>
      <p className={styles.readout}>
        <SideControls side="reactants" /> <span>→</span> <SideControls side="products" />
      </p>
      <table>
        <thead>
          <tr>
            <th>{t('elementColumn')}</th>
            <th>{t('atomsReactants')}</th>
            <th>{t('atomsProducts')}</th>
          </tr>
        </thead>
        <tbody>
          {elements.map((symbol) => (
            <tr key={symbol} data-mismatch={result.mismatched.includes(symbol)}>
              <td>{symbol}</td>
              <td>{result.left[symbol] ?? 0}</td>
              <td>{result.right[symbol] ?? 0}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Readout> </Readout>
      <p className={result.balanced ? styles.statusOk : styles.statusWarn} role="status">
        {result.balanced ? t('equationBalanced') : t('equationNotBalanced', { elements: result.mismatched.join(', ') })}
      </p>
    </div>
  );
}
