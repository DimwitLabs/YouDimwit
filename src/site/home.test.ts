import { expect, it } from 'vitest';
import pkg from '../../package.json';
import { releases } from './pages/Home';

it('reads the releases from the changelog', () => {
  const dated = releases.filter((r) => r.date);
  expect(dated[0].version).toBe(pkg.version);
  for (const r of dated) expect(r.date).not.toBe('Invalid Date');
});
