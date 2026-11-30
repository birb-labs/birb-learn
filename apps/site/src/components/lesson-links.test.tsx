import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import ptBR from '@/messages/pt-BR.json';
import { LessonLinks } from './lesson-links';

function renderLinks(lessons: React.ComponentProps<typeof LessonLinks>['lessons']) {
  return render(
    <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
      <LessonLinks lessons={lessons} />
    </NextIntlClientProvider>,
  );
}

describe('LessonLinks', () => {
  it('links each lesson through the full hierarchical URL under a "Revise a teoria" heading', () => {
    renderLinks([
      { slug: 'lei-de-stevin', title: 'Lei de Stevin', disciplineSlug: 'fisica', subjectSlug: 'fluidos' },
      { slug: 'principio-de-pascal', title: 'Princípio de Pascal', disciplineSlug: 'fisica', subjectSlug: 'fluidos' },
    ]);

    expect(screen.getByText('Revise a teoria')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Lei de Stevin' })).toHaveAttribute(
      'href',
      '/pt-BR/content/fisica/fluidos/lei-de-stevin',
    );
    expect(screen.getByRole('link', { name: 'Princípio de Pascal' })).toHaveAttribute(
      'href',
      '/pt-BR/content/fisica/fluidos/principio-de-pascal',
    );
  });

  it('renders nothing for an empty list and for attempts stored before lesson links existed', () => {
    const empty = renderLinks([]);
    expect(empty.container).toBeEmptyDOMElement();
    empty.unmount();

    const legacy = renderLinks(undefined);
    expect(legacy.container).toBeEmptyDOMElement();
  });
});
