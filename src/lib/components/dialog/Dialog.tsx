import { useEffect, useId, useReducer, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { ButtonVariantContext } from '../../internal/buttonVariant';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import { IconButton } from '../icon-button/IconButton';
import { Scrim, useDialog, closedByBrowser, own } from '../../internal/modal';
import { useWidthAtLeast } from '../../internal/useWidthAtLeast';
import { breakpoints } from '../../tokens/static';
import { Stepper } from '../stepper/Stepper';
import './dialog.css';

export interface DialogProps {
  open: boolean;
  /** Called for Esc, the back gesture, a scrim click (unless `persistent`), the close button of full-screen dialogs and the dialog's own buttons. */
  onClose: () => void;
  /** Optional on basic dialogs, but without one the dialog is named by its body text. */
  headline?: string;
  /** Names a dialog that shows no headline. */
  'aria-label'?: string;
  /** Width in px, never wider than the window. Unset, a basic dialog is as wide as its content, up to 560px. */
  width?: number;
  /** Centres the headline of a basic dialog; sits before it in a full-screen one. */
  icon?: ReactNode;
  /** `danger` turns the icon red. Give the confirming button `tone="danger"` too. */
  tone?: 'danger';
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
  /** Full-screen dialogs only: a row of buttons that stays at the bottom while the body scrolls, confirming action last. Give one `marginInlineEnd: 'auto'` to set it apart at the start. */
  footer?: ReactNode;
  /** Full-screen dialogs only: the names of the steps, numbered under the header. Under 600px wide only the current one shows its name. */
  steps?: string[];
  /** The current step, counted from 0. @default 0 */
  step?: number;
  /** Lets a person go back by pressing a finished step. */
  onStep?: (step: number) => void;
  /**
   * Which end of the header the close button sits at. Full-screen dialogs have it at the start.
   * On a basic dialog it adds one, and the icon, headline and button then share a line. @default 'start' on full-screen dialogs, none on basic ones
   */
  close?: 'start' | 'end';
  /** What takes focus when the dialog opens. Unset, it is the `Button` or `TextField` with autoFocus, or else the first control in view. */
  initialFocus?: RefObject<HTMLElement | null>;
  /** Ignores scrim clicks; Esc still closes, as the platform expects. */
  persistent?: boolean;
  /** Esc, the back gesture, the scrim and the close button do nothing. Only for while something runs, such as a delete: a person has no other way out. */
  locked?: boolean;
  /**
   * Centres the dialog over its nearest positioned ancestor instead of the window, for an app that lives in one region of a larger page;
   * a full-screen one fills the region while it is under 600px wide. Esc and the scrim still close it, but focus is not trapped.
   */
  contained?: boolean;
  className?: string;
}

/**
 * An M3 dialog on a native modal <dialog>: focus, Esc, inertness and stacking come from the browser.
 * Unless `contained`: then Esc comes from a document listener and inertness from `useDialog`.
 */
export function Dialog({ open, onClose, headline, icon, children, actions, stackedActions, fullScreen, footer, steps, step = 0, onStep, tone, close, initialFocus, persistent, locked, contained, width, className, 'aria-label': label }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const titleId = useId();
  const bodyId = useId();
  const [, redraw] = useReducer((n: number) => n + 1, 0);
  useDialog(ref, open, contained, locked ? undefined : onClose);
  useEffect(() => {
    if (open) initialFocus?.current?.focus();
  }, [open]);

  const narrow = !useWidthAtLeast(ref, breakpoints.medium, { parent: true });

  useEffect(() => {
    const b = body.current;
    if (!open || !b) return;
    const measure = () => {
      setScrolls(b.scrollHeight > b.clientHeight);
      setScrolled(b.scrollTop > 0);
    };
    const ro = new ResizeObserver(measure);
    // The body's own box stops growing at its limit, so what is inside it is watched too.
    const watch = () => {
      ro.disconnect();
      for (const el of [b, ...b.children]) ro.observe(el);
      measure();
    };
    const added = new MutationObserver(watch);
    added.observe(b, { childList: true });
    watch();
    return () => {
      added.disconnect();
      ro.disconnect();
    };
  }, [open, !!children]);

  const closeButton = <IconButton icon={<Icon name="close" />} aria-label="Close" onClick={onClose} disabled={locked} />;
  const title = headline && <h1 id={titleId} className="ydw-dialog-headline">{headline}</h1>;

  return (
    <>
      {contained && <Scrim open={open} onClick={persistent || locked ? undefined : onClose} />}
      <dialog
        ref={ref}
        className={cx(
          'ydw-dialog',
          fullScreen && 'ydw-dialog-fullscreen',
          icon && !fullScreen && !close && 'ydw-dialog-has-icon',
          tone && `ydw-dialog-${tone}`,
          contained && 'ydw-dialog-contained',
          contained && fullScreen && narrow && 'ydw-dialog-fill',
          className,
        )}
        style={width ? ({ '--ydw-dialog-width': `${width}px` } as CSSProperties) : undefined}
        // Refuses a second Esc too, where the browser knows it; onCancel and onClose cover the rest.
        closedby={locked ? 'none' : undefined}
        aria-label={label}
        aria-labelledby={label ? undefined : headline ? titleId : bodyId}
        aria-describedby={(headline || label) && children ? bodyId : undefined}
        data-scrolls={scrolls || undefined}
        data-scrolled={(scrolls && scrolled) || undefined}
        onCancel={own((e) => locked && e.preventDefault())}
        // A browser can close a locked one on a second Esc whatever we say, and drawing again reopens it.
        onClose={closedByBrowser(open, locked ? redraw : onClose)}
        onClick={(e) => {
          if (!persistent && !locked && !contained && e.target === e.currentTarget) onClose();
        }}
      >
        {/* Opened from a Banner, it must not take on the banner's buttons. */}
        <ButtonVariantContext value="filled">
          {fullScreen || close ? (
            <div className={cx('ydw-dialog-header', close === 'end' && 'ydw-dialog-header-end')}>
              {close !== 'end' && closeButton}
              {icon && <span className="ydw-dialog-header-icon">{icon}</span>}
              {title}
              {fullScreen && actions && <div className="ydw-dialog-header-actions">{actions}</div>}
              {close === 'end' && closeButton}
            </div>
          ) : (
            <>
              {icon && <span className="ydw-dialog-icon">{icon}</span>}
              {title}
            </>
          )}
          {fullScreen && steps && (
            <Stepper steps={steps} step={step} onStep={onStep} className="ydw-dialog-steps" />
          )}
          {children && <div ref={body} id={bodyId} className="ydw-dialog-body" onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 0)}>{children}</div>}
          {actions && !fullScreen && <div className={cx('ydw-dialog-actions', stackedActions && 'ydw-dialog-actions-stacked')}>{actions}</div>}
          {fullScreen && footer && <div className="ydw-dialog-footer">{footer}</div>}
        </ButtonVariantContext>
      </dialog>
    </>
  );
}
