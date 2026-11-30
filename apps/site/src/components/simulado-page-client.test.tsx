import { describe, expect, it, vi, beforeEach } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import type { RunOptions, RunRequest, RunResult, Runner } from '@birb-learn/code-runner/src/protocol';
import userEvent from '@testing-library/user-event';
import { NextIntlClientProvider } from 'next-intl';
import ptBR from '@/messages/pt-BR.json';
import { SimuladoPageClient } from './simulado-page-client';
import type { SubjectSummary, TopicNode } from '@birb-learn/content-schema';
import type { ExportedQuestion } from '@/lib/export-question';

const getSiteRunner = vi.fn<() => Runner>();
vi.mock('@/lib/site-runner', () => ({ getSiteRunner: () => getSiteRunner() }));

const fixtureSubjects: SubjectSummary[] = [{ id: 1, slug: 'matematica', name: 'Matemática' }];
const fixtureTagTreesBySubject: Record<number, TopicNode[]> = {
  1: [{ id: 1, slug: 'limites', name: 'Limites', subtopics: [] }],
};

const fixtureQuestions: ExportedQuestion[] = [
  {
    id: 1,
    type: 'multiple_choice',
    difficulty: 'easy',
    promptHtml: '<p>Quanto é 1+1?</p>',
    options: [
      { id: 10, textHtml: '<p>1</p>', isCorrect: false },
      { id: 11, textHtml: '<p>2</p>', isCorrect: true },
    ],
    acceptedAnswers: [],
    matchingPairs: [],
    correctAnswer: null,
    resolutionHtml: '<p>É 2.</p>',
    answerFormat: 'text',
    isFallback: false,
    tagIds: [1],
    code: null,
  },
];

// Used only by the CAS-regression test below: a math-mode short_text
// question alongside the ordinary multiple-choice fixture question, so we
// can confirm a pathological math answer to ONE question never prevents
// the OTHER question from being graded.
const mathModeFixtureQuestions: ExportedQuestion[] = [
  fixtureQuestions[0],
  {
    id: 2,
    type: 'short_text',
    difficulty: 'easy',
    promptHtml: '<p>Resolva para x: x + 1 = 2</p>',
    options: [],
    acceptedAnswers: [{ id: 20, text: 'x' }],
    matchingPairs: [],
    correctAnswer: null,
    resolutionHtml: '<p>x = 1</p>',
    answerFormat: 'math',
    isFallback: false,
    tagIds: [1],
    code: null,
  },
];

describe('SimuladoPageClient', () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve(fixtureQuestions) }),
    );
  });

  it('moves from setup to taking to results as the user progresses', async () => {
    const user = userEvent.setup();

    render(
      <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
        <SimuladoPageClient subjects={fixtureSubjects} tagTreesBySubject={fixtureTagTreesBySubject} locale="pt-BR" />
      </NextIntlClientProvider>,
    );

    // Setup screen first.
    expect(screen.getByRole('button', { name: 'Gerar simulado' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Gerar simulado' }));

    // Taking screen: the fixture question's prompt is now visible.
    expect(await screen.findByText('Quanto é 1+1?')).toBeInTheDocument();

    await user.click(screen.getAllByRole('radio')[0]); // first radio (the "1" option)
    await user.click(screen.getByRole('button', { name: 'Finalizar simulado' }));

    // Results screen: the score and resolution are now visible.
    expect(await screen.findByText('Você acertou 0 de 1 questões')).toBeInTheDocument();
    expect(screen.getByText('É 2.')).toBeInTheDocument();
  });

  it('counts each hint level opened during the simulado and shows the totals in the results', async () => {
    const user = userEvent.setup();
    const questionWithHints: ExportedQuestion = {
      ...fixtureQuestions[0],
      hints: [
        { level: 1, html: '<p>texto leve</p>' },
        { level: 2, html: '<p>texto moderado</p>' },
        { level: 3, html: '<p>texto forte</p>' },
      ],
    };
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve([questionWithHints]) }));

    render(
      <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
        <SimuladoPageClient subjects={fixtureSubjects} tagTreesBySubject={fixtureTagTreesBySubject} locale="pt-BR" />
      </NextIntlClientProvider>,
    );

    await user.click(screen.getByRole('checkbox', { name: 'Habilitar dicas' }));
    await user.click(screen.getByRole('button', { name: 'Gerar simulado' }));

    await user.click(await screen.findByRole('button', { name: 'Dica leve' }));
    expect(screen.getByText('texto leve')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Dica forte' }));
    await user.click(screen.getByRole('button', { name: 'Finalizar simulado' }));

    expect(await screen.findByText('Dicas usadas: leve 1, moderada 0, forte 1')).toBeInTheDocument();
  });

  it('warns how many of the selected questions have hints when hints are enabled', async () => {
    const user = userEvent.setup();

    render(
      <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
        <SimuladoPageClient subjects={fixtureSubjects} tagTreesBySubject={fixtureTagTreesBySubject} locale="pt-BR" />
      </NextIntlClientProvider>,
    );

    await user.click(screen.getByRole('checkbox', { name: 'Habilitar dicas' }));
    await user.click(screen.getByRole('button', { name: 'Gerar simulado' }));

    expect(await screen.findByText(/Dicas ativadas: 0 de 1 questões deste simulado têm dicas\./)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Dica leve' })).not.toBeInTheDocument();
  });

  it('stays on the setup screen and shows a message when the selection is empty', async () => {
    const user = userEvent.setup();
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve([]) }));

    render(
      <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
        <SimuladoPageClient subjects={fixtureSubjects} tagTreesBySubject={fixtureTagTreesBySubject} locale="pt-BR" />
      </NextIntlClientProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'Gerar simulado' }));

    // Stays on setup: the "Gerar simulado" button (and thus the setup form) is still there.
    expect(await screen.findByText(/Módulo 1: só há 0 questão\(ões\) disponível\(eis\)/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Gerar simulado' })).toBeInTheDocument();
  });

  it('proceeds to the taking screen with a notice when fewer questions than requested are available', async () => {
    const user = userEvent.setup();

    render(
      <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
        <SimuladoPageClient subjects={fixtureSubjects} tagTreesBySubject={fixtureTagTreesBySubject} locale="pt-BR" />
      </NextIntlClientProvider>,
    );

    await user.clear(screen.getByLabelText('Número de questões'));
    await user.type(screen.getByLabelText('Número de questões'), '5');
    await user.click(screen.getByRole('button', { name: 'Gerar simulado' }));

    expect(await screen.findByText('Quanto é 1+1?')).toBeInTheDocument();
    expect(screen.getByText(/Módulo 1: só há 1 questão\(ões\) disponível\(eis\)/)).toBeInTheDocument();
  });

  it('shows an error message and stays usable when the question bank fails to load', async () => {
    const user = userEvent.setup();
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('network error')));

    render(
      <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
        <SimuladoPageClient subjects={fixtureSubjects} tagTreesBySubject={fixtureTagTreesBySubject} locale="pt-BR" />
      </NextIntlClientProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'Gerar simulado' }));

    expect(
      await screen.findByText('Não foi possível carregar o banco de questões. Tente novamente.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Gerar simulado' })).toBeInTheDocument();
  });

  it('shows an error message when the fetch response is not ok', async () => {
    const user = userEvent.setup();
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }));

    render(
      <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
        <SimuladoPageClient subjects={fixtureSubjects} tagTreesBySubject={fixtureTagTreesBySubject} locale="pt-BR" />
      </NextIntlClientProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'Gerar simulado' }));

    expect(
      await screen.findByText('Não foi possível carregar o banco de questões. Tente novamente.'),
    ).toBeInTheDocument();
  });

  it('completes grading (marking the question incorrect) when a math-mode answer is pathologically long, instead of losing the whole result', async () => {
    const user = userEvent.setup();
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve(mathModeFixtureQuestions) }),
    );

    const { container } = render(
      <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
        <SimuladoPageClient subjects={fixtureSubjects} tagTreesBySubject={fixtureTagTreesBySubject} locale="pt-BR" />
      </NextIntlClientProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'Gerar simulado' }));
    expect(await screen.findByText('Quanto é 1+1?')).toBeInTheDocument();

    // Correctly answer the multiple-choice question (the "2" option).
    await user.click(screen.getAllByRole('radio')[1]);

    // Feed the math-mode question a pathologically long/deeply-nested LaTeX
    // answer — the exact class of input that, before the Critical fix,
    // could throw a RangeError out of isEquivalentExpression and reject
    // gradeSimulado's Promise.all, discarding every question's result, not
    // just this one.
    await waitFor(() => expect(container.querySelector('math-field')).toBeTruthy());
    const field = container.querySelector('math-field') as HTMLElement & { value: string };
    field.value = '\\frac{1}{'.repeat(300) + '1' + '}'.repeat(300);
    field.dispatchEvent(new Event('input', { bubbles: true }));

    await user.click(screen.getByRole('button', { name: 'Finalizar simulado' }));

    // Grading completed for BOTH questions instead of the whole batch being
    // destroyed: the multiple-choice question is marked correct, and the
    // pathological math-mode answer is marked incorrect rather than
    // crashing the batch.
    expect(await screen.findByText('Você acertou 1 de 2 questões')).toBeInTheDocument();
  }, 20000); // Mounting a real <math-field> (mathlive) plus a real compute-engine grading pass is slower than this file's other, purely-synthetic fixtures — give it more headroom than the default 5s.

  it('shows an error and stays usable if grading fails unexpectedly', async () => {
    vi.doMock('@/lib/grade-simulado', () => ({
      gradeSimulado: vi.fn().mockRejectedValue(new Error('simulated grading failure')),
    }));
    vi.resetModules();

    const { SimuladoPageClient: SimuladoPageClientWithFailingGrader } = await import('./simulado-page-client');

    const user = userEvent.setup();
    render(
      <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
        <SimuladoPageClientWithFailingGrader subjects={fixtureSubjects} tagTreesBySubject={fixtureTagTreesBySubject} locale="pt-BR" />
      </NextIntlClientProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'Gerar simulado' }));
    expect(await screen.findByText('Quanto é 1+1?')).toBeInTheDocument();

    await user.click(screen.getAllByRole('radio')[0]);
    await user.click(screen.getByRole('button', { name: 'Finalizar simulado' }));

    expect(
      await screen.findByText('Não foi possível corrigir o simulado. Tente novamente.'),
    ).toBeInTheDocument();
    // Still usable: the finish button is back to normal, not stuck disabled.
    expect(await screen.findByRole('button', { name: 'Finalizar simulado' })).not.toBeDisabled();

    vi.doUnmock('@/lib/grade-simulado');
    vi.resetModules();
  });
});

const fillBlankQuestion: ExportedQuestion = {
  id: 50,
  type: 'code',
  difficulty: 'easy',
  promptHtml: '<p>Complete o fatorial.</p>',
  options: [],
  acceptedAnswers: [],
  matchingPairs: [],
  correctAnswer: null,
  resolutionHtml: '<p>O caso base é 1.</p>',
  answerFormat: 'text',
  isFallback: false,
  tagIds: [1],
  code: {
    kind: 'fill_blank',
    language: 'python',
    payload: {
      starterCode: 'print(___1___)\n',
      solution: 'print(120)\n',
      tests: [{ stdin: '', expectedStdout: '120\n' }],
      blanks: [{ id: 1, accepted: ['120'] }],
      hints: [],
    },
    starterTokens: [[{ text: 'print(' }, { text: '___1___' }, { text: ')' }]],
    solutionTokens: [[{ text: 'print(120)' }]],
  },
};

describe('SimuladoPageClient with code questions', () => {
  beforeEach(() => {
    window.localStorage.clear();
    getSiteRunner.mockReset();
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve([fillBlankQuestion]) }));
  });

  async function answerAndFinish() {
    fireEvent.click(screen.getByRole('button', { name: 'Gerar simulado' }));
    fireEvent.change(await screen.findByLabelText('Lacuna 1'), { target: { value: '120' } });
    fireEvent.click(screen.getByRole('button', { name: 'Finalizar simulado' }));
  }

  function renderPage() {
    return render(
      <NextIntlClientProvider locale="pt-BR" messages={ptBR}>
        <SimuladoPageClient subjects={fixtureSubjects} tagTreesBySubject={fixtureTagTreesBySubject} locale="pt-BR" />
      </NextIntlClientProvider>,
    );
  }

  it('shows the code grading progress, then the results, using the site runner', async () => {
    let finishRun: (result: RunResult) => void = () => {};
    const requests: RunRequest[] = [];
    getSiteRunner.mockReturnValue({
      runCode(request) {
        requests.push(request);
        return new Promise((resolve) => {
          finishRun = resolve;
        });
      },
    });
    renderPage();

    await answerAndFinish();

    expect(await screen.findByText('Corrigindo as questões de código… (0/1)')).toBeInTheDocument();
    await waitFor(() => expect(requests).toHaveLength(1));
    expect(requests[0].source).toBe('print(120)\n');

    finishRun({ status: 'ok', cases: [{ status: 'ok', stdout: '120\n', stderr: '', exitCode: 0, durationMs: 1 }] });

    expect(await screen.findByText('Você acertou 1 de 1 questões')).toBeInTheDocument();
    expect(screen.queryByText(/Corrigindo as questões de código/)).toBeNull();
    const stored = JSON.parse(window.localStorage.getItem('birb-learn-simulado-history') ?? '[]');
    expect(stored).toHaveLength(1);
    expect(stored[0].result.correctCount).toBe(1);
  });

  it('aborts the grading when the page unmounts, and records no attempt', async () => {
    const signals: (AbortSignal | undefined)[] = [];
    getSiteRunner.mockReturnValue({
      runCode(_request: RunRequest, options?: RunOptions) {
        signals.push(options?.signal);
        return new Promise<RunResult>((resolve) => {
          options?.signal?.addEventListener('abort', () => resolve({ status: 'unavailable', reason: 'service_error', cases: [] }));
        });
      },
    });
    const { unmount } = renderPage();

    await answerAndFinish();
    await waitFor(() => expect(signals).toHaveLength(1));

    unmount();

    expect(signals[0]?.aborted).toBe(true);
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(window.localStorage.getItem('birb-learn-simulado-history')).toBeNull();
  });

  it('updates the stored attempt after a successful retry', async () => {
    let available = false;
    getSiteRunner.mockReturnValue({
      async runCode() {
        if (!available) return { status: 'unavailable', reason: 'offline', cases: [] };
        return { status: 'ok', cases: [{ status: 'ok', stdout: '120\n', stderr: '', exitCode: 0, durationMs: 1 }] };
      },
    });
    renderPage();

    await answerAndFinish();

    expect(await screen.findByText('0 de 1 certas, 1 sem correção')).toBeInTheDocument();
    let stored = JSON.parse(window.localStorage.getItem('birb-learn-simulado-history') ?? '[]');
    expect(stored).toHaveLength(1);
    expect(stored[0].result.correctCount).toBe(0);

    available = true;
    fireEvent.click(screen.getByRole('button', { name: 'Corrigir de novo' }));

    expect(await screen.findByText('Você acertou 1 de 1 questões')).toBeInTheDocument();
    stored = JSON.parse(window.localStorage.getItem('birb-learn-simulado-history') ?? '[]');
    expect(stored).toHaveLength(1);
    expect(stored[0].result.correctCount).toBe(1);
  });
});
