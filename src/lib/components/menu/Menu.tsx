import {
  useCallback, useId, useRef, type KeyboardEvent, type ReactNode, type RefObject, type ToggleEvent,
} from 'react';
import { cx, useRipple } from '../../internal/interaction';
import { useAnchor } from '../../internal/anchor';
import { Icon } from '../icon/Icon';
import './menu.css';

export interface MenuTriggerProps {
  ref: RefObject<HTMLButtonElement | null>;
  popoverTarget: string;
  'aria-haspopup': 'menu';
  'aria-controls': string;
  onKeyDown(e: KeyboardEvent<HTMLElement>): void;
  style: React.CSSProperties;
}

export interface MenuProps {
  /** Renders the button that opens the menu; spread the props on a native button. */
  trigger: (props: MenuTriggerProps) => ReactNode;
  'aria-label': string;
  children: ReactNode;
  /** Vibrant menus use tertiary colours on the container. */
  vibrant?: boolean;
  className?: string;
}

const items = (menu: HTMLElement) => [...menu.querySelectorAll<HTMLElement>('[role^=menuitem]:not([aria-disabled=true])')];

export function Menu({ trigger, children, vibrant, className, ...rest }: MenuProps) {
  const id = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const focusOnOpen = useRef<'first' | 'last' | null>(null);
  const { triggerStyle, popoverStyle } = useAnchor(triggerRef, menuRef);

  const onTriggerKey = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
      focusOnOpen.current = e.key === 'ArrowUp' ? 'last' : 'first';
      if (e.key.startsWith('Arrow')) {
        e.preventDefault();
        menuRef.current?.showPopover();
      }
    }
  };

  const onToggle = (e: ToggleEvent<HTMLDivElement>) => {
    const open = e.newState === 'open';
    triggerRef.current?.setAttribute('aria-expanded', String(open));
    if (open && focusOnOpen.current && menuRef.current) {
      const list = items(menuRef.current);
      (focusOnOpen.current === 'first' ? list[0] : list[list.length - 1])?.focus();
    }
    if (!open) focusOnOpen.current = null;
  };

  const onMenuKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const list = items(e.currentTarget);
    const i = list.indexOf(document.activeElement as HTMLElement);
    const go = (n: number) => {
      e.preventDefault();
      list[(n + list.length) % list.length]?.focus();
    };
    if (e.key === 'ArrowDown') go(i + 1);
    else if (e.key === 'ArrowUp') go(i < 0 ? list.length - 1 : i - 1);
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(list.length - 1);
    else if (e.key === 'Tab') e.currentTarget.hidePopover();
    else if (e.key.length === 1 && /\S/.test(e.key)) {
      const next = [...list.slice(i + 1), ...list.slice(0, i + 1)].find((el) => el.textContent?.trim().toLowerCase().startsWith(e.key.toLowerCase()));
      next?.focus();
    }
  };

  return (
    <>
      {trigger({
        ref: triggerRef,
        popoverTarget: id,
        'aria-haspopup': 'menu',
        'aria-controls': id,
        onKeyDown: onTriggerKey,
        style: triggerStyle,
      })}
      <div
        ref={menuRef}
        id={id}
        popover="auto"
        role="menu"
        aria-label={rest['aria-label']}
        className={cx('ydw-menu ydw-popover ydw-anchored', vibrant && 'ydw-menu-vibrant', className)}
        style={popoverStyle}
        onToggle={onToggle}
        onKeyDown={onMenuKey}
      >
        {children}
      </div>
    </>
  );
}

export interface MenuItemProps {
  label: ReactNode;
  icon?: ReactNode;
  supporting?: ReactNode;
  trailingText?: ReactNode;
  /** Defined makes it a checkable item (menuitemcheckbox); shows a check and the selected container. */
  selected?: boolean;
  disabled?: boolean;
  /** Leaves the menu open after selection, for checkable items. */
  keepOpen?: boolean;
  onSelect?: () => void;
}

export function MenuItem({ label, icon, supporting, trailingText, selected, disabled, keepOpen, onSelect }: MenuItemProps) {
  const ripple = useRipple<HTMLButtonElement>(disabled);
  const select = useCallback(
    (el: HTMLElement) => {
      if (disabled) return;
      onSelect?.();
      if (!keepOpen) el.closest<HTMLElement>('[popover]')?.hidePopover();
    },
    [disabled, keepOpen, onSelect],
  );
  return (
    <button
      type="button"
      role={selected === undefined ? 'menuitem' : 'menuitemcheckbox'}
      aria-checked={selected}
      aria-disabled={disabled || undefined}
      tabIndex={-1}
      data-selected={selected || undefined}
      className="ydw-menu-item ydw-state ydw-focus"
      onPointerDown={ripple.handlers.onPointerDown}
      onClick={(e) => select(e.currentTarget)}
    >
      {ripple.ripples}
      {(icon || selected !== undefined) && <span className="ydw-menu-icon">{selected ? <Icon name="check" /> : icon}</span>}
      <span className="ydw-menu-text">
        <span className="ydw-menu-label">{label}</span>
        {supporting && <span className="ydw-menu-supporting">{supporting}</span>}
      </span>
      {trailingText && <span className="ydw-menu-trailing">{trailingText}</span>}
    </button>
  );
}

/** Separates groups of items; groups get the Expressive gap and rounded group corners. */
export function MenuGroup({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <div role="group" aria-label={label} className="ydw-menu-group">
      {children}
    </div>
  );
}
