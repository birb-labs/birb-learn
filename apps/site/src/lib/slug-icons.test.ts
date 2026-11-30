import { describe, expect, it } from 'vitest';
import { iconForSlug } from './slug-icons';

describe('iconForSlug', () => {
  it('gives the chemistry and fluid subjects their own icons', () => {
    expect(iconForSlug('quimica')).toBe('flask');
    expect(iconForSlug('quimica-nuclear')).toBe('atom');
    expect(iconForSlug('quimica-inorganica')).toBe('flask');
    expect(iconForSlug('fluidos')).toBe('layers');
  });

  it('falls back to a stable icon for an unknown slug', () => {
    expect(iconForSlug('assunto-novo')).toBe(iconForSlug('assunto-novo'));
  });
});
