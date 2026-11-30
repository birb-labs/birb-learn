import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LessonPicker, type LessonTreeDiscipline } from './LessonPicker';

const tree: LessonTreeDiscipline[] = [
  {
    slug: 'fisica',
    name: 'Física',
    subjects: [
      {
        slug: 'fluidos',
        name: 'Fluidos',
        topics: [
          {
            slug: 'hidrostatica',
            name: 'Hidrostática',
            sections: [
              {
                slug: 'estatica-dos-fluidos',
                name: 'Estática dos fluidos',
                lessons: [
                  { id: 11, slug: 'lei-de-stevin', title: 'Lei de Stevin' },
                  { id: 12, slug: 'principio-de-pascal', title: 'Princípio de Pascal' },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

describe('LessonPicker', () => {
  it('lists every lesson under its section with the checked ones marked', () => {
    render(<LessonPicker tree={tree} selectedLessonIds={[12]} onChange={() => {}} />);

    expect(screen.getByText('Física / Fluidos / Hidrostática / Estática dos fluidos')).toBeInTheDocument();
    expect(screen.getByRole('checkbox', { name: 'Lei de Stevin' })).not.toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Princípio de Pascal' })).toBeChecked();
  });

  it('adds and removes a lesson id when its checkbox is toggled', async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();

    const { rerender } = render(<LessonPicker tree={tree} selectedLessonIds={[]} onChange={onChange} />);
    await user.click(screen.getByRole('checkbox', { name: 'Lei de Stevin' }));
    expect(onChange).toHaveBeenLastCalledWith([11]);

    rerender(<LessonPicker tree={tree} selectedLessonIds={[11]} onChange={onChange} />);
    await user.click(screen.getByRole('checkbox', { name: 'Lei de Stevin' }));
    expect(onChange).toHaveBeenLastCalledWith([]);
  });
});
