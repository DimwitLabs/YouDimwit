import { expect, it } from 'vitest';
import { changedPages, kitFileFor, readVerdict } from '../../scripts/m3-watch';

const url = (path: string, date: string) => `<url>\n<loc>https://m3.material.io${path}</loc>\n<lastmod>${date}</lastmod>\n</url>`;

it('reports only watched pages whose date moved', () => {
  const sitemap = [url('/components/buttons/specs', '2026-12-08'), url('/components/search/specs', '2026-12-14'), url('/blog/a-post', '2026-12-20'), url('/components/buttons-old/specs', '2026-12-20')].join('\n');
  const seen = { '/components/buttons/specs': '2026-12-08', '/components/search/specs': '2026-07-17' };
  expect(changedPages(sitemap, ['/components/buttons', '/components/search'], seen)).toEqual([{ path: '/components/search/specs', date: '2026-12-14' }]);
});

it('finds the kit stylesheet for a Compose token file', () => {
  const exists = (p: string) => ['src/lib/components/button/button.css', 'src/lib/components/icon-button/icon-button.css'].includes(p);
  expect(kitFileFor('ButtonSmallTokens.kt', exists)).toBe('src/lib/components/button/button.css');
  expect(kitFileFor('IconButtonSmallTokens.kt', exists)).toBe('src/lib/components/icon-button/icon-button.css');
  expect(kitFileFor('SheetBottomTokens.kt', exists)).toBeUndefined();
});

it('treats anything but a clear verdict as unclear', () => {
  expect(readVerdict('Here you go: {"verdict": "matches", "summary": "Same value."}')).toEqual({ verdict: 'matches', summary: 'Same value.' });
  expect(readVerdict('{"verdict": "ignore", "summary": "x"}').verdict).toBe('unclear');
  expect(readVerdict('The kit is fine.').verdict).toBe('unclear');
  expect(readVerdict(undefined).verdict).toBe('unclear');
});
