import { describe, expect, it } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import ptBR from '@/messages/pt-BR.json';
import enUS from '@/messages/en-US.json';
import es from '@/messages/es.json';
import { SIMULATORS } from '../registry';

const STATICS_KEYS = ['torque-lever', 'equilibrium-point'] as const;

function withIntl(node: React.ReactNode, locale = 'pt-BR', messages: object = ptBR) {
  return render(
    <NextIntlClientProvider locale={locale} messages={messages}>
      {node}
    </NextIntlClientProvider>,
  );
}

describe('statics simulators', () => {
  for (const [locale, messages] of [
    ['pt-BR', ptBR],
    ['en-US', enUS],
    ['es', es],
  ] as const) {
    it.each(STATICS_KEYS)(`renders %s in ${locale} with default params, no NaN and no missing message`, (key) => {
      const Simulator = SIMULATORS[key];
      const { container } = withIntl(<Simulator params={{} as never} />, locale, messages);

      expect(container.innerHTML).not.toContain('NaN');
      expect(container.innerHTML).not.toContain('simulators.physics');
      expect(container.querySelector('svg')).not.toBeNull();
    });
  }

  it('ignores malformed params instead of crashing', () => {
    for (const key of STATICS_KEYS) {
      const Simulator = SIMULATORS[key];
      const { container, unmount } = withIntl(<Simulator params={{ force: 'x', forces: 'nope', angle: null } as never} />);
      expect(container.innerHTML).not.toContain('NaN');
      unmount();
    }
  });

  it('torque-lever shows the torques and the balance for the configured values', () => {
    const Lever = SIMULATORS['torque-lever'];
    withIntl(<Lever params={{ force: 20, arm: 0.5, angle: 90, loadForce: 10, loadArm: 1 }} />);

    expect(screen.getAllByText('10 N·m')).toHaveLength(2);
    expect(screen.getByText(/equilíbrio de rotação/)).toBeInTheDocument();
  });

  it('torque-lever reacts to the angle slider by turning the bar', () => {
    const Lever = SIMULATORS['torque-lever'];
    withIntl(<Lever params={{ force: 20, arm: 0.5, angle: 90, loadForce: 10, loadArm: 1 }} />);

    fireEvent.change(screen.getByRole('slider', { name: /Ângulo com a barra/ }), { target: { value: '30' } });

    expect(screen.getByText('5 N·m')).toBeInTheDocument();
    expect(screen.getByText(/sentido horário/)).toBeInTheDocument();
  });

  it('equilibrium-point is balanced by default and unbalanced after a force changes', () => {
    const Point = SIMULATORS['equilibrium-point'];
    withIntl(<Point params={{}} />);
    expect(screen.getByText(/está em equilíbrio/)).toBeInTheDocument();

    fireEvent.change(screen.getByRole('slider', { name: /Intensidade da força 1/ }), { target: { value: '30' } });

    expect(screen.getByText(/não está em equilíbrio/)).toBeInTheDocument();
  });
});
