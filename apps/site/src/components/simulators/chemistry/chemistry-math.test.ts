import { describe, expect, it } from 'vitest';
import { applyEmission, decayRemaining, elementSymbol, halfLivesElapsed } from './chemistry-math';

describe('radioactive decay', () => {
  it('halves the mass once per half-life', () => {
    expect(decayRemaining(80, 5, 0)).toBe(80);
    expect(decayRemaining(80, 5, 5)).toBeCloseTo(40, 10);
    expect(decayRemaining(80, 5, 15)).toBeCloseTo(10, 10);
  });

  it('counts the half-lives elapsed', () => {
    expect(halfLivesElapsed(15, 5)).toBe(3);
    expect(halfLivesElapsed(7.5, 5)).toBe(1.5);
  });
});

describe('applyEmission', () => {
  it('lowers A by 4 and Z by 2 for an alpha particle (first law of radioactivity)', () => {
    expect(applyEmission({ A: 238, Z: 92 }, 'alpha')).toEqual({ A: 234, Z: 90 });
  });

  it('keeps A and raises Z by 1 for a beta particle (second law of radioactivity)', () => {
    expect(applyEmission({ A: 234, Z: 90 }, 'beta')).toEqual({ A: 234, Z: 91 });
  });

  it('changes neither A nor Z for gamma radiation', () => {
    expect(applyEmission({ A: 234, Z: 91 }, 'gamma')).toEqual({ A: 234, Z: 91 });
  });
});

describe('elementSymbol', () => {
  it('names the elements of the natural decay series', () => {
    expect(elementSymbol(92)).toBe('U');
    expect(elementSymbol(91)).toBe('Pa');
    expect(elementSymbol(90)).toBe('Th');
    expect(elementSymbol(88)).toBe('Ra');
    expect(elementSymbol(86)).toBe('Rn');
    expect(elementSymbol(84)).toBe('Po');
    expect(elementSymbol(82)).toBe('Pb');
  });

  it('returns a question mark outside the known elements', () => {
    expect(elementSymbol(0)).toBe('?');
    expect(elementSymbol(130)).toBe('?');
  });
});
