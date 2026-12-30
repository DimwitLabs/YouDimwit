import { useRef, type MouseEvent, type ReactNode } from 'react';
import { Anchor } from '../../internal/link';
import { cx, useRipple } from '../../internal/interaction';
import { Scrim, useDialog, closedByBrowser } from '../../internal/modal';
import './navigation-rail.css';

export interface NavigationRailProps {
  'aria-label': string;
  /** Expanded rails lay items out horizontally and show section headers. */
  expanded?: boolean;
  /** A modal rail is an expanded rail in a modal dialog over the page; it ignores `expanded`. */
  modal?: boolean;
  /** Modal only. */
  open?: boolean;
  /** Modal only: called for Esc and a press outside. */
  onClose?: () => void;
  /**
   * Modal only: covers its nearest positioned ancestor instead of the whole window, for an app that lives in one region of a larger page.
   * Esc and the scrim still close it, but focus is not trapped.
   */
  contained?: boolean;
  /** The app's logo or name, above everything else. Give a collapsed rail the short form. */
  brand?: ReactNode;
  /** Stays at the foot of the rail, under a line: an account, a status. */
  footer?: ReactNode;
  /** Sits above the items, always top-aligned: a menu button to expand, and the page's FAB (lowered, extended when expanded). */
  header?: ReactNode;
  /** Groups the items at the top (default) or the vertical centre, which is easier to reach on tablets. */
  align?: 'top' | 'center';
  /** For immersive layouts: the standard rail disappears when collapsed and only the menu button brings it back. */
  hideWhenCollapsed?: boolean;
  /** A divider on the edge next to the content, to set the rail apart from content scrolling under it. */
  divider?: boolean;
  children: ReactNode;
  className?: string;
}

export function NavigationRail({ expanded, modal, open, onClose, contained, brand, footer, header, align = 'top', hideWhenCollapsed, divider, children, className, ...rest }: NavigationRailProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  useDialog(dialog, !!(modal && open), contained, onClose);

  const body = (
    <>
      {brand && <div className="ydw-rail-brand">{brand}</div>}
      {header && <div className="ydw-rail-header">{header}</div>}
      <nav className={cx('ydw-rail-items', align === 'center' && 'ydw-rail-items-center')} aria-label={rest['aria-label']}>
        {children}
      </nav>
      {footer && <div className="ydw-rail-footer">{footer}</div>}
    </>
  );

  if (modal) {
    const onBackdrop = (e: MouseEvent<HTMLDialogElement>) => {
      if (!contained && e.target === e.currentTarget) onClose?.();
    };
    return (
      <>
        {contained && <Scrim open={!!open} onClick={onClose} />}
        <dialog
          ref={dialog}
          className={cx('ydw-rail ydw-rail-expanded ydw-rail-modal', contained && 'ydw-rail-contained', className)}
          onClose={closedByBrowser(open, onClose)}
          onClick={onBackdrop}
          aria-label={rest['aria-label']}
        >
          {body}
        </dialog>
      </>
    );
  }

  const hidden = hideWhenCollapsed && !expanded;
  return (
    <div
      className={cx('ydw-rail', expanded ? 'ydw-rail-expanded' : 'ydw-rail-collapsed', hidden && 'ydw-rail-hidden', divider && 'ydw-rail-divider', className)}
      inert={hidden || undefined}
    >
      {body}
    </div>
  );
}

export interface NavigationRailItemProps {
  icon: ReactNode;
  label: string;
  href?: string;
  /** The current page; its icon fills. */
  active?: boolean;
  /** A Badge on the icon. */
  badge?: ReactNode;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  /** The browser's own tooltip, such as a keyboard shortcut. */
  title?: string;
}

export function NavigationRailItem({ icon, label, href, active, badge, onClick, title }: NavigationRailItemProps) {
  const ripple = useRipple<HTMLElement>();
  const content = (
    <>
      <span className="ydw-rail-indicator ydw-state">
        <span className="ydw-rail-pill" />
        {ripple.ripples}
        <span className="ydw-rail-icon">{icon}</span>
        <span className="ydw-rail-label ydw-rail-label-inline">{label}</span>
        {badge && <span className="ydw-rail-badge">{badge}</span>}
      </span>
      <span className="ydw-rail-label ydw-rail-label-below">{label}</span>
    </>
  );
  const props = {
    className: 'ydw-rail-item ydw-focus',
    'aria-current': active ? ('page' as const) : undefined,
    'data-active': active || undefined,
    onClick,
    title,
    onPointerDown: ripple.handlers.onPointerDown,
  };
  return href ? (
    <Anchor href={href} {...props}>
      {content}
    </Anchor>
  ) : (
    <button type="button" {...props}>
      {content}
    </button>
  );
}

/** Only shown in expanded rails; collapsed rails list their items without it. */
export function NavigationRailSection({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="ydw-rail-section" aria-label={label}>
      <h2 className="ydw-rail-section-label">{label}</h2>
      {children}
    </section>
  );
}
