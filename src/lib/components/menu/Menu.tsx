import {
  useCallback, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type ReactNode, type RefObject, type ToggleEvent,
} from 'react';
import { cx, useRipple } from '../../internal/interaction';
import { Anchor } from '../../internal/link';
import { useAnchor } from '../../internal/anchor';
import { Icon } from '../icon/Icon';
import './menu.css';

export interface MenuTriggerProps {
  ref: RefObject<HTMLButtonElement | null>;
  popoverTarget: string;
  'aria-haspopup': 'menu';
  'aria-controls': string;
  onKeyDown(e: KeyboardEvent<HTMLElement>): void;
  style: CSSProperties;
}

interface SurfaceProps {
  'aria-label': string;
  children: ReactNode;
  /** Tertiary colours on the container and selected items. */
  vibrant?: boolean;
  /** The pre-Expressive menu: 4dp corners, surface container, 48dp items. Not for new designs. */
  baseline?: boolean;
  className?: string;
}

export interface MenuProps extends SurfaceProps {
  /** Width in px. Unset, a menu is as wide as its items, from 112px to 280px. */
  width?: number;
  /** Above the items, and not one of them: who is signed in. */
  header?: ReactNode;
  /** Below the items: a theme switch. Tab reaches its controls. */
  footer?: ReactNode;
  /** Renders the button that opens the menu; spread the props on a native button. */
  trigger: (props: MenuTriggerProps) => ReactNode;
}

const itemsOf = (menu: HTMLElement) =>
  [...menu.querySelectorAll<HTMLElement>('[role^=menuitem]:not([aria-disabled=true])')].filter((el) => el.closest('[role=menu]') === menu);

const focusEdge = (menu: HTMLElement | null, edge: 'first' | 'last') => {
  const list = menu ? itemsOf(menu) : [];
  (edge === 'first' ? list[0] : list[list.length - 1])?.focus();
};

/** Closes the whole chain of menus an item sits in, not just its own submenu. */
function closeAll(el: HTMLElement) {
  let root = el.closest<HTMLElement>('.ydw-menu');
  for (let up = root?.parentElement?.closest<HTMLElement>('.ydw-menu'); up; up = up.parentElement?.closest<HTMLElement>('.ydw-menu')) root = up;
  root?.hidePopover();
}

function onMenuKey(e: KeyboardEvent<HTMLElement>) {
  const menu = e.currentTarget;
  if ((e.target as HTMLElement).closest('[role=menu]') !== menu) return;
  const list = itemsOf(menu);
  const i = list.indexOf(document.activeElement as HTMLElement);
  const go = (n: number) => {
    e.preventDefault();
    list[(n + list.length) % list.length]?.focus();
  };
  if (e.key === 'ArrowDown') go(i + 1);
  else if (e.key === 'ArrowUp') go(i < 0 ? list.length - 1 : i - 1);
  else if (e.key === 'Home') go(0);
  else if (e.key === 'End') go(list.length - 1);
  else if (e.key === 'Tab') closeAll(menu);
  else if (e.key.length === 1 && /\S/.test(e.key)) {
    const next = [...list.slice(i + 1), ...list.slice(0, i + 1)].find((el) => el.textContent?.trim().toLowerCase().startsWith(e.key.toLowerCase()));
    next?.focus();
  }
}

/** Hovering another item closes a sibling submenu, as on desktop menus. */
function onMenuPointerOver(e: React.PointerEvent<HTMLElement>) {
  const item = (e.target as HTMLElement).closest<HTMLElement>('[role^=menuitem]');
  if (!item || item.closest('[role=menu]') !== e.currentTarget) return;
  for (const sub of e.currentTarget.querySelectorAll<HTMLElement>(':scope .ydw-menu-sub:popover-open')) {
    if (sub.parentElement?.closest('[role=menu]') === e.currentTarget && item.getAttribute('aria-controls') !== sub.id) sub.hidePopover();
  }
}

const surfaceClass = ({ vibrant, baseline, className }: Omit<SurfaceProps, 'children'>) =>
  cx('ydw-menu ydw-popover', vibrant && 'ydw-menu-vibrant', baseline && 'ydw-menu-baseline', className);

export function Menu({ trigger, width, header, footer, children, ...rest }: MenuProps) {
  const framed = !!(header || footer);
  const id = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const framedRef = useRef<HTMLDivElement>(null);
  const menuRef = framed ? framedRef : surfaceRef;
  const focusOnOpen = useRef<'first' | 'last' | null>(null);
  const { triggerStyle, popoverStyle } = useAnchor(triggerRef, surfaceRef);

  const onTriggerKey = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
      focusOnOpen.current = e.key === 'ArrowUp' ? 'last' : 'first';
      if (e.key.startsWith('Arrow')) {
        e.preventDefault();
        surfaceRef.current?.showPopover();
      }
    }
  };

  const onToggle = (e: ToggleEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return; // a submenu's
    const open = e.newState === 'open';
    triggerRef.current?.setAttribute('aria-expanded', String(open));
    if (open && focusOnOpen.current) focusEdge(menuRef.current, focusOnOpen.current);
    if (!open) focusOnOpen.current = null;
  };

  return (
    <>
      {trigger({
        ref: triggerRef,
        popoverTarget: id,
        'aria-haspopup': 'menu',
        'aria-controls': framed ? `${id}-items` : id,
        onKeyDown: onTriggerKey,
        style: triggerStyle,
      })}
      <div
        ref={surfaceRef}
        id={id}
        popover="auto"
        className={cx(surfaceClass(rest), 'ydw-anchored', framed && 'ydw-menu-framed')}
        style={width ? { ...popoverStyle, width, maxWidth: 'calc(100vw - 16px)' } : popoverStyle}
        onToggle={onToggle}
        onBlur={(e) => {
          // Tab may leave a footer's controls. The trigger closes the menu by itself.
          const to = e.relatedTarget;
          if (framed && to && !e.currentTarget.contains(to) && !triggerRef.current?.contains(to)) e.currentTarget.hidePopover();
        }}
        {...(!framed && { role: 'menu', 'aria-label': rest['aria-label'], onKeyDown: onMenuKey, onPointerOver: onMenuPointerOver })}
      >
        {framed ? (
          <>
            {header && <div className="ydw-menu-header">{header}</div>}
            <div
              ref={framedRef}
              id={`${id}-items`}
              role="menu"
              tabIndex={0}
              aria-label={rest['aria-label']}
              className="ydw-menu-items ydw-focus"
              onKeyDown={(e) => e.key !== 'Tab' && onMenuKey(e)}
              onPointerOver={onMenuPointerOver}
            >
              {children}
            </div>
            {footer && <div className="ydw-menu-footer">{footer}</div>}
          </>
        ) : (
          children
        )}
      </div>
    </>
  );
}

export interface ContextMenuProps extends SurfaceProps {
  /** The content the menu acts on; a secondary click, long press, Shift+F10 or the menu key opens the menu there. */
  target: ReactNode;
}

/** A menu that opens at the pointer on a secondary click, for actions on the content it wraps. */
export function ContextMenu({ target, children, ...rest }: ContextMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  const open = (e: MouseEvent<HTMLDivElement>) => {
    const menu = menuRef.current;
    if (!menu) return;
    e.preventDefault();
    const box = e.currentTarget.getBoundingClientRect();
    // Keyboard-opened context menus report 0,0; open them at the content's corner instead.
    const keyboard = e.clientX === 0 && e.clientY === 0;
    menu.style.left = `${keyboard ? box.left : e.clientX}px`;
    menu.style.top = `${keyboard ? box.top : e.clientY}px`;
    menu.showPopover();
    requestAnimationFrame(() => {
      const r = menu.getBoundingClientRect();
      menu.style.left = `${Math.max(8, Math.min(r.left, innerWidth - r.width - 8))}px`;
      menu.style.top = `${Math.max(8, r.bottom > innerHeight - 8 ? r.top - r.height : r.top)}px`;
      focusEdge(menu, 'first');
    });
  };

  return (
    <>
      <div className="ydw-context-target" onContextMenu={open}>
        {target}
      </div>
      <div
        ref={menuRef}
        popover="auto"
        role="menu"
        aria-label={rest['aria-label']}
        className={cx(surfaceClass(rest), 'ydw-context-menu')}
        onKeyDown={onMenuKey}
        onPointerOver={onMenuPointerOver}
      >
        {children}
      </div>
    </>
  );
}

export interface MenuItemProps {
  label: ReactNode;
  icon?: ReactNode;
  /** A second line. */
  supporting?: ReactNode;
  /** A keyboard shortcut or short value at the end. */
  trailingText?: ReactNode;
  /** An icon at the end. */
  trailingIcon?: ReactNode;
  /** A Badge, after the label. */
  badge?: ReactNode;
  /**
   * Defined makes it selectable and shows a check and the selected container.
   * Multi-select (menuitemcheckbox) stays open; with `single` it is a menuitemradio and closes the menu.
   */
  selected?: boolean;
  /** Where a selected item shows its check: in place of the icon, or at the `end` with the icon kept. @default 'start' */
  check?: 'start' | 'end';
  /** With `selected`: one item of the group at a time, like a radio button. */
  single?: boolean;
  disabled?: boolean;
  /** Overrides whether choosing the item closes the menu. */
  keepOpen?: boolean;
  /** `danger` turns the item red, for destructive actions. */
  tone?: 'danger';
  /** Makes the item a link. */
  href?: string;
  target?: string;
  rel?: string;
  download?: string | boolean;
  /** Called when the item is chosen, before the menu closes. */
  onSelect?: () => void;
}

export function MenuItem({ label, icon, supporting, trailingText, trailingIcon, badge, selected, check = 'start', single, disabled, keepOpen, tone, href, target, rel, download, onSelect }: MenuItemProps) {
  const ripple = useRipple<HTMLElement>(disabled);
  const link = !!href && !disabled;
  const Tag = link ? Anchor : 'button';
  const stays = keepOpen ?? (selected !== undefined && !single);
  const select = useCallback(
    (el: HTMLElement) => {
      if (disabled) return;
      onSelect?.();
      if (!stays) closeAll(el);
    },
    [disabled, stays, onSelect],
  );
  return (
    <Tag
      {...(link ? { href, target, rel, download } : { type: 'button' as const })}
      role={selected === undefined ? 'menuitem' : single ? 'menuitemradio' : 'menuitemcheckbox'}
      aria-checked={selected}
      aria-disabled={disabled || undefined}
      tabIndex={-1}
      data-selected={selected || undefined}
      className={cx('ydw-menu-item ydw-state ydw-focus', tone && `ydw-tone-${tone}`)}
      onPointerDown={ripple.handlers.onPointerDown}
      onClick={(e: MouseEvent<HTMLElement>) => select(e.currentTarget)}
    >
      {ripple.ripples}
      {(icon || (selected !== undefined && check === 'start')) && <span className="ydw-menu-icon">{selected && check === 'start' ? <Icon name="check" /> : icon}</span>}
      <span className="ydw-menu-text">
        <span className="ydw-menu-label">{label}</span>
        {supporting && <span className="ydw-menu-supporting">{supporting}</span>}
      </span>
      {badge && <span className="ydw-menu-badge">{badge}</span>}
      {trailingText && <span className="ydw-menu-trailing">{trailingText}</span>}
      {trailingIcon && <span className="ydw-menu-icon">{trailingIcon}</span>}
      {selected && check === 'end' && <span className="ydw-menu-icon"><Icon name="check" /></span>}
    </Tag>
  );
}

export interface SubMenuProps {
  label: ReactNode;
  /** Names the submenu for assistive technology. */
  'aria-label': string;
  icon?: ReactNode;
  disabled?: boolean;
  children: ReactNode;
}

/**
 * An item that opens a submenu beside it, on hover, click, Enter, Space or the right arrow;
 * the left arrow or Esc returns to the parent. Best on large screens.
 */
export function SubMenu({ label, icon, disabled, children, ...rest }: SubMenuProps) {
  const id = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const ripple = useRipple<HTMLButtonElement>(disabled);
  const [open, setOpen] = useState(false);
  const { triggerStyle, popoverStyle } = useAnchor(triggerRef, subRef, 'end', 0);

  const openAndFocus = () => {
    if (disabled) return;
    if (!subRef.current?.matches(':popover-open')) subRef.current?.showPopover();
    focusEdge(subRef.current, 'first');
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        role="menuitem"
        aria-haspopup="menu"
        aria-controls={id}
        aria-expanded={open}
        aria-disabled={disabled || undefined}
        tabIndex={-1}
        className="ydw-menu-item ydw-state ydw-focus"
        style={triggerStyle}
        onPointerDown={ripple.handlers.onPointerDown}
        onPointerEnter={() => !disabled && !subRef.current?.matches(':popover-open') && subRef.current?.showPopover()}
        onClick={openAndFocus}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            openAndFocus();
          }
        }}
      >
        {ripple.ripples}
        {icon && <span className="ydw-menu-icon">{icon}</span>}
        <span className="ydw-menu-text">
          <span className="ydw-menu-label">{label}</span>
        </span>
        <span className="ydw-menu-icon"><Icon name="arrow_right" /></span>
      </button>
      <div
        ref={subRef}
        id={id}
        popover="auto"
        role="menu"
        aria-label={rest['aria-label']}
        className="ydw-menu ydw-menu-sub ydw-popover ydw-anchored"
        style={popoverStyle}
        onToggle={(e) => {
          if (e.target !== e.currentTarget) return;
          setOpen(e.newState === 'open');
          if (e.newState === 'closed' && e.currentTarget.contains(document.activeElement)) triggerRef.current?.focus();
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft' && (e.target as HTMLElement).closest('[role=menu]') === e.currentTarget) {
            e.preventDefault();
            e.currentTarget.hidePopover();
            return;
          }
          onMenuKey(e);
          e.stopPropagation();
        }}
        onPointerOver={(e) => {
          onMenuPointerOver(e);
          e.stopPropagation();
        }}
      >
        {children}
      </div>
    </>
  );
}

/**
 * A group of related items. Groups are split by a gap, with the Expressive segmented corners;
 * `label` shows as a heading above the items.
 */
export function MenuGroup({ children, label }: { children: ReactNode; label?: string }) {
  const id = useId();
  return (
    <div role="group" aria-labelledby={label ? id : undefined} className="ydw-menu-group">
      {label && <div id={id} className="ydw-menu-group-label" aria-hidden="true">{label}</div>}
      {children}
    </div>
  );
}

/** A subtler split than a group gap; use it in scrolling menus and menus under text fields. */
export function MenuDivider() {
  return <div role="separator" className="ydw-menu-divider" />;
}
