import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react';
import { cx, useRipple } from '../../internal/interaction';
import './navigation-rail.css';

export interface NavigationRailProps {
  'aria-label': string;
  /** Expanded rails lay items out horizontally and show section headers. */
  expanded?: boolean;
  /** A modal rail is an expanded rail in a modal dialog over the page; it ignores `expanded`. */
  modal?: boolean;
  open?: boolean;
  onClose?: () => void;
  /** Sits above the items: a menu button to expand, and the page's FAB. */
  header?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function NavigationRail({ expanded, modal, open, onClose, header, children, className, ...rest }: NavigationRailProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const body = (
    <>
      {header && <div className="ydw-rail-header">{header}</div>}
      <nav className="ydw-rail-items" aria-label={rest['aria-label']}>
        {children}
      </nav>
    </>
  );

  if (modal) {
    const onBackdrop = (e: MouseEvent<HTMLDialogElement>) => {
      if (e.target === e.currentTarget) onClose?.();
    };
    return (
      <dialog
        ref={dialog}
        className={cx('ydw-rail ydw-rail-expanded ydw-rail-modal', className)}
        onClose={onClose}
        onClick={onBackdrop}
        aria-label={rest['aria-label']}
      >
        {body}
      </dialog>
    );
  }

  return <div className={cx('ydw-rail', expanded ? 'ydw-rail-expanded' : 'ydw-rail-collapsed', className)}>{body}</div>;
}

export interface NavigationRailItemProps {
  icon: ReactNode;
  label: string;
  href?: string;
  active?: boolean;
  badge?: ReactNode;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
}

export function NavigationRailItem({ icon, label, href, active, badge, onClick }: NavigationRailItemProps) {
  const ripple = useRipple<HTMLElement>();
  const content = (
    <>
      <span className="ydw-rail-indicator ydw-state">
        {ripple.ripples}
        <span className="ydw-rail-icon">{icon}</span>
        <span className="ydw-rail-label ydw-rail-label-inline">{label}</span>
        {badge && <span className="ydw-rail-badge">{badge}</span>}
      </span>
      <span className="ydw-rail-label ydw-rail-label-below" aria-hidden="true">
        {label}
      </span>
    </>
  );
  const props = {
    className: 'ydw-rail-item ydw-focus',
    'aria-current': active ? ('page' as const) : undefined,
    'data-active': active || undefined,
    onClick,
    onPointerDown: ripple.handlers.onPointerDown,
  };
  return href ? (
    <a href={href} {...props}>
      {content}
    </a>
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
