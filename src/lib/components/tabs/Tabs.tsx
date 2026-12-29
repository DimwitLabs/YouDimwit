import { useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cx, useRipple } from '../../internal/interaction';
import { Anchor } from '../../internal/link';
import './tabs.css';

export interface TabItem {
  id: string;
  /** Always required: it is the accessible name even when `iconOnly` hides it. */
  label: string;
  icon?: ReactNode;
  /** A Badge. On primary tabs with icons it overlaps the icon; otherwise it follows the label. */
  badge?: ReactNode;
  /** Makes it a link to another page. Give one to every tab: they are then a navigation landmark, with no panels. */
  href?: string;
}

export interface TabsProps {
  tabs: TabItem[];
  value: string;
  /** Tabs with an `href` may leave it out. */
  onChange?: (id: string) => void;
  /** Secondary tabs sit inside content, below primary tabs or an app bar. @default 'primary' */
  variant?: 'primary' | 'secondary';
  /** Scrollable tabs size to their labels and scroll sideways; fixed tabs share the width equally. */
  scrollable?: boolean;
  /** Scrollable tabs only: starts the first tab at the edge, without M3's 52px indent. */
  flush?: boolean;
  /** Primary tabs only: where an icon sits. @default 'above' */
  iconPosition?: 'above' | 'beside';
  /** Lists the tabs down the side, for the navigation of a wide page. */
  vertical?: boolean;
  /**
   * Fixed tabs only. Stretch (default) shares the full width equally. On wide windows use center or start:
   * every tab takes the widest tab's width and the group sits in the middle or at the leading edge.
   */
  align?: 'stretch' | 'center' | 'start';
  /** Shows only the icons; use globally recognised ones. */
  iconOnly?: boolean;
  'aria-label': string;
  /** Prefix for the tab ids, so panels can point back with `aria-labelledby`. Panels are `${idBase}-panel-${id}`. */
  idBase: string;
  className?: string;
}

const MIN_INDICATOR = 24;

export function Tabs({ tabs, value, onChange, variant = 'primary', scrollable, flush, iconPosition = 'above', vertical, align = 'stretch', iconOnly, idBase, className, ...rest }: TabsProps) {
  const links = tabs.some((t) => t.href);
  const list = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const box = list.current;
    const el = box?.querySelector<HTMLElement>('[aria-selected="true"], [aria-current="page"]');
    if (!box || !el || vertical) return;
    const measure = () => {
      const target = variant === 'primary' ? el.querySelector<HTMLElement>('.ydw-tab-content') ?? el : el;
      const b = box.getBoundingClientRect();
      const r = target.getBoundingClientRect();
      const width = Math.max(MIN_INDICATOR, r.width);
      setIndicator({ left: r.left - b.left + box.scrollLeft + (r.width - width) / 2, width });
    };
    measure();
    if (scrollable) el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    return () => ro.disconnect();
  }, [value, variant, tabs, scrollable, vertical]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = tabs.findIndex((t) => t.id === value);
    const step = getComputedStyle(e.currentTarget).direction === 'rtl' && !vertical ? -1 : 1;
    const [back, on] = vertical ? ['ArrowUp', 'ArrowDown'] : ['ArrowLeft', 'ArrowRight'];
    const next = e.key === on ? i + step : e.key === back ? i - step : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
    if (next == null) return;
    e.preventDefault();
    const t = tabs[(next + tabs.length) % tabs.length];
    onChange?.(t.id);
    list.current?.querySelector<HTMLElement>(`#${CSS.escape(`${idBase}-tab-${t.id}`)}`)?.focus();
  };

  return (
    <div
      ref={list}
      role={links ? 'navigation' : 'tablist'}
      aria-orientation={vertical && !links ? 'vertical' : undefined}
      aria-label={rest['aria-label']}
      className={cx('ydw-tabs', `ydw-tabs-${variant}`, vertical ? 'ydw-tabs-vertical' : scrollable ? 'ydw-tabs-scrollable' : 'ydw-tabs-fixed', flush && 'ydw-tabs-flush', !vertical && !scrollable && align !== 'stretch' && `ydw-tabs-${align}`, iconOnly && 'ydw-tabs-icon-only', className)}
      onKeyDown={links ? undefined : onKey}
    >
      <div className="ydw-tabs-row">
        {tabs.map((t) => (
          <Tab key={t.id} tab={t} idBase={idBase} stacked={variant === 'primary' && !vertical && iconPosition === 'above' && !!t.icon && !iconOnly} iconOnly={!!iconOnly && !!t.icon} selected={t.id === value} onSelect={() => onChange?.(t.id)} />
        ))}
      </div>
      {!vertical && <span className="ydw-tabs-indicator" style={{ translate: `${indicator.left}px 0`, width: indicator.width }} />}
    </div>
  );
}

function Tab({ tab, idBase, stacked, iconOnly, selected, onSelect }: { tab: TabItem; idBase: string; stacked: boolean; iconOnly: boolean; selected: boolean; onSelect: () => void }) {
  const ripple = useRipple<HTMLElement>();
  const badgeOnIcon = stacked || iconOnly;
  const Tag = tab.href ? Anchor : 'button';
  return (
    <Tag
      id={`${idBase}-tab-${tab.id}`}
      {...(tab.href
        ? { href: tab.href, 'aria-current': selected ? ('page' as const) : undefined }
        : { type: 'button' as const, role: 'tab', 'aria-selected': selected, 'aria-controls': `${idBase}-panel-${tab.id}`, tabIndex: selected ? 0 : -1 })}
      className={cx('ydw-tab ydw-state ydw-focus', stacked && 'ydw-tab-stacked')}
      onClick={onSelect}
      onPointerDown={ripple.handlers.onPointerDown}
    >
      {ripple.ripples}
      <span className="ydw-tab-content">
        {tab.icon && (
          <span className="ydw-tab-icon">
            {tab.icon}
            {badgeOnIcon && tab.badge && <span className="ydw-tab-badge-on-icon">{tab.badge}</span>}
          </span>
        )}
        <span className={iconOnly ? 'ydw-visually-hidden' : 'ydw-tab-label'}>{tab.label}</span>
        {!badgeOnIcon && tab.badge && <span className="ydw-tab-badge">{tab.badge}</span>}
      </span>
    </Tag>
  );
}

export function TabPanel({ idBase, id, active, children, className }: { idBase: string; id: string; active: boolean; children: ReactNode; className?: string }) {
  return (
    <div role="tabpanel" id={`${idBase}-panel-${id}`} aria-labelledby={`${idBase}-tab-${id}`} hidden={!active} tabIndex={0} className={cx('ydw-tab-panel', className)}>
      {children}
    </div>
  );
}
