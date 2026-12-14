import { useEffect, useRef, type RefObject } from 'react';

/**
 * Opens and closes a <dialog> with `open`: as a modal over the window, or, when `contained`, in place over its nearest positioned ancestor.
 * A contained dialog is not modal, so the caller draws a `Scrim`; while it is open its siblings other than the scrim are inert and Esc closes it.
 */
export function useDialog(ref: RefObject<HTMLElement | null>, open: boolean, contained: boolean | undefined, onClose: (() => void) | undefined) {
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
    const d = ref.current;
    if (!(d instanceof HTMLDialogElement)) return;
    if (open && !d.open) {
      if (contained) d.show();
      else d.showModal();
    }
    if (!open && d.open) d.close();
  });
  useEffect(() => {
    const d = ref.current;
    if (!open || !contained || !d?.parentElement) return;
    const covered = [...d.parentElement.children].filter((el) => el !== d && !el.classList.contains('ydw-scrim') && !el.hasAttribute('inert'));
    for (const el of covered) el.setAttribute('inert', '');
    // show() gives no cancel event on Esc, and a click on the scrim or on plain text moves focus to the body, so listen on the document.
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || d.querySelector(':popover-open')) return;
      if (e.target === document.body || d.contains(e.target as Node)) close.current?.();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      for (const el of covered) el.removeAttribute('inert');
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [ref, open, contained]);
}

export function Scrim({ open, onClick }: { open: boolean; onClick?: () => void }) {
  return <div className="ydw-scrim" data-open={open || undefined} onClick={onClick} aria-hidden="true" />;
}
