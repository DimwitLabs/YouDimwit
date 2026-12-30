import { afterEach, expect, test, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useEffect, type ReactNode } from 'react';
import { Dialog } from '../dialog/Dialog';
import { BottomSheet } from '../bottom-sheet/BottomSheet';
import { SnackbarHost, snackbar, useSnackbar, type SnackbarOptions } from './Snackbar';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function Show({ options }: { options?: SnackbarOptions }) {
  const show = useSnackbar();
  useEffect(() => show('Saved', options), [show, options]);
  return null;
}

const mount = (options?: SnackbarOptions) => {
  vi.useFakeTimers();
  render(<SnackbarHost><Show options={options} /></SnackbarHost>);
  act(() => void vi.advanceTimersByTime(4_000));
  return document.querySelector<HTMLElement>('.ydw-snackbar')!;
};

test('a plain snackbar leaves on its own', () => {
  expect(mount().dataset.leaving).toBe('true');
});

test('an error snackbar stays until dismissed', () => {
  const bar = mount({ tone: 'error' });
  expect(bar.dataset.leaving).toBeUndefined();
  expect(screen.getByRole('button', { name: 'Dismiss' })).toBeTruthy();
  expect(bar.querySelector('.ydw-snackbar-icon')?.textContent).toBe('error');
});

test('a loading snackbar stays until it is replaced', () => {
  expect(mount({ tone: 'loading' }).dataset.leaving).toBeUndefined();
});

test('icon: false removes the tone icon', () => {
  expect(mount({ tone: 'success', icon: false }).querySelector('.ydw-snackbar-icon')).toBeNull();
});

const bars = () => [...document.querySelectorAll<HTMLElement>('.ydw-snackbar')].map((b) => b.querySelector('.ydw-snackbar-text')!.textContent);

test('snackbar() works outside React, waits for a host, and updates in place', () => {
  vi.useFakeTimers();
  const s = snackbar('Reading', { tone: 'loading' });
  render(<SnackbarHost><SnackbarHost><span /></SnackbarHost></SnackbarHost>);
  expect(bars()).toEqual(['Reading']);
  act(() => void vi.advanceTimersByTime(10_000));
  act(() => s.update('Ready', { tone: 'success' }));
  expect(bars()).toEqual(['Ready']);
  act(() => void vi.advanceTimersByTime(4000));
  const bar = document.querySelector<HTMLElement>('.ydw-snackbar')!;
  expect(bar.dataset.leaving).toBe('true');
  fireEvent.transitionEnd(bar);
  expect(bars()).toEqual([]);
  act(() => s.update('Back again'));
  expect(bars()).toEqual(['Back again']);
});

test('closing one that waits in the queue leaves the one on screen', () => {
  render(<SnackbarHost><span /></SnackbarHost>);
  let second: ReturnType<typeof snackbar>;
  act(() => { snackbar('First'); second = snackbar('Second'); });
  act(() => second.close());
  expect(document.querySelector<HTMLElement>('.ydw-snackbar')!.dataset.leaving).toBeUndefined();
  fireEvent.transitionEnd(document.querySelector('.ydw-snackbar')!);
  expect(bars()).toEqual(['First']);
});

test('an action with an address is a link', () => {
  render(<SnackbarHost><span /></SnackbarHost>);
  act(() => void snackbar('Refused', { action: { label: 'Settings', href: '/settings' } }));
  expect(screen.getByRole('link', { name: 'Settings' }).getAttribute('href')).toBe('/settings');
});

test('on a server nothing is kept for a host that never comes', () => {
  vi.stubGlobal('window', undefined);
  snackbar('From the server');
  vi.unstubAllGlobals();
  render(<SnackbarHost><p>Page</p></SnackbarHost>);
  expect(screen.queryByText('From the server')).toBeNull();
});

const none = () => {};
const inDialog = () => !!document.querySelector('.ydw-snackbar-region')!.closest('dialog');

/** jsdom has neither modals nor popovers, so these stand in for them. */
function withTopLayer() {
  HTMLDialogElement.prototype.showModal ??= none;
  HTMLDialogElement.prototype.close ??= none;
  HTMLElement.prototype.showPopover ??= none;
  HTMLElement.prototype.hidePopover ??= none;
  vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} });
  vi.spyOn(HTMLDialogElement.prototype, 'showModal').mockImplementation(function (this: HTMLDialogElement) { this.open = true; });
  vi.spyOn(HTMLDialogElement.prototype, 'close').mockImplementation(function (this: HTMLDialogElement) { this.open = false; this.dispatchEvent(new Event('close')); });
  const css = document.createElement('style');
  css.textContent = '.ydw-snackbar-region { position: fixed }';
  document.head.append(css);
  return () => { css.remove(); vi.restoreAllMocks(); vi.unstubAllGlobals(); };
}

test('snackbars sit in the top modal while one is open, and come back when it closes or is dropped', async () => {
  const undo = withTopLayer();
  const page = (one: boolean, two: boolean | null, more?: ReactNode) => (
    <SnackbarHost>
      <Dialog open={one} onClose={none} headline="One" />
      {two !== null && <Dialog open={two} onClose={none} headline="Two" />}
      {more}
    </SnackbarHost>
  );
  const { rerender } = render(page(false, false));
  act(() => void snackbar('Refused', { tone: 'error' }));
  const bar = document.querySelector('.ydw-snackbar')!;
  const heading = () => document.querySelector('.ydw-snackbar-region')!.closest('dialog')?.querySelector('h1')?.textContent;
  expect(heading()).toBeUndefined();
  rerender(page(true, false));
  expect(heading()).toBe('One');
  rerender(page(true, true));
  expect(heading()).toBe('Two');
  rerender(page(true, null));
  expect(heading()).toBe('One');
  // Raised in the same step as the close, the message must still be there after it.
  act(() => { snackbar('Saved'); rerender(page(false, null)); });
  expect(inDialog()).toBe(false);
  expect(document.querySelector('.ydw-snackbar')).toBe(bar);
  fireEvent.click(screen.getByRole('button', { name: 'Dismiss' }));
  fireEvent.transitionEnd(bar);
  expect(bars()).toEqual(['Saved']);
  await act(async () => {});
  undo();
});

test('a bottom sheet holds them too', () => {
  const undo = withTopLayer();
  const page = (open: boolean) => <SnackbarHost><BottomSheet open={open} onClose={none} aria-label="Sheet">Body</BottomSheet></SnackbarHost>;
  const { rerender } = render(page(true));
  expect(inDialog()).toBe(true);
  rerender(page(false));
  expect(inDialog()).toBe(false);
  undo();
});

test('max shows several, errors in the alert region, and closes the right one', () => {
  render(<SnackbarHost max={2}><span /></SnackbarHost>);
  let second: ReturnType<typeof snackbar>;
  act(() => { snackbar('Broken', { tone: 'error' }); second = snackbar('Reading', { tone: 'loading' }); snackbar('Third'); });
  expect(screen.getByRole('alert').textContent).toContain('Broken');
  expect(screen.getAllByRole('status')[0].textContent).toContain('Reading');
  expect(bars()).toHaveLength(2);
  act(() => second.close());
  fireEvent.transitionEnd(document.querySelector('[data-leaving]')!);
  expect(bars().sort()).toEqual(['Broken', 'Third']);
});

test('a fade that never ends still lets the next one through', () => {
  vi.useFakeTimers();
  render(<SnackbarHost><span /></SnackbarHost>);
  act(() => { snackbar('First').close(); snackbar('Second'); });
  act(() => void vi.advanceTimersByTime(1000));
  expect(bars()).toEqual(['Second']);
});
