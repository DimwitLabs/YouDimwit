import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import { IconButton } from '../icon-button/IconButton';
import { Scrim, useDialog } from '../../internal/modal';
import './dialog.css';

export interface DialogProps {
  open: boolean;
  /** Called for Esc, the back gesture, a scrim click (unless `persistent`), the close button of full-screen dialogs and the dialog's own buttons. */
  onClose: () => void;
  /** Optional on basic dialogs, but without one the dialog is named by its body text. */
  headline?: string;
  /** Basic dialogs only; centres the headline. */
  icon?: ReactNode;
  children?: ReactNode;
  /**
   * Basic dialogs: buttons, end-aligned, confirming action last. Put autoFocus on the safe one in destructive dialogs.
   * Full-screen dialogs: one text button, such as Save, in the header.
   */
  actions?: ReactNode;
  /** Stacks long button labels vertically; pass the confirming action first. */
  stackedActions?: boolean;
  /**
   * A full-screen dialog under 600px wide, for tasks with several steps or form fields;
   * from 600px it floats like a basic dialog, as M3 adapts it at larger breakpoints.
   */
  fullScreen?: boolean;
  /** Ignores scrim clicks; Esc still closes, as the platform expects. */
  persistent?: boolean;
  /**
   * Centres the dialog over its nearest positioned ancestor instead of the window, for an app that lives in one region of a larger page;
   * a full-screen one fills the region while it is under 600px wide. Esc and the scrim still close it, but focus is not trapped.
   */
  contained?: boolean;
  className?: string;
}

/** An M3 dialog on a native modal <dialog>: focus, Esc, inertness and stacking come from the browser. */
export function Dialog({ open, onClose, headline, icon, children, actions, stackedActions, fullScreen, persistent, contained, className }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const titleId = useId();
  const bodyId = useId();
  const onKeyDown = useDialog(ref, open, contained, onClose);

  useLayoutEffect(() => {
    const region = ref.current?.parentElement;
    if (!region || !contained || !fullScreen) return;
    const ro = new ResizeObserver(() => setNarrow(region.clientWidth < 600));
    ro.observe(region);
    return () => ro.disconnect();
  }, [contained, fullScreen]);

  useEffect(() => {
    const b = body.current;
    if (!open || !b) return;
    const measure = () => setScrolls(b.scrollHeight > b.clientHeight);
    const ro = new ResizeObserver(measure);
    ro.observe(b);
    measure();
    return () => ro.disconnect();
  }, [open]);

  const title = headline && <h1 id={titleId} className="ydw-dialog-headline">{headline}</h1>;

  return (
    <>
      {contained && <Scrim open={open} onClick={persistent ? undefined : onClose} />}
      <dialog
        ref={ref}
        className={cx(
          'ydw-dialog',
          fullScreen && 'ydw-dialog-fullscreen',
          icon && !fullScreen && 'ydw-dialog-has-icon',
          contained && 'ydw-dialog-contained',
          contained && fullScreen && narrow && 'ydw-dialog-fill',
          className,
        )}
        aria-labelledby={headline ? titleId : bodyId}
        aria-describedby={headline && children ? bodyId : undefined}
        data-scrolls={scrolls || undefined}
        onClose={onClose}
        onClick={(e) => {
          if (!persistent && !contained && e.target === e.currentTarget) onClose();
        }}
        onKeyDown={onKeyDown}
      >
        {fullScreen ? (
          <div className="ydw-dialog-header">
            <IconButton icon={<Icon name="close" />} aria-label="Close" onClick={onClose} />
            {title}
            {actions && <div className="ydw-dialog-header-actions">{actions}</div>}
          </div>
        ) : (
          <>
            {icon && <span className="ydw-dialog-icon">{icon}</span>}
            {title}
          </>
        )}
        {children && <div ref={body} id={bodyId} className="ydw-dialog-body">{children}</div>}
        {actions && !fullScreen && <div className={cx('ydw-dialog-actions', stackedActions && 'ydw-dialog-actions-stacked')}>{actions}</div>}
      </dialog>
    </>
  );
}
