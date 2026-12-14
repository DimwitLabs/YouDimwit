import { expect, test } from 'vitest';
import { themeVars } from './ThemeProvider';

test('a brand typeface reaches the display roles and leaves body text alone', () => {
  const vars = themeVars({ typeface: { brand: 'Fraunces' } });
  expect(vars['--md-ref-typeface-brand']).toBe('Fraunces');
  expect(vars['--md-sys-typescale-display-large-font']).toBe('Fraunces');
  expect(vars['--md-sys-typescale-body-large-font']).toBeUndefined();
});
