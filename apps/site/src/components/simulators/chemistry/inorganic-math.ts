export type AtomCount = Record<string, number>;

/** Counts the atoms of a formula such as `Al2(SO4)3`; throws on an empty or malformed formula. */
export function parseFormula(formula: string): AtomCount {
  let index = 0;

  function parseGroup(closing: boolean): AtomCount {
    const counts: AtomCount = {};
    const add = (symbol: string, amount: number) => {
      counts[symbol] = (counts[symbol] ?? 0) + amount;
    };
    while (index < formula.length) {
      const char = formula[index];
      if (char === ')') {
        if (!closing) throw new Error(`Unbalanced parenthesis in "${formula}"`);
        return counts;
      }
      if (char === '(') {
        index += 1;
        const inner = parseGroup(true);
        if (formula[index] !== ')') throw new Error(`Missing ")" in "${formula}"`);
        index += 1;
        const multiplier = readNumber();
        for (const [symbol, amount] of Object.entries(inner)) add(symbol, amount * multiplier);
        continue;
      }
      const match = /^[A-Z][a-z]?/.exec(formula.slice(index));
      if (!match) throw new Error(`Unexpected "${char}" in "${formula}"`);
      index += match[0].length;
      add(match[0], readNumber());
    }
    if (closing) throw new Error(`Missing ")" in "${formula}"`);
    return counts;
  }

  function readNumber(): number {
    const match = /^\d+/.exec(formula.slice(index));
    if (!match) return 1;
    index += match[0].length;
    return Number(match[0]);
  }

  const counts = parseGroup(false);
  if (Object.keys(counts).length === 0) throw new Error('Empty formula');
  return counts;
}

export interface Species {
  formula: string;
  coefficient: number;
}

export interface BalanceResult {
  left: AtomCount;
  right: AtomCount;
  balanced: boolean;
  /** Elements whose atom count differs between the two sides, in alphabetical order. */
  mismatched: string[];
}

function countSide(species: Species[]): AtomCount {
  const total: AtomCount = {};
  for (const { formula, coefficient } of species) {
    for (const [symbol, amount] of Object.entries(parseFormula(formula))) {
      total[symbol] = (total[symbol] ?? 0) + amount * coefficient;
    }
  }
  return total;
}

export function checkBalance(reactants: Species[], products: Species[]): BalanceResult {
  const left = countSide(reactants);
  const right = countSide(products);
  const elements = [...new Set([...Object.keys(left), ...Object.keys(right)])].sort();
  const mismatched = elements.filter((symbol) => (left[symbol] ?? 0) !== (right[symbol] ?? 0));
  return { left, right, balanced: mismatched.length === 0, mismatched };
}

export function phFromConcentration(hydronium: number): number {
  return -Math.log10(hydronium);
}

export type PhClass = 'acid' | 'neutral' | 'basic';

export function classifyPh(ph: number): PhClass {
  if (Math.abs(ph - 7) < 0.05) return 'neutral';
  return ph < 7 ? 'acid' : 'basic';
}

/** Hydronium concentration in mol/L. */
export function concentrationFromPh(ph: number): number {
  return Math.pow(10, -ph);
}

/** Hydroxide concentration in mol/L at 25 degrees Celsius, where pH + pOH = 14. */
export function hydroxideConcentration(ph: number): number {
  return Math.pow(10, ph - 14);
}

export function scientific(value: number): { mantissa: number; exponent: number } {
  const exponent = Math.floor(Math.log10(value) + 1e-12);
  return { mantissa: value / Math.pow(10, exponent), exponent };
}
