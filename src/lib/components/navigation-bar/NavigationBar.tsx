import type { MouseEvent, ReactNode } from 'react';
import { cx, useRipple } from '../../internal/interaction';
import './navigation-bar.css';

export interface NavigationBarProps {
  'aria-label': string;
  /** Horizontal items put the label beside the icon, for medium-width windows. */
  horizontal?: boolean;
  children: ReactNode;
  className?: string;
}

/** Three to five destinations along the bottom of compact windows. */
export function NavigationBar({ horizontal, children, className, ...rest }: NavigationBarProps) {
  return (
    <nav aria-label={rest['aria-label']} className={cx('ydw-nav-bar', horizontal && 'ydw-nav-bar-horizontal', className)}>
      {children}
    </nav>
  );
}

export interface NavigationBarItemProps {
  icon: ReactNode;
  label: string;
  href?: string;
  active?: boolean;
  badge?: ReactNode;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
}

export function NavigationBarItem({ icon, label, href, active, badge, onClick }: NavigationBarItemProps) {
  const ripple = useRipple<HTMLElement>();
  const content = (
    <>
      <span className="ydw-nav-bar-indicator ydw-state">
        {ripple.ripples}
        <span className="ydw-nav-bar-icon">
          {icon}
          {badge && <span className="ydw-nav-bar-badge">{badge}</span>}
        </span>
        <span className="ydw-nav-bar-label ydw-nav-bar-label-inline">{label}</span>
      </span>
      <span className="ydw-nav-bar-label ydw-nav-bar-label-below">{label}</span>
    </>
  );
  const props = {
    className: 'ydw-nav-bar-item ydw-focus',
    'aria-current': active ? ('page' as const) : undefined,
    'data-active': active || undefined,
    onClick,
    onPointerDown: ripple.handlers.onPointerDown,
  };
  return href ? <a href={href} {...props}>{content}</a> : <button type="button" {...props}>{content}</button>;
}
