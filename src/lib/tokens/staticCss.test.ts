import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, it } from 'vitest';
import { staticTokensCss } from './staticCss';

it('tokens.css is generated from static.ts (run npm run tokens)', () => {
  const css = readFileSync(resolve(__dirname, '../styles/tokens.css'), 'utf8');
  expect(css).toBe(staticTokensCss());
});

it('maps every breakpoint to the M3 ranges', async () => {
  const { breakpointFor } = await import('./static');
  expect([0, 599, 600, 839, 840, 1199, 1200, 1599, 1600, 2400].map(breakpointFor)).toEqual([
    'compact', 'compact', 'medium', 'medium', 'expanded', 'expanded', 'large', 'large', 'extraLarge', 'extraLarge',
  ]);
});
