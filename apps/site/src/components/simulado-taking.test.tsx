import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { serializeCodeAnswer } from '@birb-learn/code-ui';
import userEvent from '@testing-library/user-event';
import { NextIntlClientProvider } from 'next-intl';
import ptBR from '@/messages/pt-BR.json';
import { SimuladoTaking } from './simulado-taking';
import type { ExportedQuestion } from '@/lib/simulado-selection';

const fixtureQuestions: ExportedQuestion[] = [
  {
    id: 1,
    type: 'multiple_choice',
    difficulty: 'easy',
    promptHtml: '<p>Quanto é 1+1?</p>',
    options: [
      { id: 1, textHtml: '<p>1</p>', isCorrect: false },
      { id: 2, textHtml: '<p>2</p>', isCorrect: true },
    ],
    acceptedAnswers: [],
    matchingPairs: [],
    correctAnswer: null,
    resolutionHtml: '<p>É 2.</p>',
    answerFormat: 'text',
    isFallback: false,
    tagIds: [],
    code: null,
  },
  {
    id: 2,
    type: 'numeric',
    difficulty: 'medium',
    promptHtml: '<p>Calcule o limite.</p>',
    options: [],
    acceptedAnswers: [],
    matchingPairs: [],
    correctAnswer: '1',
    resolutionHtml: '<p>Vale 1.</p>',
    answerFormat: 'text',
    isFallback: false,
    tagIds: [],
    code: null,
  },
  {
    id: 3,
    type: 'multiple_response',
    difficulty: 'hard',
    promptHtml: '<p>Quais são verdadeiras?</p>',
    options: [
      { id: 30, textHtml: '<p>A</p>', isCorrect: true },
      { id: 31, textHtml: '<p>B</p>', isCorrect: false },
      { id: 32, textHtml: '<p>C</p>', isCorrect: true },
    ],
    acceptedAnswers: [],
    matchingPairs: [],
    correctAnswer: null,
    resolutionHtml: '<p>A e C.</p>',
    answerFormat: 'text',
    isFallback: false,
    tagIds: [],
    code: null,
  },
  {
    id: 4,
    type: 'true_false',
    difficulty: 'easy',
    promptHtml: '<p>O céu é azul?</p>',
    options: [],
    acceptedAnswers: [],
    matchingPairs: [],
    correctAnswer: 'true',
    resolutionHtml: '<p>Sim.</p>',
    answerFormat: 'text',
    isFallback: false,
    tagIds: [],
    code: null,
  },
  {
    id: 5,
    type: 'short_text',
    difficulty: 'medium',
    promptHtml: '<p>Como se chama o teorema que garante uma raiz entre dois pontos de sinais opostos?</p>',
    options: [],
    acceptedAnswers: [
      { id: 1, text: 'Teorema do Valor Intermediário' },
      { id: 2, text: 'TVI' },
    ],
    matchingPairs: [],
    correctAnswer: null,
    resolutionHtml: '<p>Teorema do Valor Intermediário.</p>',
    answerFormat: 'text',
    isFallback: false,
    tagIds: [],
    code: null,
  },
  {
    id: 6,
    type: 'ordering',
    difficulty: 'medium',
    promptHtml: '<p>Ordene os passos para calcular o limite.</p>',
    options: [
      { id: 60, textHtml: '<p>Fatorar</p>', isCorrect: false },
      { id: 61, textHtml: '<p>Cancelar</p>', isCorrect: false },
      { id: 62, textHtml: '<p>Substituir</p>', isCorrect: false },
    ],
    acceptedAnswers: [],
    matchingPairs: [],
    correctAnswer: null,
    resolutionHtml: '<p>Ver resolução.</p>',
    answerFormat: 'text',
    isFallback: false,
    tagIds: [],
    code: null,
  },
  {
    id: 7,
    type: 'matching',
    difficulty: 'hard',
    promptHtml: '<p>Associe cada tipo de descontinuidade à sua descrição.</p>',
    options: [],
    acceptedAnswers: [],
    matchingPairs: [
      { id: 70, leftHtml: '<p>Removível</p>', rightHtml: '<p>Descrição A</p>' },
      { id: 71, leftHtml: '<p>Salto</p>', rightHtml: '<p>Descrição B</p>' },
    ],
    correctAnswer: null,
    resolutionHtml: '<p>Ver resolução.</p>',
    answerFormat: 'text',
    isFallback: false,
    tagIds: [],
    code: null,
  },
];

describe('SimuladoTaking', () => {
  it('renders every question at once, both types', () => {
    render(
      <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
        <SimuladoTaking questions={fixtureQuestions} answers={{}} onAnswerChange={() => {}} onFinish={() => {}} />
      </NextIntlClientProvider>,
    );

    expect(screen.getByText('Quanto é 1+1?')).toBeInTheDocument();
    expect(screen.getByText('Calcule o limite.')).toBeInTheDocument();
    expect(screen.getByText('Quais são verdadeiras?')).toBeInTheDocument();
    expect(screen.getAllByRole('radio')).toHaveLength(4);
    expect(screen.getAllByRole('checkbox')).toHaveLength(3);
    expect(screen.getAllByRole('textbox')).toHaveLength(2);
  });

  it('renders a true_false question with Verdadeiro/Falso radios', () => {
    render(
      <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
        <SimuladoTaking questions={fixtureQuestions} answers={{}} onAnswerChange={() => {}} onFinish={() => {}} />
      </NextIntlClientProvider>,
    );

    expect(screen.getByText('O céu é azul?')).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Verdadeiro' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Falso' })).toBeInTheDocument();
  });

  it('renders a short_text question with a text input', () => {
    render(
      <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
        <SimuladoTaking questions={fixtureQuestions} answers={{}} onAnswerChange={() => {}} onFinish={() => {}} />
      </NextIntlClientProvider>,
    );

    expect(
      screen.getByText('Como se chama o teorema que garante uma raiz entre dois pontos de sinais opostos?'),
    ).toBeInTheDocument();
    // 2 textboxes now: the pre-existing numeric-answer textbox (id 2) plus this short_text one.
    expect(screen.getAllByRole('textbox')).toHaveLength(2);
  });

  it('calls onAnswerChange with the question id and selected option when a radio is picked', async () => {
    const user = userEvent.setup();
    const onAnswerChange = vi.fn();

    render(
      <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
        <SimuladoTaking
          questions={fixtureQuestions}
          answers={{}}
          onAnswerChange={onAnswerChange}
          onFinish={() => {}}
        />
      </NextIntlClientProvider>,
    );

    await user.click(screen.getAllByRole('radio')[1]);

    // Not `toHaveBeenCalledExactlyOnceWith`: the page's ordering question
    // (id 6) also calls `onAnswerChange` once on mount to record its
    // initial shuffled order (see OrderingInput's mount effect), so the
    // shared callback receives more than this one call.
    expect(onAnswerChange).toHaveBeenCalledWith(1, '2');
  });

  it('calls onAnswerChange with the toggled comma-joined option ids when a checkbox is picked', async () => {
    const user = userEvent.setup();
    const onAnswerChange = vi.fn();

    render(
      <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
        <SimuladoTaking
          questions={fixtureQuestions}
          answers={{ 3: '30' }}
          onAnswerChange={onAnswerChange}
          onFinish={() => {}}
        />
      </NextIntlClientProvider>,
    );

    await user.click(screen.getAllByRole('checkbox')[2]);

    // Not `toHaveBeenCalledExactlyOnceWith`: the page's ordering question
    // (id 6) also calls `onAnswerChange` once on mount to record its
    // initial shuffled order (see OrderingInput's mount effect), so the
    // shared callback receives more than this one call.
    expect(onAnswerChange).toHaveBeenCalledWith(3, '30,32');
  });

  it('shows a "select all that apply" hint only for multiple-response questions', () => {
    render(
      <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
        <SimuladoTaking questions={fixtureQuestions} answers={{}} onAnswerChange={() => {}} onFinish={() => {}} />
      </NextIntlClientProvider>,
    );

    expect(screen.getByText('Selecione todas as alternativas corretas')).toBeInTheDocument();
  });

  it('renders an ordering question with all of its items, in some order', () => {
    render(
      <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
        <SimuladoTaking questions={fixtureQuestions} answers={{}} onAnswerChange={() => {}} onFinish={() => {}} />
      </NextIntlClientProvider>,
    );

    expect(screen.getByText('Ordene os passos para calcular o limite.')).toBeInTheDocument();
    expect(screen.getByText('Fatorar')).toBeInTheDocument();
    expect(screen.getByText('Cancelar')).toBeInTheDocument();
    expect(screen.getByText('Substituir')).toBeInTheDocument();
  });

  it('renders a matching question with all left and right items', () => {
    render(
      <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
        <SimuladoTaking questions={fixtureQuestions} answers={{}} onAnswerChange={() => {}} onFinish={() => {}} />
      </NextIntlClientProvider>,
    );

    expect(screen.getByText('Associe cada tipo de descontinuidade à sua descrição.')).toBeInTheDocument();
    expect(screen.getByText('Removível')).toBeInTheDocument();
    expect(screen.getByText('Salto')).toBeInTheDocument();
    expect(screen.getByText('Descrição A')).toBeInTheDocument();
    expect(screen.getByText('Descrição B')).toBeInTheDocument();
  });

  it('calls onFinish when the finish button is clicked', async () => {
    const user = userEvent.setup();
    const onFinish = vi.fn();

    render(
      <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
        <SimuladoTaking questions={fixtureQuestions} answers={{}} onAnswerChange={() => {}} onFinish={onFinish} />
      </NextIntlClientProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'Finalizar simulado' }));

    expect(onFinish).toHaveBeenCalledOnce();
  });

  it('disables the finish button and shows a loading label while onFinish is pending', async () => {
    const user = userEvent.setup();
    let resolveFinish: () => void;
    const onFinish = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveFinish = resolve;
        }),
    );

    render(
      <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
        <SimuladoTaking questions={fixtureQuestions} answers={{}} onAnswerChange={() => {}} onFinish={onFinish} />
      </NextIntlClientProvider>,
    );

    const finishButton = screen.getByRole('button', { name: 'Finalizar simulado' });
    await user.click(finishButton);

    expect(await screen.findByRole('button', { name: 'Corrigindo...' })).toBeDisabled();

    resolveFinish!();

    expect(await screen.findByRole('button', { name: 'Finalizar simulado' })).not.toBeDisabled();
  });
});

const codeBase = fixtureQuestions[0];

const writeQuestion: ExportedQuestion = {
  ...codeBase,
  id: 20,
  type: 'code',
  options: [],
  promptHtml: '<p>Leia n e imprima o dobro.</p>',
  resolutionHtml: '<p>Resolução secreta.</p>',
  code: {
    kind: 'write',
    language: 'python',
    payload: {
      starterCode: 'n = int(input())\n',
      solution: 'n = int(input())\nprint(n * 2)\n',
      tests: [{ stdin: '4\n', expectedStdout: '8\n' }],
      blanks: [],
      hints: ['Dica secreta.'],
    },
    starterTokens: [[{ text: 'n = int(input())' }]],
    solutionTokens: [[{ text: 'n = int(input())' }], [{ text: 'print(n * 2) # solução secreta' }]],
  },
};

const predictQuestion: ExportedQuestion = {
  ...codeBase,
  id: 21,
  type: 'code',
  options: [],
  promptHtml: '<p>O que o programa imprime?</p>',
  resolutionHtml: '<p>Outra resolução.</p>',
  code: {
    kind: 'predict_output',
    language: 'javascript',
    payload: { starterCode: 'console.log(2 + 3);\n', expectedOutput: '5', tests: [], blanks: [], hints: [] },
    starterTokens: [[{ text: 'console.log(2 + 3);' }]],
    solutionTokens: [],
  },
};

function renderTaking(answers: Record<number, string>, onAnswerChange: (id: number, value: string) => void = () => {}) {
  return render(
    <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
      <SimuladoTaking questions={[writeQuestion, predictQuestion]} answers={answers} onAnswerChange={onAnswerChange} onFinish={() => {}} />
    </NextIntlClientProvider>,
  );
}

describe('SimuladoTaking with code questions', () => {
  it('renders code questions in exam mode: prompt and editor, no check, hints, solution or resolution', async () => {
    renderTaking({});

    expect(await screen.findByLabelText('Seu código')).toBeInTheDocument();
    expect(await screen.findByLabelText('A saída que você prevê')).toBeInTheDocument();
    expect(screen.getByText('Leia n e imprima o dobro.')).toBeInTheDocument();
    expect(screen.getByText('O que o programa imprime?')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Verificar' })).toBeNull();
    expect(screen.queryByRole('button', { name: /Mostrar dica/ })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Mostrar solução' })).toBeNull();
    expect(document.body.textContent).not.toContain('secreta');
    expect(document.body.textContent).not.toContain('resolução');
  });

  it('stores the serialized code answer under the question id', async () => {
    const onAnswerChange = vi.fn();
    renderTaking({}, onAnswerChange);

    fireEvent.change(await screen.findByLabelText('A saída que você prevê'), { target: { value: '5' } });

    expect(onAnswerChange).toHaveBeenCalledWith(21, serializeCodeAnswer({ kind: 'predict_output', output: '5' }));
  });

  it('shows a stored code answer', async () => {
    renderTaking({ 21: serializeCodeAnswer({ kind: 'predict_output', output: '42' }) });

    expect(await screen.findByLabelText('A saída que você prevê')).toHaveValue('42');
  });

  it('does not count an untouched write answer, or one equal to the starter code, as answered', async () => {
    const { rerender } = renderTaking({});
    expect(screen.getAllByText('0 de 2 respondidas').length).toBeGreaterThan(0);

    rerender(
      <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
        <SimuladoTaking
          questions={[writeQuestion, predictQuestion]}
          answers={{
            20: serializeCodeAnswer({ kind: 'write', code: 'n = int(input())\n' }),
            21: serializeCodeAnswer({ kind: 'predict_output', output: '5' }),
          }}
          onAnswerChange={() => {}}
          onFinish={() => {}}
        />
      </NextIntlClientProvider>,
    );
    expect(screen.getAllByText('1 de 2 respondidas').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Respondida')).toHaveLength(1);

    rerender(
      <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
        <SimuladoTaking
          questions={[writeQuestion, predictQuestion]}
          answers={{
            20: serializeCodeAnswer({ kind: 'write', code: 'n = int(input())\nprint(n * 2)\n' }),
            21: serializeCodeAnswer({ kind: 'predict_output', output: '5' }),
          }}
          onAnswerChange={() => {}}
          onFinish={() => {}}
        />
      </NextIntlClientProvider>,
    );
    expect(screen.getAllByText('2 de 2 respondidas').length).toBeGreaterThan(0);
    // Let the lazily loaded views settle before the test ends.
    expect(await screen.findByLabelText('Seu código')).toBeInTheDocument();
  });
});

describe('SimuladoTaking hints', () => {
  const withHints: ExportedQuestion[] = [
    {
      ...fixtureQuestions[0],
      hints: [
        { level: 1, html: '<p>texto leve</p>' },
        { level: 2, html: '<p>texto moderado</p>' },
        { level: 3, html: '<p>texto forte</p>' },
      ],
    },
    fixtureQuestions[1],
  ];

  function renderTaking(props: Partial<React.ComponentProps<typeof SimuladoTaking>>) {
    return render(
      <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
        <SimuladoTaking
          questions={withHints}
          answers={{}}
          onAnswerChange={() => {}}
          onFinish={() => {}}
          {...props}
        />
      </NextIntlClientProvider>,
    );
  }

  it('shows no hint buttons when hints are not enabled', () => {
    renderTaking({});

    expect(screen.queryByRole('button', { name: 'Dica leve' })).not.toBeInTheDocument();
  });

  it('shows the three buttons only on questions that have hints and reports a reveal with the question id', async () => {
    const user = userEvent.setup();
    const onRevealHint = vi.fn();
    renderTaking({ hintsEnabled: true, hintsUsed: {}, onRevealHint });

    expect(screen.getAllByRole('button', { name: 'Dica leve' })).toHaveLength(1);
    await user.click(screen.getByRole('button', { name: 'Dica moderada' }));

    expect(onRevealHint).toHaveBeenCalledExactlyOnceWith(1, 2);
  });

  it('shows the text of the hints already used', () => {
    renderTaking({ hintsEnabled: true, hintsUsed: { '1': [1] }, onRevealHint: () => {} });

    expect(screen.getByText('texto leve')).toBeInTheDocument();
    expect(screen.queryByText('texto moderado')).not.toBeInTheDocument();
  });
});
