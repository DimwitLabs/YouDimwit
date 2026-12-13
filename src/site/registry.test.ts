import { expect, it } from 'vitest';
import { allEntries, components } from './registry';
import { demos } from './demos';
import { foundationPages } from './pages/foundations';

it('marks an entry built exactly when it has a page', () => {
  for (const e of allEntries) {
    if (e.status === 'replaced') continue;
    const hasPage = e.id in demos || e.id in foundationPages;
    expect(hasPage, `${e.id} is ${e.status}`).toBe(e.status === 'built');
  }
});

it('links every entry to m3.material.io and names an icon', () => {
  for (const e of allEntries) {
    expect(e.m3).toMatch(/^\/(components|styles|foundations)\/[a-z-]+/);
    expect(e.icon).toMatch(/^[a-z_]+$/);
  }
});

it('points replaced entries at a component that exists', () => {
  for (const e of components.filter((c) => c.status === 'replaced'))
    expect(components.some((c) => c.id === e.replacedBy)).toBe(true);
});
