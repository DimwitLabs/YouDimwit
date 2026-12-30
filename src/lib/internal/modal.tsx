import { useEffect, useLayoutEffect, useRef, type RefObject, type SyntheticEvent } from 'react';

/** React passes `close` and `cancel` up through parent components, so a dialog must ignore those of one opened from inside it. */
export const own = (fn: ((e: SyntheticEvent) => void) | undefined) => (e: SyntheticEvent) => {
  if (e.target === e.currentTarget) fn?.(e);
};

/** For `onClose` on a <dialog>: `close` also fires after `open` turned false, when the parent already knows, so only the browser's own closing is passed on. */
export const closedByBrowser = (open: boolean | undefined, onClose: (() => void) | undefined) =>
  own((e) => open && !(e.currentTarget as HTMLDialogElement).open && onClose?.());

let modals: HTMLDialogElement[] = [];
const watchers = new Set<() => void>();
const tell = () => watchers.forEach((watch) => watch());

/** The modal on top. It makes the rest of the page inert, popovers included, so whatever must stay usable has to sit inside it. */
export const topModal = () => modals.findLast((d) => d.isConnected && d.open);

/** Runs `watch` whenever a modal opens or closes; returns the way to stop. */
export function watchModals(watch: () => void) {
  watchers.add(watch);
  return () => void watchers.delete(watch);
}

const raise = (d: HTMLDialogElement) => {
  modals = [...modals.filter((m) => m !== d), d];
  tell();
};

/** Call from an effect once `d` is showing as a modal, and return the result as the effect's cleanup. */
export function modalOpened(d: HTMLDialogElement) {
  raise(d);
  d.addEventListener('close', tell);
  return () => {
    d.removeEventListener('close', tell);
    modals = modals.filter((m) => m !== d);
    tell();
  };
}

const CONTROLS = 'a[href], button:enabled, input:enabled, select:enabled, textarea:enabled, [tabindex]:not([tabindex="-1"])';

/**
 * React's autoFocus runs while the dialog is still closed, so the kit's controls mark themselves with `data-autofocus` for here.
 * Without one, the browser may focus a scrolling body instead of the control inside it. That is right only when no control is in view.
 */
function focusFirst(d: HTMLDialogElement) {
  const wanted = [...d.querySelectorAll<HTMLElement>('[data-autofocus]')].find((el) => el.closest('dialog') === d);
  if (wanted) return wanted.focus();
  const box = document.activeElement;
  if (!(box instanceof HTMLElement) || box === d || !d.contains(box) || box.matches(CONTROLS)) return;
  const first = box.querySelector<HTMLElement>(CONTROLS);
  if (first && first.getBoundingClientRect().bottom <= box.getBoundingClientRect().bottom) first.focus();
}

/** The browser focuses a control as it shows the dialog, and scrolls the region sideways to one that is still sliding in. */
function showInPlace(d: HTMLDialogElement) {
  const at: [Element, number][] = [];
  for (let el = d.parentElement; el; el = el.parentElement) at.push([el, el.scrollLeft]);
  d.show();
  focusFirst(d);
  for (const [el, left] of at) if (el.scrollLeft !== left) el.scrollLeft = left;
}

/**
 * Opens and closes a <dialog> with `open`: as a modal over the window, or, when `contained`, in place over its nearest positioned ancestor.
 * A contained dialog is not modal, so the caller draws a `Scrim`; while it is open its siblings other than the scrim are inert and Esc closes it.
 */
export function useDialog(ref: RefObject<HTMLElement | null>, open: boolean, contained: boolean | undefined, onClose: (() => void) | undefined) {
  const close = useRef(onClose);
  const opener = useRef<Element | null>(null);
  useEffect(() => {
    close.current = onClose;
    const d = ref.current;
    if (!(d instanceof HTMLDialogElement)) return;
    if (open && !d.open) {
      opener.current = document.activeElement;
      if (contained) showInPlace(d);
      else {
        d.showModal();
        raise(d); // again when `onClose` kept it open, as Esc had closed it by then
        focusFirst(d);
      }
    }
    if (!open && d.open) d.close();
  });
  useEffect(() => {
    if (open && !contained && ref.current instanceof HTMLDialogElement) return modalOpened(ref.current);
  }, [ref, open, contained]);
  useLayoutEffect(() => {
    const d = ref.current;
    if (!open || !(d instanceof HTMLDialogElement)) return;
    const parent = d.parentElement;
    return () => {
      // Wait a moment: the effect also ends when `open` turns false, and then the dialog is still there to close itself.
      queueMicrotask(() => {
        if (!d.isConnected && parent) leave(d, parent, contained, opener.current);
      });
    };
  }, [ref, open, contained]);
  useEffect(() => {
    const d = ref.current;
    if (!open || !contained || !d?.parentElement) return;
    const covered = [...d.parentElement.children].filter((el) => el !== d && !el.classList.contains('ydw-scrim') && !el.hasAttribute('inert'));
    for (const el of covered) el.setAttribute('inert', '');
    // show() gives no cancel event on Esc, and a click on the scrim or on plain text moves focus to the body, so listen on the document.
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || d.querySelector(':popover-open') || d.querySelector('dialog[open]')) return;
      if (e.target !== document.body && !d.contains(e.target as Node)) return;
      e.preventDefault(); // or the same press closes a modal around this one
      close.current?.();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      for (const el of covered) el.removeAttribute('inert');
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [ref, open, contained]);
}

/**
 * A parent often drops a dialog instead of closing it (`{item && <Dialog open />}`), which leaves no element to animate and no focus to give back.
 * So a lifeless copy plays the exit, and focus returns to what opened the dialog.
 */
function leave(d: HTMLDialogElement, parent: ParentNode, contained: boolean | undefined, opener: Element | null) {
  if (opener instanceof HTMLElement && opener.isConnected && (!document.activeElement || document.activeElement === document.body)) opener.focus();
  if (!parent.isConnected || typeof matchMedia !== 'function' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ghost = d.cloneNode(true) as HTMLDialogElement;
  const typed = d.querySelectorAll<HTMLInputElement>('input, textarea, select');
  ghost.querySelectorAll<HTMLInputElement>('input, textarea, select').forEach((el, i) => el.type !== 'file' && (el.value = typed[i].value));
  for (const el of [ghost, ...ghost.querySelectorAll('[id], [name]')]) {
    el.removeAttribute('id');
    el.removeAttribute('name');
  }
  // A snackbar may be sitting in the dialog; the real one is on its way back to the page.
  ghost.querySelector('.ydw-snackbar-region')?.remove();
  ghost.removeAttribute('open');
  ghost.setAttribute('aria-hidden', 'true');
  ghost.classList.add('ydw-ghost');
  parent.append(ghost);
  const focused = document.activeElement;
  if (contained) ghost.show();
  else ghost.showModal();
  void ghost.offsetWidth;
  ghost.classList.remove('ydw-ghost');
  ghost.close();
  if (focused instanceof HTMLElement) focused.focus();
  tell(); // the copy went on top of everything
  setTimeout(() => ghost.remove(), 500);
}

export function Scrim({ open, onClick }: { open: boolean; onClick?: () => void }) {
  return <div className="ydw-scrim" data-open={open || undefined} onClick={onClick} aria-hidden="true" />;
}
