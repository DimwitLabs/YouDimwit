import { useEffect, type KeyboardEvent, type RefObject } from 'react';

/**
 * Opens and closes a <dialog> with `open`: as a modal over the window, or, when `contained`, in place over its nearest positioned ancestor.
 * A contained dialog is not modal, so the caller draws a `Scrim` and passes `onKeyDown` for Esc.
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
  // A dialog opened with show() gets no cancel event from Esc.
  return (e: KeyboardEvent) => {
    if (contained && e.key === 'Escape') onClose?.();
  };
}

export function Scrim({ open, onClick }: { open: boolean; onClick?: () => void }) {
  return <div className="ydw-scrim" data-open={open || undefined} onClick={onClick} aria-hidden="true" />;
}
