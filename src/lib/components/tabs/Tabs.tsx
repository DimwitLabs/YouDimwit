import { useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cx, useRipple } from '../../internal/interaction';
import './tabs.css';

export interface TabItem {
  id: string;
  label: string;
  icon?: ReactNode;
  badge?: ReactNode;
}

export interface TabsProps {
  tabs: TabItem[];
  value: string;
  onChange: (id: string) => void;
  /** Secondary tabs sit inside content, below primary tabs or an app bar. */
  variant?: 'primary' | 'secondary';
  'aria-label': string;
  /** Prefix for the tab ids, so panels can point back with `aria-labelledby`. Panels are `${idBase}-panel-${id}`. */
  idBase: string;
  className?: string;
}

export function Tabs({ tabs, value, onChange, variant = 'primary', idBase, className, ...rest }: TabsProps) {
  const list = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const measure = () => {
      const el = list.current?.querySelector<HTMLElement>(`[aria-selected="true"]`);
      if (!el) return;
      const target = variant === 'primary' ? el.querySelector<HTMLElement>('.ydw-tab-content') ?? el : el;
      const box = list.current!.getBoundingClientRect();
      const r = target.getBoundingClientRect();
      setIndicator({ left: r.left - box.left + list.current!.scrollLeft, width: r.width });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (list.current) ro.observe(list.current);
    return () => ro.disconnect();
  }, [value, variant, tabs]);

  const onKey = (e: KeyboardEvent) => {
    const i = tabs.findIndex((t) => t.id === value);
    const next = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
    if (next == null) return;
    e.preventDefault();
    const t = tabs[(next + tabs.length) % tabs.length];
    onChange(t.id);
    list.current?.querySelector<HTMLElement>(`#${CSS.escape(`${idBase}-tab-${t.id}`)}`)?.focus();
  };

  return (
    <div ref={list} role="tablist" aria-label={rest['aria-label']} className={cx('ydw-tabs', `ydw-tabs-${variant}`, className)} onKeyDown={onKey}>
      {tabs.map((t) => (
        <Tab key={t.id} tab={t} idBase={idBase} selected={t.id === value} onSelect={() => onChange(t.id)} />
      ))}
      <span className="ydw-tabs-indicator" style={{ translate: `${indicator.left}px 0`, width: indicator.width }} />
    </div>
  );
}

function Tab({ tab, idBase, selected, onSelect }: { tab: TabItem; idBase: string; selected: boolean; onSelect: () => void }) {
  const ripple = useRipple<HTMLButtonElement>();
  return (
    <button
      type="button"
      role="tab"
      id={`${idBase}-tab-${tab.id}`}
      aria-selected={selected}
      aria-controls={`${idBase}-panel-${tab.id}`}
      tabIndex={selected ? 0 : -1}
      className={cx('ydw-tab ydw-state ydw-focus', tab.icon && 'ydw-tab-has-icon')}
      onClick={onSelect}
      onPointerDown={ripple.handlers.onPointerDown}
    >
      {ripple.ripples}
      <span className="ydw-tab-content">
        {tab.icon && <span className="ydw-tab-icon">{tab.icon}{tab.badge}</span>}
        <span className="ydw-tab-label">{tab.label}</span>
      </span>
    </button>
  );
}

export function TabPanel({ idBase, id, active, children }: { idBase: string; id: string; active: boolean; children: ReactNode }) {
  return (
    <div role="tabpanel" id={`${idBase}-panel-${id}`} aria-labelledby={`${idBase}-tab-${id}`} hidden={!active} tabIndex={0} className="ydw-tab-panel">
      {children}
    </div>
  );
}
