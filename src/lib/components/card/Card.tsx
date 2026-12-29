import type { ButtonHTMLAttributes, HTMLAttributes, MouseEvent, ReactNode } from 'react';
import { Anchor } from '../../internal/link';
import { cx, useRipple } from '../../internal/interaction';
import './card.css';

export type CardVariant = 'elevated' | 'filled' | 'outlined';

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'onClick'> {
  [data: `data-${string}`]: unknown;
  /** `elevated` has a shadow, `filled` a stronger tint, `outlined` a border. @default 'filled' */
  variant?: CardVariant;
  /** Makes the whole card one link, with state layers and press feedback. */
  href?: string;
  /** Makes the whole card one button. Don't put other interactive content inside. */
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  /** Dims the card and stops it being pressed. */
  disabled?: boolean;
  /** Shows the picked-up state while the card is being moved. */
  dragged?: boolean;
  /**
   * A brand option outside M3: a flat secondary-container offset in place of elevation, and a press
   * moves the card into it. Leave 4px clear below and after the card.
   */
  offset?: boolean;
  children: ReactNode;
}

export function Card({ variant = 'filled', href, onClick, disabled, dragged, offset, className, children, ...rest }: CardProps) {
  const ripple = useRipple<HTMLElement>(disabled);
  const interactive = !!(href || onClick) && !disabled;
  const classes = cx('ydw-card', `ydw-card-${variant}`, interactive && 'ydw-card-interactive ydw-state ydw-focus', offset && 'ydw-card-offset', className);
  const shared = { className: classes, 'data-dragging': dragged || undefined, 'data-disabled': disabled || undefined };
  if (href && !disabled)
    return (
      <Anchor href={href} {...shared} onPointerDown={ripple.handlers.onPointerDown} onClick={onClick} {...(rest as HTMLAttributes<HTMLAnchorElement>)}>
        {ripple.ripples}
        {children}
      </Anchor>
    );
  if (onClick)
    return (
      <button type="button" {...shared} disabled={disabled} onPointerDown={ripple.handlers.onPointerDown} onClick={onClick} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
        {ripple.ripples}
        {children}
      </button>
    );
  return (
    <div {...shared} aria-disabled={disabled || undefined} {...(rest as HTMLAttributes<HTMLDivElement>)}>
      {children}
    </div>
  );
}
