import { afterEach, beforeAll, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { Pullout } from './Pullout';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

beforeAll(() => {
  globalThis.ResizeObserver ??= class { observe() {} disconnect() {} unobserve() {} } as unknown as typeof ResizeObserver;
  HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) { this.open = true; };
  HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) { this.open = false; };
});

function Notes() {
  const [open, setOpen] = useState(false);
  return <Pullout label="Notes" open={open} onOpen={() => setOpen(true)} onClose={() => setOpen(false)}>Text</Pullout>;
}
const sheet = () => document.querySelector('dialog')!;

test('the tab opens the sheet, named by its label, and close shuts it', () => {
  render(<Notes />);
  const tab = screen.getByRole('button', { name: 'Notes' });
  expect(tab.getAttribute('aria-expanded')).toBe('false');
  fireEvent.click(tab);
  expect(sheet().open).toBe(true);
  expect(tab.getAttribute('aria-expanded')).toBe('true');
  expect(screen.getByRole('dialog', { name: 'Notes' })).toBe(sheet());
  fireEvent.click(screen.getByRole('button', { name: 'Close' }));
  expect(sheet().open).toBe(false);
});

test('an open sheet fits the area above the keyboard, but ignores a pinch zoom', () => {
  const area = Object.assign(new EventTarget(), { offsetTop: 0, height: 800, scale: 1 });
  vi.stubGlobal('visualViewport', area);
  render(<Notes />);
  const height = () => sheet().style.getPropertyValue('--ydw-visible-height');
  expect(height()).toBe('');
  fireEvent.click(screen.getByRole('button', { name: 'Notes' }));
  Object.assign(area, { offsetTop: 40, height: 460 });
  area.dispatchEvent(new Event('resize'));
  expect(height()).toBe('460px');
  expect(sheet().style.getPropertyValue('--ydw-visible-top')).toBe('40px');
  expect(sheet().hasAttribute('data-keyboard')).toBe(true);
  Object.assign(area, { height: 200, scale: 2 });
  area.dispatchEvent(new Event('resize'));
  expect(height()).toBe('');
  Object.assign(area, { offsetTop: 0, height: 740, scale: 1 });
  area.dispatchEvent(new Event('resize'));
  expect(sheet().hasAttribute('data-keyboard')).toBe(false);
});

test('when the browser moves the page to show the caret, the sheet scrolls by as much and the page goes back', () => {
  const area = Object.assign(new EventTarget(), { offsetTop: 0, height: 800, scale: 1 });
  vi.stubGlobal('visualViewport', area);
  vi.stubGlobal('scrollY', 500);
  vi.stubGlobal('scrollTo', ({ top }: ScrollToOptions) => vi.stubGlobal('scrollY', top));
  render(<Notes />);
  fireEvent.click(screen.getByRole('button', { name: 'Notes' }));
  Object.assign(area, { offsetTop: 142, height: 384 });
  vi.stubGlobal('scrollY', 642);
  // Safari tells of one move twice.
  area.dispatchEvent(new Event('resize'));
  area.dispatchEvent(new Event('scroll'));
  expect(window.scrollY).toBe(500);
  expect(document.querySelector('.ydw-side-sheet-body')!.scrollTop).toBe(142);
});

test('fills a narrow window, and slides over a wide one', () => {
  const at = (px: number) => {
    vi.stubGlobal('innerWidth', px);
    fireEvent(window, new Event('resize'));
    return sheet().classList.contains('ydw-pullout-panel-compact');
  };
  render(<Notes />);
  expect(at(599)).toBe(true);
  expect(at(600)).toBe(false);
});
