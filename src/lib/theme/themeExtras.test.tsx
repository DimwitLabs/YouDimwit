import { cleanup, render } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import { Icon } from '../components/icon/Icon';
import { colorScheme } from '../tokens/color';
import { ThemeProvider, paletteGaps, themeVars } from './ThemeProvider';

afterEach(cleanup);

test('paletteGaps lists only the families a palette has started', () => {
  const gaps = paletteGaps({ surface: '#ffffff', onSurface: '#111111' });
  expect(gaps).toContain('surfaceContainer');
  expect(gaps).not.toContain('surface');
  expect(gaps).not.toContain('primary');
  expect(paletteGaps({})).toEqual([]);
});

test('spec picks the colour version', () => {
  const primary = (spec: '2021' | '2025') => themeVars({ seed: '#2456b8', spec })['--md-sys-color-primary'];
  expect(primary('2021')).toContain(colorScheme({ seed: '#2456b8', spec: '2021' }).primary);
  expect(primary('2021')).not.toBe(primary('2025'));
});

test('iconSet draws a named icon with your own, through nested themes', () => {
  const { container } = render(
    <ThemeProvider iconSet={{ check: <svg data-own="" /> }}>
      <ThemeProvider><Icon name="check" /><Icon name="close" /></ThemeProvider>
    </ThemeProvider>,
  );
  expect(container.querySelectorAll('[data-own]')).toHaveLength(1);
  expect(container.textContent).toBe('close');
});
