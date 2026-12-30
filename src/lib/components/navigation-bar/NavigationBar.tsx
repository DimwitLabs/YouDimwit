import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { Anchor } from '../../internal/link';
import { cx, useRipple } from '../../internal/interaction';
import { useWidthAtLeast } from '../../internal/useWidthAtLeast';
import { breakpoints } from '../../tokens/static';
import './navigation-bar.css';

export interface NavigationBarProps {
  'aria-label': string;
  /**
   * Horizontal items put the label beside the icon and centre the items, for medium windows.
   * Auto: horizontal once the bar itself is at least 600px wide, so it also adapts inside panes.
   */
  horizontal?: boolean | 'auto';
  /** Slides the bar away while scrolling down and back while scrolling up. Leave off when a screen reader is in use. */
  hideOnScroll?: boolean;
  /** The element that scrolls; the window when omitted. */
  scrollTarget?: HTMLElement | null;
  children: ReactNode;
  className?: string;
}

function useHiddenOnScroll(enabled: boolean | undefined, target: HTMLElement | null | undefined) {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    if (!enabled) return setHidden(false);
    const el: HTMLElement | Window = target ?? window;
    const read = () => (target ? target.scrollTop : window.scrollY);
    let last = read();
    const onScroll = () => {
      const y = read();
      if (Math.abs(y - last) < 4) return;
      setHidden(y > last && y > 0);
      last = y;
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [enabled, target]);
  return hidden;
}

/** Three to five destinations along the bottom of compact and medium windows. */
export function NavigationBar({ horizontal: horizontalProp, hideOnScroll, scrollTarget, children, className, ...rest }: NavigationBarProps) {
  const hidden = useHiddenOnScroll(hideOnScroll, scrollTarget);
  const ref = useRef<HTMLElement>(null);
  const wide = useWidthAtLeast(ref, breakpoints.medium);
  const horizontal = horizontalProp === 'auto' ? wide : horizontalProp;
  return (
    <nav
      ref={ref}
      aria-label={rest['aria-label']}
      data-hidden={hidden || undefined}
      className={cx('ydw-nav-bar', horizontal && 'ydw-nav-bar-horizontal', className)}
    >
      {children}
    </nav>
  );
}

export interface NavigationBarItemProps {
  icon: ReactNode;
  label: string;
  href?: string;
  /** The current page; its icon fills. */
  active?: boolean;
  /** A Badge; it overlaps the top end of the icon. */
  badge?: ReactNode;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  /** The browser's own tooltip, such as a keyboard shortcut. */
  title?: string;
}

export function NavigationBarItem({ icon, label, href, active, badge, onClick, title }: NavigationBarItemProps) {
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
    title,
    onPointerDown: ripple.handlers.onPointerDown,
  };
  return href ? <Anchor href={href} {...props}>{content}</Anchor> : <button type="button" {...props}>{content}</button>;
}
