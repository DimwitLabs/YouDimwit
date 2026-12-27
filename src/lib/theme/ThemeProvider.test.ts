import { expect, test } from 'vitest';
import { themeVars } from './ThemeProvider';

test('a brand typeface reaches the display roles and leaves body text alone', () => {
  const vars = themeVars({ typeface: { brand: 'Fraunces' } });
  expect(vars['--md-ref-typeface-brand']).toBe('Fraunces');
  expect(vars['--md-sys-typescale-display-large-font']).toBe('Fraunces');
  expect(vars['--md-sys-typescale-body-large-font']).toBeUndefined();
});

test('each density step takes 4px off, and the default takes none', () => {
  expect(themeVars({})['--ydw-dense']).toBe('0px');
  expect(themeVars({ density: -2 })['--ydw-dense']).toBe('-8px');
});
