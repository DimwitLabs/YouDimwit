import { readdirSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

test('the package entry exports every component file', () => {
  const index = readFileSync('src/lib/index.ts', 'utf8');
  const missing = readdirSync('src/lib/components').flatMap((dir) =>
    readdirSync(`src/lib/components/${dir}`)
      .filter((f) => /\.tsx?$/.test(f) && !f.includes('.test.'))
      .map((f) => `./components/${dir}/${f.replace(/\.tsx?$/, '')}`)
      .filter((path) => !index.includes(`'${path}'`)),
  );
  expect(missing).toEqual([]);
});
