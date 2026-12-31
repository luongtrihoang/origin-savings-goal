// Every requirement in docs/spec.md needs a test whose title carries its id, and the reverse.
// Skipped tests do not count: Biome refuses them, and `todo` does not match.
import { globSync, readFileSync } from 'node:fs';

const ids = (text, pattern) => new Set([...text.matchAll(pattern)].map(([, id]) => id));

const required = ids(readFileSync('docs/spec.md', 'utf8'), /^\|\s*(R\d+)\s*\|/gm);
const tests = globSync(['src/**/*.test.{ts,tsx}', 'e2e/**/*.spec.ts']).map((file) =>
  readFileSync(file, 'utf8'),
);
const tested = ids(tests.join('\n'), /^\s*(?:it|test)(?:\.each\(.*\))?\(\s*['"`]\[(R\d+)\]/gm);

const untested = [...required.difference(tested)];
const unknown = [...tested.difference(required)];

if (required.size === 0 || untested.length > 0 || unknown.length > 0) {
  console.error('docs/spec.md and the tests disagree', { untested, unknown });
  process.exit(1);
}
console.log(`${required.size} requirements, each with a test`);
