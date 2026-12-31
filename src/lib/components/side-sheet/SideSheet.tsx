import { useEffect, useId, useRef, type MouseEvent, type ReactNode } from 'react';
import { ButtonVariantContext } from '../../internal/buttonVariant';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import { IconButton } from '../icon-button/IconButton';
import { breakpoints } from '../../tokens/static';
import { Scrim, useDialog, closedByBrowser } from '../../internal/modal';
import { useWidthAtLeast } from '../../internal/useWidthAtLeast';
import './side-sheet.css';

export interface SideSheetProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  /** A second, quieter line under the title. */
  subtitle?: ReactNode;
  /** Icon buttons before the close button, such as an export. */
  headerActions?: ReactNode;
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
export function SideSheet({ open, onClose, title, subtitle, headerActions, children, actions, modal: modalProp = true, contained, onBack, detached, className }: SideSheetProps) {
  const auto = modalProp === 'auto';
  const ref = useRef<HTMLDialogElement>(null);
  const wide = useWidthAtLeast(ref, breakpoints.expanded, { parent: true, hysteresis: 16 });
  const modal = auto ? !wide : modalProp;
  const titleId = useId();

  useDialog(ref, open && modal, contained, onClose);

  // A phone lays its keyboard over the page without resizing it, so the sheet follows the area still in view.
  useEffect(() => {
    const area = window.visualViewport;
    const sheet = ref.current;
    if (!open || !modal || !area || !sheet) return;
    const page = window.scrollY;
    const fit = () => {
      const zoomed = Math.abs(area.scale - 1) > 0.01;
      // More than a browser's own bars take. Focus alone does not tell: Android can put its keyboard away and leave the field focused.
      sheet.toggleAttribute('data-keyboard', !zoomed && window.innerHeight - area.height > 150);
      if (contained) return;
      sheet.style.setProperty('--ydw-visible-top', zoomed ? null : `${area.offsetTop}px`);
      sheet.style.setProperty('--ydw-visible-height', zoomed ? null : `${area.height}px`);
      // iOS moves the page to show the caret, and leaves it there. Put it back, and scroll the sheet by as much instead.
      const moved = area.offsetTop && !zoomed ? window.scrollY - page : 0;
      if (moved > 0) {
        sheet.querySelector('.ydw-side-sheet-body')!.scrollTop += moved;
        window.scrollTo({ top: page, behavior: 'instant' });
      }
    };
    fit();
    area.addEventListener('resize', fit);
    area.addEventListener('scroll', fit);
    return () => {
      area.removeEventListener('resize', fit);
      area.removeEventListener('scroll', fit);
    };
  }, [open, modal, contained]);

  const content = (
    <ButtonVariantContext value="filled">
      <div className={cx('ydw-side-sheet-head', onBack && 'ydw-side-sheet-head-back')}>
        {onBack && <IconButton icon={<Icon name="arrow_back" />} aria-label="Back" onClick={onBack} />}
        <div className="ydw-side-sheet-title">
          <h2 id={titleId}>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
        {headerActions && <div className="ydw-side-sheet-header-actions">{headerActions}</div>}
        <IconButton icon={<Icon name="close" />} aria-label="Close" onClick={onClose} />
      </div>
      <div className="ydw-side-sheet-body">{children}</div>
      {actions && <div className="ydw-side-sheet-actions">{actions}</div>}
    </ButtonVariantContext>
  );

  if (!modal)
    return (
      <aside ref={ref} className={cx('ydw-side-sheet-standard', className)} aria-labelledby={titleId} data-open={open || undefined} inert={!open || undefined}>
        <div className="ydw-side-sheet-panel">{content}</div>
      </aside>
    );

  const onBackdrop = (e: MouseEvent<HTMLDialogElement>) => {
    if (!contained && e.target === e.currentTarget) onClose();
  };

  return (
    <>
      {contained && <Scrim open={open} onClick={onClose} />}
      <dialog
        ref={ref}
        className={cx('ydw-side-sheet', detached && 'ydw-side-sheet-detached', contained && 'ydw-side-sheet-contained', className)}
        aria-labelledby={titleId}
        onClose={closedByBrowser(open, onClose)}
        onClick={onBackdrop}
      >
        {content}
      </dialog>
    </>
  );
}
