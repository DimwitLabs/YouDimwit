import type { KeyboardEvent, PointerEvent, ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import './button-group.css';

export interface ButtonGroupProps {
  /** Connected groups replace segmented buttons: 2px apart, filling their container, only the pressed button changes shape. */
  connected?: boolean;
  /** Connected groups only: the outer corners. Round is fully rounded; square uses the size's corner. @default 'round' */
  shape?: 'round' | 'square';
  'aria-label': string;
  children: ReactNode;
  className?: string;
}

/** Compose's PressedItemWidthMultiplierPercent. */
const PRESS_GROWTH = 0.15;

/**
 * Lays out Buttons or IconButtons of one size in a single row. In a standard
 * group a pressed button widens by 15% and its neighbours give way. For
 * single or multi-select, pass `selected` to each button.
 */
export function ButtonGroup({ connected, shape = 'round', children, className, ...rest }: ButtonGroupProps) {
  const measure = (e: PointerEvent<HTMLDivElement> | KeyboardEvent<HTMLDivElement>) => {
    if ('key' in e && e.key !== ' ' && e.key !== 'Enter') return;
    const button = (e.target as HTMLElement).closest<HTMLElement>('.ydw-button, .ydw-icon-button');
    if (button) e.currentTarget.style.setProperty('--ydw-press-growth', `${button.offsetWidth * PRESS_GROWTH}px`);
  };
  return (
    <div
      role="group"
      aria-label={rest['aria-label']}
      className={cx('ydw-button-group', connected && 'ydw-button-group-connected', connected && `ydw-button-group-${shape}`, className)}
      onPointerDownCapture={connected ? undefined : measure}
      onKeyDownCapture={connected ? undefined : measure}
    >
      {children}
    </div>
  );
}
