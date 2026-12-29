import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cx, useRipple } from '../../internal/interaction';
import type { FabColor, FabSize } from '../fab/Fab';
import { Icon } from '../icon/Icon';
import './fab-menu.css';

export interface FabMenuItem {
  icon: ReactNode;
  label: string;
  onClick?: () => void;
}

export interface FabMenuProps {
  icon: ReactNode;
  'aria-label': string;
  /** Two to six closely related actions. */
  items: FabMenuItem[];
  /** The FAB's colour; the menu uses the matching primary, secondary or tertiary set. @default 'primary-container' */
  color?: FabColor;
  /** The FAB's size; whatever the size, it becomes a 56px close button anchored at its top trailing corner. @default 's' */
  size?: FabSize;
  className?: string;
}

/**
 * A FAB that opens into two to six related actions, as a menu-button: arrow
 * keys move through the items, Esc and Tab close it. The FAB morphs into a
 * round close button and the items spring out of its top trailing corner.
 */
export function FabMenu({ icon, items, color = 'primary-container', size = 's', className, ...rest }: FabMenuProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const focusOnOpen = useRef<'first' | 'last' | null>(null);
  const ripple = useRipple<HTMLButtonElement>();
  const set = color.replace('-container', '');

  const menuItems = () => [...(root.current?.querySelectorAll<HTMLElement>('[role=menuitem]') ?? [])];

  useEffect(() => {
    if (!open) return;
    const list = menuItems();
    if (focusOnOpen.current) list[focusOnOpen.current === 'first' ? 0 : list.length - 1]?.focus();
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  const close = () => {
    setOpen(false);
    toggle.current?.focus();
  };

  const onMenuKey = (e: KeyboardEvent<HTMLElement>) => {
    const list = menuItems();
    const i = list.indexOf(document.activeElement as HTMLElement);
    const go = (n: number) => {
      e.preventDefault();
      list[(n + list.length) % list.length]?.focus();
    };
    if (e.key === 'ArrowDown') go(i + 1);
    else if (e.key === 'ArrowUp') go(i < 0 ? list.length - 1 : i - 1);
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(list.length - 1);
    else if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'Tab') setOpen(false);
  };

  return (
    <div
      ref={root}
      className={cx('ydw-fab-menu', `ydw-fab-menu-${set}`, `ydw-fab-menu-${size}`, color.endsWith('-container') && 'ydw-fab-menu-from-container', className)}
      data-open={open || undefined}
      onKeyDown={open ? onMenuKey : undefined}
    >
      <div id={id} role="menu" aria-label={rest['aria-label']} className="ydw-fab-menu-items">
        {items.map((item, i) => (
          <FabMenuButton
            key={item.label}
            item={item}
            order={open ? items.length - 1 - i : i}
            onDone={() => {
              close();
              item.onClick?.();
            }}
          />
        ))}
      </div>
      <button
        ref={toggle}
        type="button"
        className="ydw-fab-menu-toggle ydw-state ydw-focus"
        aria-label={rest['aria-label']}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={id}
        onPointerDown={(e) => {
          focusOnOpen.current = null;
          ripple.handlers.onPointerDown(e);
        }}
        onKeyDown={(e) => {
          if (open) return;
          if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') focusOnOpen.current = 'first';
          if (e.key === 'ArrowUp') focusOnOpen.current = 'last';
          if (e.key.startsWith('Arrow')) {
            e.preventDefault();
            setOpen(true);
          }
        }}
        onClick={() => setOpen((o) => !o)}
      >
        {ripple.ripples}
        <span className="ydw-fab-menu-toggle-icon">{icon}</span>
        <Icon name="close" className="ydw-fab-menu-close-icon" />
      </button>
    </div>
  );
}

function FabMenuButton({ item, order, onDone }: { item: FabMenuItem; order: number; onDone: () => void }) {
  const ripple = useRipple<HTMLButtonElement>();
  return (
    <button
      type="button"
      role="menuitem"
      tabIndex={-1}
      className="ydw-fab-menu-item ydw-state ydw-focus"
      style={{ ['--i' as string]: order }}
      onPointerDown={ripple.handlers.onPointerDown}
      onClick={onDone}
    >
      {ripple.ripples}
      {item.icon}
      <span>{item.label}</span>
    </button>
  );
}
