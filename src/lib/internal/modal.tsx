import { useEffect, type KeyboardEvent, type RefObject } from 'react';

/**
 * Opens and closes a <dialog> with `open`: as a modal over the window, or, when `contained`, in place over its nearest positioned ancestor.
 * A contained dialog is not modal, so the caller draws a `Scrim` and passes `onKeyDown` for Esc; its siblings other than the scrim are inert while it is open.
 */
export function useDialog(ref: RefObject<HTMLElement | null>, open: boolean, contained: boolean | undefined, onClose: (() => void) | undefined) {
  useEffect(() => {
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
    return () => {
      for (const el of covered) el.removeAttribute('inert');
    };
  }, [ref, open, contained]);
  // A dialog opened with show() gets no cancel event from Esc.
  return (e: KeyboardEvent) => {
    if (!contained || e.key !== 'Escape' || e.currentTarget.querySelector(':popover-open')) return;
    onClose?.();
  };
}

export function Scrim({ open, onClick }: { open: boolean; onClick?: () => void }) {
  return <div className="ydw-scrim" data-open={open || undefined} onClick={onClick} aria-hidden="true" />;
}
