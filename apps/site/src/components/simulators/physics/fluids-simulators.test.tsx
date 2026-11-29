import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import ptBR from '@/messages/pt-BR.json';
import enUS from '@/messages/en-US.json';
import es from '@/messages/es.json';
import { SIMULATORS } from '../registry';

const FLUID_KEYS = ['hydraulic-press', 'buoyancy', 'hydrostatic-pressure'] as const;

function withIntl(node: React.ReactNode, locale = 'pt-BR', messages: object = ptBR) {
  return render(
    <NextIntlClientProvider locale={locale} messages={messages}>
      {node}
    </NextIntlClientProvider>,
  );
}

describe('fluid simulators', () => {
  for (const [locale, messages] of [
    ['pt-BR', ptBR],
    ['en-US', enUS],
    ['es', es],
  ] as const) {
    it.each(FLUID_KEYS)(`renders %s in ${locale} with default params, no NaN and no missing message`, (key) => {
      const Simulator = SIMULATORS[key];
      const { container } = withIntl(<Simulator params={{} as never} />, locale, messages);

      expect(container.innerHTML).not.toContain('NaN');
      expect(container.innerHTML).not.toContain('simulators.physics');
      expect(container.querySelector('svg')).not.toBeNull();
    });
  }

  it('ignores malformed params instead of crashing', () => {
    for (const key of FLUID_KEYS) {
      const Simulator = SIMULATORS[key];
      const { container, unmount } = withIntl(<Simulator params={{ force: 'x', bodyDensity: null, depth: [] } as never} />);
      expect(container.innerHTML).not.toContain('NaN');
      unmount();
    }
  });

  it('hydraulic-press multiplies the force by the ratio of the areas', () => {
    const Press = SIMULATORS['hydraulic-press'];
    withIntl(<Press params={{ force: 50, smallArea: 100, largeArea: 5000 }} />);

    expect(screen.getByText('2.500 N')).toBeInTheDocument();
  });

  it('buoyancy floats a body of 800 kg/m3 in water with 80 % submerged', () => {
    const Body = SIMULATORS['buoyancy'];
    withIntl(<Body params={{ bodyDensity: 800, fluidDensity: 1000, volume: 10 }} />);

    expect(screen.getByText('80 %')).toBeInTheDocument();
    expect(screen.getByText(/O corpo flutua/)).toBeInTheDocument();
  });

  it('buoyancy sinks a denser body after the density slider moves', () => {
    const Body = SIMULATORS['buoyancy'];
    withIntl(<Body params={{ bodyDensity: 800, fluidDensity: 1000, volume: 10 }} />);

    fireEvent.change(screen.getByRole('slider', { name: /Densidade do corpo/ }), { target: { value: '2700' } });

    expect(screen.getByText(/O corpo afunda/)).toBeInTheDocument();
  });

  it('hydrostatic-pressure gives 200000 Pa at 10 m of water under 100000 Pa', () => {
    const Pressure = SIMULATORS['hydrostatic-pressure'];
    withIntl(<Pressure params={{ depth: 10, density: 1000, surface: 100000 }} />);

    expect(screen.getByText('200.000 Pa')).toBeInTheDocument();
  });
});
