import { expect, it } from 'vitest';
import pkg from '../../package.json';
import { parseReleases, releases } from './releases';

it('reads every release from the changelog', () => {
  const dated = releases.filter((r) => r.date);
  expect(dated[0].version).toBe(pkg.version);
  expect(dated.at(-1)!.version).toBe('0.1.0');
  for (const r of dated) expect(r.date).not.toBe('Invalid Date');
});

it('groups entries under their headings, and leaves out a section with none', () => {
  const text = '# Log\n\n## [Unreleased]\n\n## [1.0.0] - 2026-01-02\n\n### Added\n\n- **A:** One.\n- Two.\n\n### Fixed\n\n- Three.\n';
  expect(parseReleases(text)).toEqual([{ version: '1.0.0', date: '2 January 2026', groups: [['Added', ['**A:** One.', 'Two.']], ['Fixed', ['Three.']]] }]);
});
