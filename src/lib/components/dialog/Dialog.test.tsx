import { afterEach, beforeAll, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { Dialog } from './Dialog';

afterEach(cleanup);

beforeAll(() => {
  // jsdom has no ResizeObserver and no dialog show/close.
  globalThis.ResizeObserver ??= class { observe() {} disconnect() {} unobserve() {} } as unknown as typeof ResizeObserver;
  HTMLDialogElement.prototype.show ??= function (this: HTMLDialogElement) { this.open = true; };
  HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) { this.open = true; };
  HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) { this.open = false; };
});

function App({ persistent }: { persistent?: boolean }) {
  const [open, setOpen] = useState(true);
  return (
    <div>
      <main data-testid="content">Inbox</main>
      <aside data-testid="already" inert>Hidden</aside>
      <Dialog contained persistent={persistent} open={open} onClose={() => setOpen(false)} headline="Discard draft?">
        <button type="button">Inside</button>
      </Dialog>
    </div>
  );
}

const dialog = () => document.querySelector('dialog')!;
const scrim = () => document.querySelector<HTMLElement>('.ydw-scrim')!;

test('Esc closes a contained dialog', () => {
  render(<App />);
  expect(dialog().open).toBe(true);
  fireEvent.keyDown(screen.getByText('Inside'), { key: 'Escape' });
  expect(dialog().open).toBe(false);
});

test('Esc still closes it after focus falls to the body', () => {
  render(<App persistent />);
  fireEvent.keyDown(document.body, { key: 'Escape' });
  expect(dialog().open).toBe(false);
});

test('a scrim click closes it unless persistent', () => {
  render(<App persistent />);
  fireEvent.click(scrim());
  expect(dialog().open).toBe(true);
  cleanup();
  render(<App />);
  fireEvent.click(scrim());
  expect(dialog().open).toBe(false);
});

test('Esc leaves it open while a popover inside is open', () => {
  render(<App />);
  // jsdom cannot parse :popover-open, so stand in for an open Menu.
  const spy = vi.spyOn(HTMLDialogElement.prototype, 'querySelector').mockImplementation((s: string) => (s === ':popover-open' ? screen.getByText('Inside') : null));
  fireEvent.keyDown(screen.getByText('Inside'), { key: 'Escape' });
  spy.mockRestore();
  expect(dialog().open).toBe(true);
});

test('covers its siblings with inert while open, except the scrim, and keeps ones already inert', () => {
  render(<App />);
  expect(screen.getByTestId('content').hasAttribute('inert')).toBe(true);
  expect(scrim().hasAttribute('inert')).toBe(false);
  expect(dialog().hasAttribute('inert')).toBe(false);
  fireEvent.keyDown(screen.getByText('Inside'), { key: 'Escape' });
  expect(screen.getByTestId('content').hasAttribute('inert')).toBe(false);
  expect(screen.getByTestId('already').hasAttribute('inert')).toBe(true);
});

test('lifts inert on unmount', () => {
  const { unmount } = render(<App />);
  const content = screen.getByTestId('content');
  unmount();
  expect(content.hasAttribute('inert')).toBe(false);
});
