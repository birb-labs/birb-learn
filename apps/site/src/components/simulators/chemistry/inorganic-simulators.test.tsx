import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import ptBR from '@/messages/pt-BR.json';
import enUS from '@/messages/en-US.json';
import es from '@/messages/es.json';
import { SIMULATORS } from '../registry';

const INORGANIC_KEYS = ['equation-balancer', 'ph-scale'] as const;

function withIntl(node: React.ReactNode, locale = 'pt-BR', messages: object = ptBR) {
  return render(
    <NextIntlClientProvider locale={locale} messages={messages}>
      {node}
    </NextIntlClientProvider>,
  );
}

describe('inorganic chemistry simulators', () => {
  for (const [locale, messages] of [
    ['pt-BR', ptBR],
    ['en-US', enUS],
    ['es', es],
  ] as const) {
    it.each(INORGANIC_KEYS)(`renders %s in ${locale} with default params, no NaN and no missing message`, (key) => {
      const Simulator = SIMULATORS[key];
      const { container } = withIntl(<Simulator params={{} as never} />, locale, messages);

      expect(container.innerHTML).not.toContain('NaN');
      expect(container.innerHTML).not.toContain('simulators.chemistry');
      expect(container.querySelector('svg')).not.toBeNull();
    });
  }

  it('ignores malformed params instead of crashing', () => {
    for (const key of INORGANIC_KEYS) {
      const Simulator = SIMULATORS[key];
      const { container, unmount } = withIntl(
        <Simulator params={{ equation: { reactants: 'x', products: [{ formula: 'h2o' }] }, ph: 'acid' } as never} />,
      );
      expect(container.innerHTML).not.toContain('NaN');
      unmount();
    }
  });

  it('equation-balancer starts unbalanced, names the element in disagreement and balances with 2, 1, 2', () => {
    const Balancer = SIMULATORS['equation-balancer'];
    withIntl(<Balancer params={{ equation: { reactants: [{ formula: 'H2' }, { formula: 'O2' }], products: [{ formula: 'H2O' }] } }} />);

    expect(screen.getByRole('status')).toHaveTextContent('Elementos em desacordo: O');

    fireEvent.click(screen.getByRole('button', { name: 'Aumentar o coeficiente de H2' }));
    fireEvent.click(screen.getByRole('button', { name: 'Aumentar o coeficiente de H2O' }));

    expect(screen.getByRole('status')).toHaveTextContent('Equação balanceada');
  });

  it('equation-balancer will not take a coefficient below 1', () => {
    const Balancer = SIMULATORS['equation-balancer'];
    withIntl(<Balancer params={{}} />);

    expect(screen.getByRole('button', { name: 'Diminuir o coeficiente de H2' })).toBeDisabled();
  });

  it('ph-scale classifies the solution and shows the concentration as a power of ten', () => {
    const Scale = SIMULATORS['ph-scale'];
    withIntl(<Scale params={{ ph: 3 }} />);

    expect(screen.getByTestId('ph-status')).toHaveTextContent('Solução ácida');
    expect(screen.getByTestId('hydronium')).toHaveTextContent(/10-3/);

    fireEvent.change(screen.getByRole('slider', { name: /^pH/ }), { target: { value: '7' } });
    expect(screen.getByTestId('ph-status')).toHaveTextContent('Solução neutra');

    fireEvent.change(screen.getByRole('slider', { name: /^pH/ }), { target: { value: '11' } });
    expect(screen.getByTestId('ph-status')).toHaveTextContent('Solução básica');
    expect(screen.getByTestId('hydroxide')).toHaveTextContent(/10-3/);
  });
});
