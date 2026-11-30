import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(here, '../../public');
const contentSources = path.resolve(here, '../../../../content-sources');

interface Rule {
  from: string;
  to: string;
  status: number;
}

/** The `_redirects` subset the site uses: `*` splats and `:name` placeholders. */
function parseRules(): Rule[] {
  return fs
    .readFileSync(path.join(publicDir, '_redirects'), 'utf8')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '' && !line.startsWith('#'))
    .map((line) => {
      const [from, to, status] = line.split(/\s+/);
      return { from, to, status: Number(status) };
    });
}

function resolve(rules: Rule[], url: string): { url: string; status: number } | null {
  for (const rule of rules) {
    const names: string[] = [];
    const pattern = rule.from
      .replace(/[.+?^${}()|[\]\\]/g, '\\$&')
      .replace(/\*/g, () => (names.push('splat'), '(.*)'))
      .replace(/:([a-zA-Z]+)/g, (_, name: string) => (names.push(name), '([^/]+)'));
    const match = new RegExp(`^${pattern}$`).exec(url);
    if (!match) continue;
    const values = Object.fromEntries(names.map((name, index) => [name, match[index + 1]]));
    return { url: rule.to.replace(/:([a-zA-Z]+)/g, (_, name: string) => values[name] ?? ''), status: rule.status };
  }
  return null;
}

const physicsLessons: string[] = (
  JSON.parse(fs.readFileSync(path.join(contentSources, 'fisica/structure.json'), 'utf8')) as {
    sections: { lessons: string[] }[];
  }
).sections
  .flatMap((section) => section.lessons)
  .concat(['lancamento-horizontal', 'lancamento-obliquo', 'trabalho', 'potencia', 'rendimento', 'plano-inclinado', 'atrito', 'resumo-de-formulas']);

describe('_redirects', () => {
  const rules = parseRules();

  it('keeps the root redirect to the default locale', () => {
    expect(resolve(rules, '/')).toEqual({ url: '/pt-BR/', status: 302 });
  });

  it('sends every old Física lesson URL to the Mecânica subject with a 301, under every locale prefix and without one', () => {
    for (const prefix of ['', '/pt-BR', '/en-US', '/es']) {
      for (const slug of physicsLessons) {
        expect(resolve(rules, `${prefix}/content/fisica/fisica/${slug}/`), `${prefix} ${slug}`).toEqual({
          url: `${prefix || '/pt-BR'}/content/fisica/mecanica/${slug}/`,
          status: 301,
        });
      }
    }
  });

  it('sends the old subject page, with and without the trailing slash, to the new one', () => {
    for (const url of ['/pt-BR/content/fisica/fisica/', '/pt-BR/content/fisica/fisica']) {
      expect(resolve(rules, url)).toEqual({ url: '/pt-BR/content/fisica/mecanica/', status: 301 });
    }
  });

  it('sends the old subject page without a locale prefix to the default locale', () => {
    expect(resolve(rules, '/content/fisica/fisica')).toEqual({ url: '/pt-BR/content/fisica/mecanica/', status: 301 });
  });

  it('leaves the other content URLs alone', () => {
    for (const url of ['/pt-BR/content/matematica/calculo/', '/pt-BR/content/fisica/', '/pt-BR/content/fisica/mecanica/trabalho/']) {
      expect(resolve(rules, url)).toBeNull();
    }
  });
});
