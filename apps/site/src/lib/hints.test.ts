import { describe, expect, it } from 'vitest';
import { countHintsByLevel, hintsUsedFor, revealHint, type HintsUsed } from './hints';

describe('revealHint', () => {
  it('records the level for the question without mutating the input', () => {
    const before: HintsUsed = {};

    expect(revealHint(before, 7, 1)).toEqual({ '7': [1] });
    expect(before).toEqual({});
  });

  it('does not record the same level twice', () => {
    const once = revealHint({}, 7, 1);

    expect(revealHint(once, 7, 1)).toEqual({ '7': [1] });
  });

  it('allows any order of levels and keeps them independent', () => {
    const third = revealHint({}, 7, 3);

    expect(revealHint(third, 7, 1)).toEqual({ '7': [3, 1] });
  });
});

describe('countHintsByLevel', () => {
  it('counts each level separately across questions', () => {
    expect(countHintsByLevel({ '7': [1, 2], '8': [2] })).toEqual({ 1: 1, 2: 2, 3: 0 });
  });

  it('counts nothing for an attempt stored before hints existed', () => {
    expect(countHintsByLevel(undefined)).toEqual({ 1: 0, 2: 0, 3: 0 });
  });
});

describe('hintsUsedFor', () => {
  it('returns the levels of one question in ascending order and an empty list when none were used', () => {
    expect(hintsUsedFor({ '7': [3, 1] }, 7)).toEqual([1, 3]);
    expect(hintsUsedFor({ '7': [3, 1] }, 8)).toEqual([]);
    expect(hintsUsedFor(undefined, 7)).toEqual([]);
  });
});
