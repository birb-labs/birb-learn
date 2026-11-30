import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NextIntlClientProvider } from 'next-intl';
import ptBR from '@/messages/pt-BR.json';
import { QuestionHints } from './question-hints';

const hints = [
  { level: 1 as const, html: '<p>texto leve</p>' },
  { level: 2 as const, html: '<p>texto moderado</p>' },
  { level: 3 as const, html: '<p>texto forte</p>' },
];

function renderHints(props: Partial<React.ComponentProps<typeof QuestionHints>> = {}) {
  return render(
    <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
      <QuestionHints hints={hints} used={[]} onReveal={() => {}} {...props} />
    </NextIntlClientProvider>,
  );
}

describe('QuestionHints', () => {
  it('renders nothing for a question without hints and for one stored before hints existed', () => {
    const none = renderHints({ hints: [] });
    expect(none.container).toBeEmptyDOMElement();
    none.unmount();

    const legacy = renderHints({ hints: undefined });
    expect(legacy.container).toBeEmptyDOMElement();
  });

  it('offers three buttons and keeps every hint text hidden until it is asked for', () => {
    renderHints();

    expect(screen.getByRole('button', { name: 'Dica leve' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Dica moderada' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Dica forte' })).toBeInTheDocument();
    expect(screen.queryByText('texto leve')).not.toBeInTheDocument();
  });

  it('reports the level and shows the text of a revealed hint without counting a second click', async () => {
    const onReveal = vi.fn();
    const user = userEvent.setup();
    const { rerender } = renderHints({ onReveal });

    await user.click(screen.getByRole('button', { name: 'Dica leve' }));
    expect(onReveal).toHaveBeenCalledExactlyOnceWith(1);

    rerender(
      <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
        <QuestionHints hints={hints} used={[1]} onReveal={onReveal} />
      </NextIntlClientProvider>,
    );
    expect(screen.getByText('texto leve')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Dica leve' }));
    expect(onReveal).toHaveBeenCalledTimes(1);
  });

  it('lets a strong hint be opened before the lighter ones', async () => {
    const onReveal = vi.fn();
    const user = userEvent.setup();
    renderHints({ onReveal });

    await user.click(screen.getByRole('button', { name: 'Dica forte' }));

    expect(onReveal).toHaveBeenCalledExactlyOnceWith(3);
  });
});
