import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { HintsEditor } from './HintsEditor';

describe('HintsEditor', () => {
  it('renders one labelled field per hint level with its current text', () => {
    render(<HintsEditor hints={{ 1: 'leve', 2: '', 3: 'forte' }} onChange={() => {}} />);

    expect(screen.getByLabelText('Dica leve')).toHaveValue('leve');
    expect(screen.getByLabelText('Dica moderada')).toHaveValue('');
    expect(screen.getByLabelText('Dica forte')).toHaveValue('forte');
  });

  it('reports the level and the new text when a hint is typed', async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();

    render(<HintsEditor hints={{ 1: '', 2: '', 3: '' }} onChange={onChange} />);
    await user.type(screen.getByLabelText('Dica moderada'), 'x');

    expect(onChange).toHaveBeenLastCalledWith(2, 'x');
  });
});
