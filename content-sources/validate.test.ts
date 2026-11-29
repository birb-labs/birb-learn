import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { validateContentSources } from './validate';

const NAMES = { 'pt-BR': 'Nome', 'en-US': 'Name', es: 'Nome' };
let dir: string;

function write(file: string, content: string) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

function question(id: string, header: string, hints: number) {
  const hintBlock = hints > 0 ? `---hints---\n${Array.from({ length: hints }, (_, i) => `- dica ${i + 1}`).join('\n')}\n` : '';
  return `:::question ${id} ${header}\nQuanto é 2+2?\n${hintBlock}---resolution---\n4\n:::\n`;
}

function writePack(questions: string[]) {
  write(
    path.join(dir, 'structure.json'),
    JSON.stringify({
      subject: 's',
      topic: 't',
      sections: [{ slug: 'sec', order: 1, names: NAMES, lessons: ['l1'] }],
      reorder: [],
      tags: [
        { slug: 'a', names: NAMES },
        { slug: 'b', names: NAMES },
      ],
    }),
  );
  write(path.join(dir, 'lessons', 'l1', 'pt-BR.md'), '---\ntitle: L1\n---\n\n:::text\nTexto.\n:::\n');
  write(path.join(dir, 'questions', 'g.pt-BR.md'), questions.join('\n'));
}

beforeEach(() => {
  dir = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'birb-validate-')), 'pack');
});

afterEach(() => {
  fs.rmSync(path.dirname(dir), { recursive: true, force: true });
});

describe('validateContentSources', () => {
  it('reports no errors and counts the questions with hints per tag', () => {
    writePack([
      question('q1', 'numeric easy a answer=4 lessons=l1', 3),
      question('q2', 'numeric easy a,b answer=4 lessons=l1', 3),
      question('q3', 'numeric easy b answer=4', 0),
    ]);

    const report = validateContentSources(dir);

    expect(report.errors).toEqual([]);
    expect(report.questionCount).toBe(3);
    expect(report.withHints).toBe(2);
    expect(report.hintedPerTag).toEqual({ a: 2, b: 1 });
  });

  it('returns the source error instead of throwing', () => {
    writePack([question('q1', 'numeric easy a answer=4 lessons=l1', 2)]);

    const report = validateContentSources(dir);

    expect(report.errors).toHaveLength(1);
    expect(report.errors[0]).toMatch(/q1.*3 hints/s);
  });

  it('flags every question without hints when everything is required', () => {
    writePack([question('q1', 'true_false easy a answer=true lessons=l1', 3), question('q2', 'true_false easy a answer=true', 0)]);

    const report = validateContentSources(dir, { requireAll: true });

    expect(report.errors).toEqual(['question q2 has no hints and no lessons= link']);
  });

  it('flags a numeric answer that is not a canonical number', () => {
    writePack([question('q1', 'numeric easy a answer=1,5 lessons=l1', 3)]);

    const report = validateContentSources(dir);

    expect(report.errors[0]).toMatch(/numeric needs a canonical answer/);
  });

  it('accepts a numeric question whose check expression gives the stated answer', () => {
    writePack([
      ':::question q1 numeric easy a answer=10 lessons=l1\nQuanto?\n---hints---\n- a\n- b\n- c\n---resolution---\n10\n---check---\nMath.sqrt(6 ** 2 + 8 ** 2)\n:::\n',
    ]);

    expect(validateContentSources(dir, { requireAll: true }).errors).toEqual([]);
  });

  it('reports a numeric question whose check expression disagrees with the stated answer', () => {
    writePack([
      ':::question q1 numeric easy a answer=12 lessons=l1\nQuanto?\n---hints---\n- a\n- b\n- c\n---resolution---\n12\n---check---\nMath.sqrt(6 ** 2 + 8 ** 2)\n:::\n',
    ]);

    const report = validateContentSources(dir);

    expect(report.errors).toHaveLength(1);
    expect(report.errors[0]).toMatch(/q1.*10.*12/s);
  });

  it('requires a check expression on every numeric question when everything is required', () => {
    writePack([question('q1', 'numeric easy a answer=4 lessons=l1', 3)]);

    expect(validateContentSources(dir, { requireAll: true }).errors).toEqual([
      'question q1 is numeric and has no ---check--- expression',
    ]);
    expect(validateContentSources(dir).errors).toEqual([]);
  });

  it('reports a check expression that cannot be evaluated', () => {
    writePack([
      ':::question q1 numeric easy a answer=4 lessons=l1\nQuanto?\n---hints---\n- a\n- b\n- c\n---resolution---\n4\n---check---\n2 +* 2\n:::\n',
    ]);

    expect(validateContentSources(dir).errors[0]).toMatch(/q1.*check/s);
  });
});
