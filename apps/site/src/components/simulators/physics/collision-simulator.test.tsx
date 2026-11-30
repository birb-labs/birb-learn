import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import ptBR from '@/messages/pt-BR.json';
import enUS from '@/messages/en-US.json';
import es from '@/messages/es.json';
import { SIMULATORS } from '../registry';

function withIntl(node: React.ReactNode, locale = 'pt-BR', messages: object = ptBR) {
  return render(
    <NextIntlClientProvider locale={locale} messages={messages}>
      {node}
    </NextIntlClientProvider>,
  );
}

describe('collision-1d simulator', () => {
  for (const [locale, messages] of [
    ['pt-BR', ptBR],
    ['en-US', enUS],
    ['es', es],
  ] as const) {
    it(`renders in ${locale} with default params, no NaN and no missing message`, () => {
      const Simulator = SIMULATORS['collision-1d'];
      const { container } = withIntl(<Simulator params={{} as never} />, locale, messages);

      expect(container.innerHTML).not.toContain('NaN');
      expect(container.innerHTML).not.toContain('simulators.physics');
      expect(container.querySelector('svg')).not.toBeNull();
    });
  }

  it('ignores malformed params instead of crashing', () => {
    const Simulator = SIMULATORS['collision-1d'];
    const { container } = withIntl(<Simulator params={{ m1: 'x', e: 5, v2: null } as never} />);

    expect(container.innerHTML).not.toContain('NaN');
  });

  it('shows the speeds after an elastic collision of 2 kg at 3 m/s against 1 kg at rest', () => {
    const Simulator = SIMULATORS['collision-1d'];
    withIntl(<Simulator params={{ m1: 2, v1: 3, m2: 1, v2: 0, e: 1 }} />);

    expect(screen.getByText('1 m/s')).toBeInTheDocument();
    expect(screen.getByText('4 m/s')).toBeInTheDocument();
    expect(screen.getByText(/Colisão elástica/)).toBeInTheDocument();
  });

  it('shows both bodies at 2 m/s and the lost energy after the coefficient drops to zero', () => {
    const Simulator = SIMULATORS['collision-1d'];
    withIntl(<Simulator params={{ m1: 2, v1: 3, m2: 1, v2: 0, e: 1 }} />);

    fireEvent.change(screen.getByRole('slider', { name: /Coeficiente de restituição/ }), { target: { value: '0' } });

    expect(screen.getAllByText('2 m/s')).toHaveLength(2);
    expect(screen.getByText('3 J')).toBeInTheDocument();
    expect(screen.getByText(/perfeitamente inelástica/)).toBeInTheDocument();
  });
});
