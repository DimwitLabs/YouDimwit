import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { cx, useRipple } from '../../internal/interaction';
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
  items: FabMenuItem[];
  color?: 'primary' | 'secondary' | 'tertiary';
  className?: string;
}

/**
 * A FAB that opens into two to six related actions. The FAB morphs into a
 * round close button and the items spring up from it, one after another.
 */
export function FabMenu({ icon, items, color = 'primary', className, ...rest }: FabMenuProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const ripple = useRipple<HTMLButtonElement>();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        root.current?.querySelector<HTMLElement>('.ydw-fab-menu-toggle')?.focus();
      }
    };
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  return (
    <div ref={root} className={cx('ydw-fab-menu', `ydw-fab-menu-${color}`, className)} data-open={open || undefined}>
      <ul id={id} className="ydw-fab-menu-items" hidden={!open} aria-label={rest['aria-label']}>
        {items.map((item, i) => (
          <li key={item.label} style={{ ['--i' as string]: items.length - 1 - i }}>
            <FabMenuButton
              item={item}
              onDone={() => {
                setOpen(false);
                item.onClick?.();
              }}
            />
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="ydw-fab-menu-toggle ydw-state ydw-focus"
        aria-label={open ? 'Close menu' : rest['aria-label']}
        aria-expanded={open}
        aria-controls={id}
        onPointerDown={ripple.handlers.onPointerDown}
        onClick={() => setOpen((o) => !o)}
      >
        {ripple.ripples}
        <span className="ydw-fab-menu-toggle-icon">{icon}</span>
        <Icon name="close" className="ydw-fab-menu-close-icon" />
      </button>
    </div>
  );
}

function FabMenuButton({ item, onDone }: { item: FabMenuItem; onDone: () => void }) {
  const ripple = useRipple<HTMLButtonElement>();
  return (
    <button type="button" className="ydw-fab-menu-item ydw-state ydw-focus" onPointerDown={ripple.handlers.onPointerDown} onClick={onDone}>
      {ripple.ripples}
      {item.icon}
      <span>{item.label}</span>
    </button>
  );
}
