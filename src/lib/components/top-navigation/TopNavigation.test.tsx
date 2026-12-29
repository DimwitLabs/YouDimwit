import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, expect, test, vi } from 'vitest';
import { TopNavigation, TopNavigationItem } from './TopNavigation';

beforeAll(() => {
  HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) { this.open = true; };
  HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) { this.open = false; };
  globalThis.ResizeObserver ??= class { observe() {} disconnect() {} unobserve() {} } as unknown as typeof ResizeObserver;
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const bar = (onClick = () => {}) => (
  <TopNavigation aria-label="Pages" brand="Kit" brandHref="/">
    <TopNavigationItem label="Home" href="#home" active />
    <TopNavigationItem label="Notes" supporting="Everything you wrote" onClick={onClick} />
  </TopNavigation>
);

test('with room, the links sit in the bar and mark the current page', () => {
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(900);
  render(bar());
  expect(screen.getByRole('link', { name: 'Home' }).getAttribute('aria-current')).toBe('page');
  expect(screen.getByRole('link', { name: 'Kit' }).getAttribute('href')).toBe('/');
  expect(screen.queryByRole('button', { name: 'Open navigation' })).toBeNull();
  expect(screen.queryByText('Everything you wrote')).toBeNull();
});

test('folded, the links move into a menu that closes on a choice', () => {
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(375);
  const onClick = vi.fn();
  render(bar(onClick));
  const open = screen.getByRole('button', { name: 'Open navigation' });
  fireEvent.click(open);
  expect(open.getAttribute('aria-expanded')).toBe('true');
  fireEvent.click(screen.getByText('Everything you wrote'));
  expect(onClick).toHaveBeenCalledOnce();
  expect(open.getAttribute('aria-expanded')).toBe('false');
});

test('a menu left open does not come back after the bar has been wide', () => {
  let width = 375;
  const watching = new Set<() => void>();
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockImplementation(() => width);
  vi.stubGlobal('ResizeObserver', class {
    constructor(private fn: () => void) {}
    observe() { watching.add(this.fn); }
    disconnect() { watching.delete(this.fn); }
  });
  const to = (px: number) => act(() => { width = px; [...watching].forEach((fn) => fn()); });
  render(bar());
  fireEvent.click(screen.getByRole('button', { name: 'Open navigation' }));
  to(900);
  expect(screen.queryByRole('button', { name: 'Open navigation' })).toBeNull();
  to(375);
  expect(screen.getByRole('button', { name: 'Open navigation' }).getAttribute('aria-expanded')).toBe('false');
  vi.unstubAllGlobals();
});
