import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, it } from 'vitest';
import { staticTokensCss } from './staticCss';

it('tokens.css is generated from static.ts (run npm run tokens)', () => {
  const css = readFileSync(resolve(__dirname, '../styles/tokens.css'), 'utf8');
  expect(css).toBe(staticTokensCss());
});
