import { useEffect, useId, useRef, type MouseEvent, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import { IconButton } from '../icon-button/IconButton';
import './side-sheet.css';

export interface SideSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  actions?: ReactNode;
  className?: string;
}

/** A modal side sheet: a native modal dialog, so focus, Esc and the back gesture come from the browser. */
export function SideSheet({ open, onClose, title, children, actions, className }: SideSheetProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const onBackdrop = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <dialog ref={ref} className={cx('ydw-side-sheet', className)} aria-labelledby={titleId} onClose={onClose} onClick={onBackdrop}>
      <div className="ydw-side-sheet-head">
        <h2 id={titleId}>{title}</h2>
        <IconButton icon={<Icon name="close" />} aria-label="Close" onClick={onClose} />
      </div>
      <div className="ydw-side-sheet-body">{children}</div>
      {actions && <div className="ydw-side-sheet-actions">{actions}</div>}
    </dialog>
  );
}
