import { useEffect, useLayoutEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import './toolbar.css';

export interface ToolbarProps {
  'aria-label': string;
  /** Docked toolbars span the bottom edge and replace the bottom app bar; floating ones are pills over content. @default 'floating' */
  type?: 'docked' | 'floating';
  /** Vibrant uses primary container, for toolbars that should draw the eye or signal a mode such as editing. */
  vibrant?: boolean;
  /** Floating only, for medium windows and up; keep to narrow or default icon buttons. */
  vertical?: boolean;
  /** Floating only: a FAB beside the toolbar. Use a secondary-container FAB with standard colours and tertiary-container with vibrant. */
  fab?: ReactNode;
  /** Floating with a FAB only: false collapses the toolbar away, leaving the FAB. @default true */
  expanded?: boolean;
  /** Slides the toolbar off the bottom edge while scrolling down and back while scrolling up. */
  hideOnScroll?: boolean;
  /** The element that scrolls; the window when omitted. */
  scrollTarget?: HTMLElement | null;
  children: ReactNode;
  className?: string;
}

const FOCUSABLE = 'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled)';
const isTextEntry = (el: Element) => el.matches('input, textarea, select');
/** Skips the items of menus opened from the toolbar. */
const controls = (bar: HTMLElement | null) => [...(bar?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])].filter((el) => !el.closest('[popover]'));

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

/** A `role="toolbar"` with one tab stop: arrow keys, Home and End move between its controls. */
export function Toolbar({ type = 'floating', vibrant, vertical, fab, expanded = true, hideOnScroll, scrollTarget, children, className, ...rest }: ToolbarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const current = useRef(0);
  const hidden = useHiddenOnScroll(hideOnScroll, scrollTarget);
  const collapsed = !!fab && !expanded;

  useLayoutEffect(() => {
    const items = controls(ref.current);
    current.current = Math.min(current.current, items.length - 1);
    items.forEach((el, i) => (el.tabIndex = i === current.current ? 0 : -1));
  });

  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    const items = controls(e.currentTarget);
    const i = items.indexOf(e.target as HTMLElement);
    if (i < 0) return;
    items[current.current]?.setAttribute('tabindex', '-1');
    e.target.tabIndex = 0;
    current.current = i;
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const prev = vertical ? 'ArrowUp' : 'ArrowLeft';
    const next = vertical ? 'ArrowDown' : 'ArrowRight';
    if (![prev, next, 'Home', 'End'].includes(e.key) || isTextEntry(e.target as Element) || (e.target as Element).closest('[popover]')) return;
    const items = controls(e.currentTarget);
    const rtl = !vertical && getComputedStyle(e.currentTarget).direction === 'rtl';
    const step = (e.key === next) !== rtl ? 1 : -1;
    const i = items.indexOf(document.activeElement as HTMLElement);
    const to = e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : (i + step + items.length) % items.length;
    e.preventDefault();
    items[to]?.focus();
  };

  const bar = (
    <div
      ref={ref}
      role="toolbar"
      aria-label={rest['aria-label']}
      aria-orientation={vertical ? 'vertical' : 'horizontal'}
      inert={collapsed || undefined}
      data-collapsed={collapsed || undefined}
      data-hidden={(hidden && !fab) || undefined}
      className={cx('ydw-toolbar', `ydw-toolbar-${type}`, vibrant && 'ydw-toolbar-vibrant', vertical && 'ydw-toolbar-vertical', !fab && className)}
      onFocus={onFocus}
      onKeyDown={onKey}
    >
      {children}
    </div>
  );
  if (!fab) return bar;
  return (
    <div data-hidden={hidden || undefined} className={cx('ydw-toolbar-with-fab', vertical && 'ydw-toolbar-vertical', className)}>
      {bar}
      {fab}
    </div>
  );
}
