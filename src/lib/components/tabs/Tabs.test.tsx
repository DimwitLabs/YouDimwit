import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, expect, test, vi } from 'vitest';
import { Tabs } from './Tabs';

afterEach(cleanup);

beforeAll(() => {
  globalThis.ResizeObserver ??= class { observe() {} disconnect() {} unobserve() {} } as unknown as typeof ResizeObserver;
});

const tabs = [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }];

test('tabs with an href are links in a navigation landmark', () => {
  render(<Tabs aria-label="Pages" idBase="t" value="b" tabs={tabs.map((t) => ({ ...t, href: `/${t.id}` }))} />);
  expect(screen.getByRole('navigation', { name: 'Pages' })).toBeTruthy();
  expect(screen.getByRole('link', { name: 'B' }).getAttribute('aria-current')).toBe('page');
  expect(screen.queryByRole('tab')).toBeNull();
});

test('vertical tabs move with the up and down keys', () => {
  const onChange = vi.fn();
  render(<Tabs vertical aria-label="Sections" idBase="v" value="a" tabs={tabs} onChange={onChange} />);
  fireEvent.keyDown(screen.getByRole('tablist'), { key: 'ArrowRight' });
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.keyDown(screen.getByRole('tablist'), { key: 'ArrowDown' });
  expect(onChange).toHaveBeenCalledWith('b');
});
