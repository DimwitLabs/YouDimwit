import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { paletteContrast, themeVars, warningDefaults } from './ThemeProvider';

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

test('icons sets the resting fill, and a nested theme sets it back', () => {
  expect(themeVars({ icons: 'outlined' })['--ydw-icon-resting']).toBe('0');
  expect(themeVars({})['--ydw-icon-resting']).toBe('1');
});

test('inherit leaves color-scheme to the app', () => {
  expect(themeVars({})['color-scheme']).toBe('light dark');
  expect('color-scheme' in themeVars({ mode: 'inherit' })).toBe(false);
});

test('a palette replaces the roles it names, per mode, and leaves the rest generated', () => {
  const plain = themeVars({});
  const vars = themeVars({ palette: { primary: '#4c6546', error: ['#a13d3d', '#ffb4ab'], warningContainer: '#fef6ec' } });
  expect(vars['--md-sys-color-primary']).toBe('light-dark(#4c6546, #4c6546)');
  expect(vars['--md-sys-color-error']).toBe('light-dark(#a13d3d, #ffb4ab)');
  expect(vars['--ydw-color-warning-container']).toBe('light-dark(#fef6ec, #fef6ec)');
  expect(vars['--md-sys-color-secondary']).toBe(plain['--md-sys-color-secondary']);
});

test('paletteContrast reports only hand-picked pairs that are hard to read', () => {
  expect(paletteContrast({ palette: { primary: '#4c6546', onPrimary: '#ffffff' } }).filter((i) => i.mode === 'light')).toEqual([]);
  const bad = paletteContrast({ palette: { primary: '#dbe6d3', onPrimary: '#ffffff' } });
  expect(bad[0]).toMatchObject({ text: 'onPrimary', on: 'primary', mode: 'light' });
});

test('paletteContrast checks the warning pair, against the default for the half left out', () => {
  expect(paletteContrast({ palette: { warningContainer: '#fef6ec', onWarningContainer: '#a08040' } })[0]).toMatchObject({ text: 'onWarningContainer', on: 'warningContainer', mode: 'light' });
  expect(paletteContrast({ palette: { warningContainer: '#fef6ec' } }).map((i) => i.mode)).toEqual(['dark']);
  const css = readFileSync('src/lib/styles/base.css', 'utf8');
  expect(css).toContain(`--ydw-color-warning-container: light-dark(${warningDefaults.warningContainer.join(', ')})`);
  expect(css).toContain(`--ydw-color-on-warning-container: light-dark(${warningDefaults.onWarningContainer.join(', ')})`);
});

test('paletteContrast refuses a colour it cannot measure', () => {
  expect(() => paletteContrast({ palette: { primary: '#fff' } })).toThrow('#rrggbb');
});

test('paletteContrast checks faint text on the surface', () => {
  expect(paletteContrast({ palette: { surface: '#ffffff', onSurface: '#000000', onSurfaceVariant: '#333333', faint: ['#eeeeee', '#767676'] } }).filter((i) => i.text === 'faint')).toMatchObject([{ on: 'surface', mode: 'light' }]);
});
