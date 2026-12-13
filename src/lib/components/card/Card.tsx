import type { ButtonHTMLAttributes, HTMLAttributes, MouseEvent, ReactNode } from 'react';
import { cx, useRipple } from '../../internal/interaction';
import './card.css';

export type CardVariant = 'elevated' | 'filled' | 'outlined';

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'onClick'> {
  variant?: CardVariant;
  /** Makes the whole card one link, with state layers and press feedback. */
  href?: string;
  /** Makes the whole card one button. Don't put other interactive content inside. */
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  disabled?: boolean;
  /** Shows the picked-up state while the card is being moved. */
  dragged?: boolean;
  children: ReactNode;
}

export function Card({ variant = 'filled', href, onClick, disabled, dragged, className, children, ...rest }: CardProps) {
  const ripple = useRipple<HTMLElement>(disabled);
  const interactive = !!(href || onClick) && !disabled;
  const classes = cx('ydw-card', `ydw-card-${variant}`, interactive && 'ydw-card-interactive ydw-state ydw-focus', className);
  const shared = { className: classes, 'data-dragging': dragged || undefined, 'data-disabled': disabled || undefined };
  if (href && !disabled)
    return (
      <a href={href} {...shared} onPointerDown={ripple.handlers.onPointerDown} onClick={onClick} {...(rest as HTMLAttributes<HTMLAnchorElement>)}>
        {ripple.ripples}
        {children}
      </a>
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
