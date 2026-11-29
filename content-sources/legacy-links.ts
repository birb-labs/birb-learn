/**
 * Links questions that predate lesson links to the lessons that teach their
 * tag, using `legacy-links.json` (tag slug to lesson slugs).
 *
 * Usage: tsx content-sources/legacy-links.ts <out-dir>
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export type LegacyLinks = Record<string, string[]>;

const q = (value: string) => `'${value.replace(/'/g, "''")}'`;

export function buildLegacyLinksSql(mapping: LegacyLinks): { apply: string[]; rollback: string[] } {
  const apply: string[] = [];
  const rollback: string[] = [];
  for (const [tag, lessonSlugs] of Object.entries(mapping)) {
    const slugs = lessonSlugs.map(q).join(', ');
    apply.push(
      `INSERT OR IGNORE INTO question_lessons (question_id, lesson_id) SELECT qt.question_id, l.id FROM question_tags qt JOIN tags g ON g.id = qt.tag_id, lessons l WHERE g.slug = ${q(tag)} AND l.slug IN (${slugs});`,
    );
    rollback.push(
      `DELETE FROM question_lessons WHERE lesson_id IN (SELECT id FROM lessons WHERE slug IN (${slugs})) AND question_id IN (SELECT qt.question_id FROM question_tags qt JOIN tags g ON g.id = qt.tag_id WHERE g.slug = ${q(tag)});`,
    );
  }
  return { apply, rollback };
}

function main() {
  const [outArg] = process.argv.slice(2);
  if (!outArg) {
    console.error('Usage: tsx content-sources/legacy-links.ts <out-dir>');
    process.exit(2);
  }
  const here = path.dirname(fileURLToPath(import.meta.url));
  const mapping = JSON.parse(fs.readFileSync(path.join(here, 'legacy-links.json'), 'utf8')) as LegacyLinks;
  const { apply, rollback } = buildLegacyLinksSql(mapping);
  const outDir = path.resolve(process.env.INIT_CWD ?? process.cwd(), outArg);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'apply-legacy-links.sql'), apply.join('\n') + '\n');
  fs.writeFileSync(path.join(outDir, 'rollback-legacy-links.sql'), rollback.join('\n') + '\n');
  console.log(`wrote ${apply.length} statements to ${path.join(outDir, 'apply-legacy-links.sql')}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) main();
