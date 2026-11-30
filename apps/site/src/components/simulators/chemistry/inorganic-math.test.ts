import { describe, expect, it } from 'vitest';
import {
  checkBalance,
  classifyPh,
  concentrationFromPh,
  hydroxideConcentration,
  parseFormula,
  phFromConcentration,
  scientific,
} from './inorganic-math';

describe('parseFormula', () => {
  it('counts the atoms of simple, parenthesised and nested formulas', () => {
    expect(parseFormula('H2O')).toEqual({ H: 2, O: 1 });
    expect(parseFormula('Fe')).toEqual({ Fe: 1 });
    expect(parseFormula('Ca(OH)2')).toEqual({ Ca: 1, O: 2, H: 2 });
    expect(parseFormula('Al2(SO4)3')).toEqual({ Al: 2, S: 3, O: 12 });
    expect(parseFormula('Ca3(PO4)2')).toEqual({ Ca: 3, P: 2, O: 8 });
  });

  it('rejects an empty or malformed formula', () => {
    expect(() => parseFormula('')).toThrow();
    expect(() => parseFormula('h2o')).toThrow();
    expect(() => parseFormula('Ca(OH')).toThrow();
    expect(() => parseFormula('H2O)')).toThrow();
  });
});

describe('checkBalance', () => {
  it('balances 2 H2 + O2 -> 2 H2O', () => {
    const result = checkBalance(
      [
        { formula: 'H2', coefficient: 2 },
        { formula: 'O2', coefficient: 1 },
      ],
      [{ formula: 'H2O', coefficient: 2 }],
    );

    expect(result.balanced).toBe(true);
    expect(result.mismatched).toEqual([]);
    expect(result.left).toEqual({ H: 4, O: 2 });
    expect(result.right).toEqual({ H: 4, O: 2 });
  });

  it('names the element that is out of balance for H2 + O2 -> H2O', () => {
    const result = checkBalance(
      [
        { formula: 'H2', coefficient: 1 },
        { formula: 'O2', coefficient: 1 },
      ],
      [{ formula: 'H2O', coefficient: 1 }],
    );

    expect(result.balanced).toBe(false);
    expect(result.mismatched).toEqual(['O']);
  });

  it('multiplies the atoms of a parenthesised formula by its coefficient', () => {
    const result = checkBalance(
      [
        { formula: 'Ca(OH)2', coefficient: 1 },
        { formula: 'H3PO4', coefficient: 2 },
      ],
      [
        { formula: 'Ca3(PO4)2', coefficient: 1 },
        { formula: 'H2O', coefficient: 6 },
      ],
    );

    expect(result.left.O).toBe(10);
    expect(result.right.O).toBe(14);
    expect(result.balanced).toBe(false);
  });
});

describe('pH', () => {
  it('is the negative base-10 logarithm of the hydronium concentration', () => {
    expect(phFromConcentration(1e-3)).toBeCloseTo(3, 10);
    expect(phFromConcentration(1e-7)).toBeCloseTo(7, 10);
    expect(phFromConcentration(1e-11)).toBeCloseTo(11, 10);
  });

  it('classifies a solution as acidic, neutral or basic', () => {
    expect(classifyPh(3)).toBe('acid');
    expect(classifyPh(7)).toBe('neutral');
    expect(classifyPh(11)).toBe('basic');
  });

  it('gives the hydronium and hydroxide concentrations at 25 degrees', () => {
    expect(concentrationFromPh(3)).toBeCloseTo(1e-3, 12);
    expect(hydroxideConcentration(3)).toBeCloseTo(1e-11, 20);
  });
});

describe('scientific', () => {
  it('splits a number into mantissa and exponent', () => {
    expect(scientific(1e-3)).toEqual({ mantissa: 1, exponent: -3 });
    expect(scientific(3.2e-4).exponent).toBe(-4);
    expect(scientific(3.2e-4).mantissa).toBeCloseTo(3.2, 10);
  });
});
