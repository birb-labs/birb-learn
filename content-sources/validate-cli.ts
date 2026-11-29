import path from 'node:path';
import { validateContentSources } from './validate';

const [dirArg, ...flags] = process.argv.slice(2);
if (!dirArg) {
  console.error('Usage: tsx content-sources/validate-cli.ts <pack-dir> [--require-all]');
  process.exit(2);
}

const report = validateContentSources(path.resolve(process.env.INIT_CWD ?? process.cwd(), dirArg), {
  requireAll: flags.includes('--require-all'),
});
console.log(`questions: ${report.questionCount}, with hints: ${report.withHints}`);
console.log('hinted per tag:', report.hintedPerTag);
for (const error of report.errors) console.error(error);
process.exit(report.errors.length > 0 ? 1 : 0);
