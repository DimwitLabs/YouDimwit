import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { ThemeProvider } from '../../lib/theme/ThemeProvider';

vi.mock('../../../CHANGELOG.md?raw', () => ({
  default: ['Unreleased]', '1.0.0] - 2026-02-01', '0.10.0] - 2026-01-03', '0.9.10] - 2026-01-02', '0.9.1] - 2026-01-01'].map((v) => `## [${v}\n\n### Fixed\n\n- **One:** A fix.\n`).join('\n'),
}));

const { Releases } = await import('./Releases');

afterEach(cleanup);

const rows = () => [...document.querySelectorAll<HTMLElement>('.releases > li')];
const shown = () => rows().map((r) => r.dataset.version);
const opened = () => rows().filter((r) => r.querySelector('details')!.open).map((r) => r.dataset.version);
const show = () => render(<ThemeProvider><div className="site-body"><Releases /></div></ThemeProvider>);

it('keeps one version open at a time', () => {
  show();
  expect(opened()).toEqual(['1.0.0']);
  fireEvent.click(rows()[3].querySelector('.release-shape')!);
  // The browser reports the card that was closed for it only afterwards.
  fireEvent(rows()[1].querySelector('details')!, new Event('toggle'));
  expect(opened()).toEqual(['0.9.10']);
});

it('filters by the size of the release and opens the newest', () => {
  show();
  for (const [level, versions] of [['Major', ['1.0.0']], ['Minor', ['0.10.0']], ['Patch', ['0.9.10', '0.9.1']]] as const) {
    fireEvent.click(screen.getByRole('button', { name: level }));
    expect(shown()).toEqual(versions);
    expect(opened()).toEqual([versions[0]]);
  }
});

it('names each card by its version', () => {
  show();
  expect(rows().map((r) => r.querySelector('summary')!.textContent)).toEqual(expect.arrayContaining([expect.stringContaining('Coming next:'), expect.stringContaining('Version 0.9.1:')]));
});
