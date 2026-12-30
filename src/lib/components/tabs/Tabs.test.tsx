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

test('manual tabs move with the arrows and wait for a press', () => {
  const pick = vi.fn();
  render(<Tabs activation="manual" idBase="m" aria-label="Pages" value="a" onChange={pick} tabs={['a', 'b', 'c'].map((id) => ({ id, label: id }))} />);
  const [a, b, c] = screen.getAllByRole('tab');
  a.focus();
  fireEvent.keyDown(a, { key: 'ArrowRight' });
  fireEvent.keyDown(b, { key: 'ArrowRight' });
  expect(document.activeElement).toBe(c);
  expect(pick).not.toHaveBeenCalled();
  fireEvent.click(c);
  expect(pick).toHaveBeenCalledWith('c');
});

test('scrolls to the picked tab when it changes or arrives, not on every render', () => {
  const scroll = vi.fn();
  Element.prototype.scrollIntoView = scroll;
  const at = (value: string, ids: string[]) => <Tabs scrollable idBase="s" aria-label="Pages" value={value} tabs={ids.map((id) => ({ id, label: id }))} />;
  const { rerender } = render(at('b', ['a']));
  expect(scroll).not.toHaveBeenCalled();
  rerender(at('b', ['a', 'b']));
  expect(scroll).toHaveBeenCalledTimes(1);
  rerender(at('b', ['a', 'b']));
  expect(scroll).toHaveBeenCalledTimes(1);
  rerender(at('a', ['a', 'b']));
  expect(scroll).toHaveBeenCalledTimes(2);
});
