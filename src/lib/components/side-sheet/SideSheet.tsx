import { useId, useLayoutEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import { IconButton } from '../icon-button/IconButton';
import { breakpoints } from '../../tokens/static';
import { Scrim, useDialog } from '../../internal/modal';
import './side-sheet.css';

export interface SideSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  /** Buttons at the bottom, start-aligned, above a divider. */
  actions?: ReactNode;
  /**
   * Modal (default): a native modal dialog over a scrim, for compact windows.
   * Standard (false): sits beside the content and leaves it usable; place it at the end of a flex row.
   * Auto: modal while the row it sits in is narrower than the expanded breakpoint (840px), standard from it, as M3 recommends.
   * It measures the row, not the window, so it also adapts inside a pane.
   */
  modal?: boolean | 'auto';
  /**
   * Modal only: covers its nearest positioned ancestor instead of the whole window, for a sheet over one region of a larger page.
   * Esc and the scrim still close it, but focus is not trapped.
   */
  contained?: boolean;
  /** Shows a back button before the title, for a sheet with more than one level. */
  onBack?: () => void;
  /** Modal only: insets the sheet 16px from the window edges, with all corners rounded. */
  detached?: boolean;
  className?: string;
}

/** An M3 side sheet on the trailing edge (the left edge in right-to-left layouts). */
export function SideSheet({ open, onClose, title, children, actions, modal: modalProp = true, contained, onBack, detached, className }: SideSheetProps) {
  const auto = modalProp === 'auto';
  const [wide, setWide] = useState(() => typeof innerWidth === 'number' && innerWidth >= breakpoints.expanded);
  const modal = auto ? !wide : modalProp;
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const row = ref.current?.parentElement;
    if (!row || !auto) return;
    const ro = new ResizeObserver(() => setWide(row.clientWidth >= breakpoints.expanded));
    ro.observe(row);
    return () => ro.disconnect();
  }, [auto]);

  const onKeyDown = useDialog(ref, open && modal, contained, onClose);

  const content = (
    <>
      <div className={cx('ydw-side-sheet-head', onBack && 'ydw-side-sheet-head-back')}>
        {onBack && <IconButton icon={<Icon name="arrow_back" />} aria-label="Back" onClick={onBack} />}
        <h2 id={titleId}>{title}</h2>
        <IconButton icon={<Icon name="close" />} aria-label="Close" onClick={onClose} />
      </div>
      <div className="ydw-side-sheet-body">{children}</div>
      {actions && <div className="ydw-side-sheet-actions">{actions}</div>}
    </>
  );

  if (!modal)
    return (
      <aside ref={ref} className={cx('ydw-side-sheet-standard', className)} aria-labelledby={titleId} data-open={open || undefined} inert={!open || undefined}>
        <div className="ydw-side-sheet-panel">{content}</div>
      </aside>
    );

  const onBackdrop = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <>
      {contained && <Scrim open={open} onClick={onClose} />}
      <dialog
        ref={ref}
        className={cx('ydw-side-sheet', detached && 'ydw-side-sheet-detached', contained && 'ydw-side-sheet-contained', className)}
        aria-labelledby={titleId}
        onClose={onClose}
        onClick={onBackdrop}
        onKeyDown={onKeyDown}
      >
        {content}
      </dialog>
    </>
  );
}
