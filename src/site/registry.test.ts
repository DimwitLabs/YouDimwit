import { expect, it } from 'vitest';
import { allEntries, components, extras } from './registry';
import { demos } from './demos';
import { foundationPages } from './pages/foundations';
import { usage } from './usage';

it('marks an entry built exactly when it has a page', () => {
  for (const e of allEntries) {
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
  for (const e of components.filter((c) => c.replacedBy))
    expect(components.some((c) => c.id === e.replacedBy)).toBe(true);
});

it('gives every built component and extra a usage snippet, and nothing else', () => {
  const pages = [...components.filter((c) => c.status === 'built'), ...extras].map((e) => e.id);
  for (const id of pages) expect(usage[id]?.length, `${id} has no usage`).toBeGreaterThan(0);
  for (const id of Object.keys(usage)) expect(pages, `${id} is not a component page`).toContain(id);
});

it('starts each usage with its imports', () => {
  for (const [id, [first]] of Object.entries(usage)) expect(first.code, id).toMatch(/^import /);
});
