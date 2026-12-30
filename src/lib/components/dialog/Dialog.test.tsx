import { afterEach, beforeAll, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { createRef, useState } from 'react';
import { topModal } from '../../internal/modal';
import { Button } from '../button/Button';
import { DateRangePickerDialog } from '../date-picker/DatePicker';
import { NavigationDrawer } from '../navigation-drawer/NavigationDrawer';
import { NavigationRail } from '../navigation-rail/NavigationRail';
import { SideSheet } from '../side-sheet/SideSheet';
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

test('Esc in a dialog opened from a contained one leaves the contained one open', () => {
  const outer = vi.fn();
  render(<div><Dialog contained open onClose={outer} headline="Outer"><Dialog open onClose={() => {}} headline="Inner"><button type="button">Deep</button></Dialog></Dialog></div>);
  fireEvent.keyDown(screen.getByText('Deep'), { key: 'Escape' });
  expect(outer).not.toHaveBeenCalled();
});

test('a dialog that refuses to close is on top again', () => {
  const App = () => {
    const [asked, ask] = useState(0);
    return <Dialog open onClose={() => ask(asked + 1)} headline="Draft">{asked ? 'Discard changes?' : 'Text'}</Dialog>;
  };
  render(<App />);
  const d = dialog();
  d.open = false; // what Esc does
  expect(topModal()).toBeUndefined();
  fireEvent(d, new Event('close'));
  expect(d.open).toBe(true);
  expect(topModal()).toBe(d);
});

test('autoFocus picks the button, though the dialog was closed as it mounted', () => {
  const at = (open: boolean) => <Dialog open={open} onClose={() => {}} headline="Delete?" actions={<><Button>Delete</Button><Button autoFocus>Keep</Button></>}>Sure?</Dialog>;
  const { rerender } = render(at(false));
  (document.activeElement as HTMLElement).blur();
  rerender(at(true));
  expect(document.activeElement?.textContent).toBe('Keep');
});

test('a scrolling body hands focus to its first control', () => {
  const show = vi.spyOn(HTMLDialogElement.prototype, 'showModal').mockImplementation(function (this: HTMLDialogElement) {
    this.open = true;
    const body = this.querySelector<HTMLElement>('.ydw-dialog-body')!;
    body.tabIndex = -1; // Chrome focuses it as a scroller, which jsdom has no notion of
    body.focus();
  });
  render(<Dialog open onClose={() => {}} headline="Add user"><input aria-label="Name" /></Dialog>);
  expect(document.activeElement).toBe(screen.getByLabelText('Name'));
  show.mockRestore();
});

test('nothing closes a locked dialog', () => {
  const onClose = vi.fn();
  render(<Dialog open locked close="end" onClose={onClose} headline="Deleting">Wait</Dialog>);
  const d = dialog();
  expect(fireEvent(d, new Event('cancel', { cancelable: true }))).toBe(false);
  fireEvent.click(d);
  expect(screen.getByLabelText<HTMLButtonElement>('Close').disabled).toBe(true);
  d.open = false; // a second Esc, which the browser does not let us cancel
  fireEvent(d, new Event('close'));
  expect(d.open).toBe(true);
  expect(onClose).not.toHaveBeenCalled();
});

test('Esc and the scrim leave a locked contained dialog open', () => {
  const onClose = vi.fn();
  render(<div><Dialog contained open locked onClose={onClose} headline="Deleting">Wait</Dialog></div>);
  fireEvent.keyDown(document.body, { key: 'Escape' });
  fireEvent.click(scrim());
  expect(onClose).not.toHaveBeenCalled();
});

test('content that arrives later counts as scrolling', async () => {
  vi.spyOn(Element.prototype, 'scrollHeight', 'get').mockImplementation(function (this: Element) { return this.querySelector('p') ? 900 : 100; });
  vi.spyOn(Element.prototype, 'clientHeight', 'get').mockReturnValue(500);
  const Late = () => {
    const [rows, load] = useState(false);
    return <>{rows && <p>Rows</p>}<button type="button" onClick={() => load(true)}>Load</button></>;
  };
  render(<Dialog open onClose={() => {}} headline="Import"><Late /></Dialog>);
  expect(dialog().dataset.scrolls).toBeUndefined();
  fireEvent.click(screen.getByText('Load'));
  await vi.waitFor(() => expect(dialog().dataset.scrolls).toBeDefined());
  vi.restoreAllMocks();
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

test('takes a name of its own when it shows no headline', () => {
  render(<Dialog open onClose={() => {}} aria-label="Graph" width={640}>Nodes</Dialog>);
  const d = screen.getByRole('dialog', { name: 'Graph' });
  expect(d.style.getPropertyValue('--ydw-dialog-width')).toBe('640px');
});

test('a full-screen dialog marks the current step and keeps its footer', () => {
  render(<Dialog open fullScreen onClose={() => {}} headline="Add" steps={['Kind', 'Details', 'Check']} step={1} footer={<button>Next</button>}>Form</Dialog>);
  const items = [...document.querySelectorAll('.ydw-dialog-steps li')];
  expect(items.map((li) => li.getAttribute('aria-current'))).toEqual([null, 'step', null]);
  expect(items[0].textContent).toContain('done');
  expect(document.querySelector('.ydw-dialog-footer button')?.textContent).toBe('Next');
});

test('a dialog dropped by its parent gives focus back to what opened it', async () => {
  const view = (open: boolean) => <><button>Open</button>{open && <Dialog open onClose={() => {}} headline="Gone"><input name="code" /></Dialog>}</>;
  const { rerender } = render(view(false));
  screen.getByText('Open').focus();
  rerender(view(true));
  (document.activeElement as HTMLElement).blur();
  vi.useFakeTimers();
  rerender(view(false));
  await Promise.resolve();
  expect(document.activeElement).toBe(screen.getByText('Open'));
  const copy = document.querySelector('dialog')!;
  expect(copy.getAttribute('aria-hidden')).toBe('true');
  expect([copy, ...copy.querySelectorAll('*')].filter((el) => el.id || el.hasAttribute('name'))).toEqual([]);
  vi.advanceTimersByTime(500);
  vi.useRealTimers();
  expect(document.querySelector('dialog')).toBeNull();
});

test('closing a dialog opened from inside another leaves the outer one open', () => {
  const outer = vi.fn();
  const inner = vi.fn();
  render(<Dialog open onClose={outer} headline="Outer"><Dialog open onClose={inner} headline="Inner" /></Dialog>);
  const d = document.querySelectorAll('dialog')[1];
  d.open = false; // what Esc does
  fireEvent(d, new Event('close'));
  expect(inner).toHaveBeenCalledOnce();
  expect(outer).not.toHaveBeenCalled();
});

test('close puts a button in the header of a basic dialog, and initialFocus takes focus', () => {
  const field = createRef<HTMLInputElement>();
  const close = vi.fn();
  render(<Dialog open onClose={close} close="end" headline="Delete?" initialFocus={field}><input ref={field} /></Dialog>);
  expect(document.activeElement).toBe(field.current);
  const header = document.querySelector('.ydw-dialog-header')!;
  expect(header.lastElementChild).toBe(screen.getByRole('button', { name: 'Close' }));
  fireEvent.click(header.lastElementChild!);
  expect(close).toHaveBeenCalledOnce();
});

test('a dialog whose parent closes it a moment later does not come back first', () => {
  const onClose = vi.fn();
  render(<Dialog open onClose={onClose} headline="Draft">Text</Dialog>);
  const d = dialog();
  d.open = false; // what Esc does
  fireEvent(d, new Event('close'));
  expect(onClose).toHaveBeenCalledOnce();
  expect(d.open).toBe(false);
});

test.each([false, true])('Esc in a contained dialog is spent there, so a modal around it stays (locked: %s)', (locked) => {
  render(<div><Dialog contained open locked={locked} onClose={() => {}} headline="Inner"><button type="button">Deep</button></Dialog></div>);
  expect(fireEvent.keyDown(screen.getByText('Deep'), { key: 'Escape' })).toBe(false);
});

test('a body that arrives after opening is measured, and a new one starts unscrolled', () => {
  vi.spyOn(Element.prototype, 'scrollHeight', 'get').mockReturnValue(900);
  vi.spyOn(Element.prototype, 'clientHeight', 'get').mockReturnValue(500);
  const at = (body?: string) => <Dialog open onClose={() => {}} headline="Import">{body}</Dialog>;
  const { rerender } = render(at());
  rerender(at('Rows'));
  expect(dialog().dataset.scrolls).toBe('true');
  const body = document.querySelector('.ydw-dialog-body')!;
  body.scrollTop = 50;
  fireEvent.scroll(body);
  expect(dialog().dataset.scrolled).toBe('true');
  rerender(at());
  rerender(at('Others'));
  expect(dialog().dataset.scrolled).toBeUndefined();
  vi.restoreAllMocks();
});

test('a contained dialog puts the scroll back after autoFocus moved it', () => {
  const at = (open: boolean) => <div data-testid="region"><Dialog contained open={open} onClose={() => {}} headline="Note" actions={<Button autoFocus>Keep</Button>} /></div>;
  const { rerender } = render(at(false));
  const region = screen.getByTestId('region');
  const focus = vi.spyOn(HTMLElement.prototype, 'focus').mockImplementation(() => void (region.scrollLeft = 285));
  rerender(at(true));
  expect(focus).toHaveBeenCalled();
  expect(region.scrollLeft).toBe(0);
  focus.mockRestore();
});

test.each([
  ['Dialog', (open: boolean, onClose: () => void) => <Dialog open={open} onClose={onClose} headline="x">x</Dialog>],
  ['SideSheet', (open: boolean, onClose: () => void) => <SideSheet open={open} onClose={onClose} title="x">x</SideSheet>],
  ['NavigationDrawer', (open: boolean, onClose: () => void) => <NavigationDrawer modal open={open} onClose={onClose} aria-label="x">x</NavigationDrawer>],
  ['NavigationRail', (open: boolean, onClose: () => void) => <NavigationRail modal open={open} onClose={onClose} aria-label="x">x</NavigationRail>],
  ['DateRangePickerDialog', (open: boolean, onClose: () => void) => <DateRangePickerDialog open={open} onClose={onClose} onConfirm={() => {}} value={[null, null]} />],
])('%s calls onClose when the browser closes it, not when its parent did', (_, draw) => {
  Element.prototype.scrollIntoView ??= () => {};
  const onClose = vi.fn();
  const { rerender } = render(draw(true, onClose));
  const d = dialog();
  rerender(draw(false, onClose));
  expect(d.open).toBe(false);
  fireEvent(d, new Event('close'));
  expect(onClose).not.toHaveBeenCalled();
  rerender(draw(true, onClose));
  d.open = false; // what Esc does
  fireEvent(d, new Event('close'));
  expect(onClose).toHaveBeenCalledOnce();
});
