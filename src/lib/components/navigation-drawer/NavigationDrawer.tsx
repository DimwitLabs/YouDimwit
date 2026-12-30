import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react';
import { Anchor } from '../../internal/link';
import { cx, useRipple } from '../../internal/interaction';
import { closedByBrowser, modalOpened } from '../../internal/modal';
import './navigation-drawer.css';

export interface NavigationDrawerProps {
  'aria-label': string;
  /** Modal drawers sit over a scrim in a native modal dialog; standard ones sit beside the content. */
  modal?: boolean;
  open?: boolean;
  onClose?: () => void;
  /** A title above the items, such as the product name. */
  headline?: string;
  children: ReactNode;
  className?: string;
}

/** Not recommended in M3 Expressive: use an expanded NavigationRail, which also has a modal form. */
export function NavigationDrawer({ modal, open, onClose, headline, children, className, ...rest }: NavigationDrawerProps) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    if (open) return modalOpened(d);
  }, [open]);

  const body = (
    <>
      {headline && <p className="ydw-drawer-headline">{headline}</p>}
      <nav aria-label={rest['aria-label']} className="ydw-drawer-items">
        {children}
      </nav>
    </>
  );
  if (!modal) return <div className={cx('ydw-drawer', className)}>{body}</div>;
  return (
    <dialog
      ref={ref}
      aria-label={rest['aria-label']}
      className={cx('ydw-drawer ydw-drawer-modal', className)}
      onClose={closedByBrowser(open, onClose)}
      onClick={(e) => e.target === e.currentTarget && onClose?.()}
    >
      {body}
    </dialog>
  );
}

export interface NavigationDrawerItemProps {
  icon?: ReactNode;
  label: string;
  href?: string;
  active?: boolean;
  /** Trailing text such as an unread count. */
  badge?: ReactNode;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
}

export function NavigationDrawerItem({ icon, label, href, active, badge, onClick }: NavigationDrawerItemProps) {
  const ripple = useRipple<HTMLElement>();
  const content = (
    <>
      {ripple.ripples}
      {icon && <span className="ydw-drawer-icon">{icon}</span>}
      <span className="ydw-drawer-label">{label}</span>
      {badge != null && <span className="ydw-drawer-badge">{badge}</span>}
    </>
  );
  const props = {
    className: 'ydw-drawer-item ydw-state ydw-focus',
    'aria-current': active ? ('page' as const) : undefined,
    'data-active': active || undefined,
    onClick,
    onPointerDown: ripple.handlers.onPointerDown,
  };
  return href ? <Anchor href={href} {...props}>{content}</Anchor> : <button type="button" {...props}>{content}</button>;
}

export function NavigationDrawerSection({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section aria-label={label} className="ydw-drawer-section">
      <h2 className="ydw-drawer-headline">{label}</h2>
      {children}
    </section>
  );
}
