import { useEffect, useId, useRef, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import './dialog.css';

export interface DialogProps {
  open: boolean;
  /** Called for Esc, the back gesture, a scrim click (unless `persistent`) and the dialog's own buttons. */
  onClose: () => void;
  headline: string;
  icon?: ReactNode;
  children?: ReactNode;
  /** Buttons, end-aligned. Put autoFocus on the safe one in destructive dialogs. */
  actions?: ReactNode;
  /** Ignores scrim clicks; Esc still closes, as the platform expects. */
  persistent?: boolean;
  className?: string;
}

/** A basic M3 dialog on a native modal <dialog>: focus, Esc and inertness come from the browser. */
export function Dialog({ open, onClose, headline, icon, children, actions, persistent, className }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const bodyId = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={cx('ydw-dialog', icon && 'ydw-dialog-has-icon', className)}
      aria-labelledby={titleId}
      aria-describedby={children ? bodyId : undefined}
      onClose={onClose}
      onClick={(e) => {
        if (!persistent && e.target === e.currentTarget) onClose();
      }}
    >
      {icon && <span className="ydw-dialog-icon">{icon}</span>}
      <h1 id={titleId} className="ydw-dialog-headline">{headline}</h1>
      {children && <div id={bodyId} className="ydw-dialog-body">{children}</div>}
      {actions && <div className="ydw-dialog-actions">{actions}</div>}
    </dialog>
  );
}
