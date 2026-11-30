import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import ptBR from '@/messages/pt-BR.json';
import enUS from '@/messages/en-US.json';
import es from '@/messages/es.json';
import { SIMULATORS } from '../registry';

const RADIO_KEYS = ['radioactive-decay', 'decay-series-balancer'] as const;

function withIntl(node: React.ReactNode, locale = 'pt-BR', messages: object = ptBR) {
  return render(
    <NextIntlClientProvider locale={locale} messages={messages}>
      {node}
    </NextIntlClientProvider>,
  );
}

describe('radioactivity simulators', () => {
  for (const [locale, messages] of [
    ['pt-BR', ptBR],
    ['en-US', enUS],
    ['es', es],
  ] as const) {
    it.each(RADIO_KEYS)(`renders %s in ${locale} with default params, no NaN and no missing message`, (key) => {
      const Simulator = SIMULATORS[key];
      const { container } = withIntl(<Simulator params={{} as never} />, locale, messages);

      expect(container.innerHTML).not.toContain('NaN');
      expect(container.innerHTML).not.toContain('simulators.chemistry');
      expect(container.querySelector('svg')).not.toBeNull();
    });
  }

  it('ignores malformed params instead of crashing', () => {
    for (const key of RADIO_KEYS) {
      const Simulator = SIMULATORS[key];
      const { container, unmount } = withIntl(<Simulator params={{ mass: 'x', halfLife: null, A: 'y', Z: [] } as never} />);
      expect(container.innerHTML).not.toContain('NaN');
      unmount();
    }
  });

  it('radioactive-decay leaves 10 g after three half-lives of a 80 g sample with a 5 day half-life', () => {
    const Decay = SIMULATORS['radioactive-decay'];
    withIntl(<Decay params={{ mass: 80, halfLife: 5, time: 15 }} />);

    expect(screen.getByText('10 g')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('radioactive-decay moves with the time slider', () => {
    const Decay = SIMULATORS['radioactive-decay'];
    withIntl(<Decay params={{ mass: 80, halfLife: 5, time: 0 }} />);

    fireEvent.change(screen.getByRole('slider', { name: /Tempo decorrido/ }), { target: { value: '10' } });

    expect(screen.getByText('20 g')).toBeInTheDocument();
    expect(screen.getByText('60 g')).toBeInTheDocument();
  });

  it('decay-series-balancer follows uranium-238 through an alpha and a beta emission', () => {
    const Balancer = SIMULATORS['decay-series-balancer'];
    withIntl(<Balancer params={{ A: 238, Z: 92 }} />);
    expect(screen.getByTestId('nucleus-symbol')).toHaveTextContent('U');

    fireEvent.click(screen.getByRole('button', { name: /partícula alfa/ }));
    expect(screen.getByTestId('nucleus-symbol')).toHaveTextContent('Th');
    expect(screen.getByTestId('nucleus-numbers')).toHaveTextContent('A = 234');
    expect(screen.getByTestId('nucleus-numbers')).toHaveTextContent('Z = 90');

    fireEvent.click(screen.getByRole('button', { name: /partícula beta/ }));
    expect(screen.getByTestId('nucleus-symbol')).toHaveTextContent('Pa');
    expect(screen.getByTestId('nucleus-numbers')).toHaveTextContent('Z = 91');

    fireEvent.click(screen.getByRole('button', { name: /Voltar ao núcleo inicial/ }));
    expect(screen.getByTestId('nucleus-symbol')).toHaveTextContent('U');
  });
});
