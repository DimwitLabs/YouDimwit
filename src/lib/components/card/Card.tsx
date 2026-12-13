import type { HTMLAttributes, ReactNode } from 'react';
import { cx, useRipple } from '../../internal/interaction';
import './card.css';

export type CardVariant = 'elevated' | 'filled' | 'outlined';

export interface CardProps extends HTMLAttributes<HTMLElement> {
  variant?: CardVariant;
  /** Makes the whole card one link, with state layers and press feedback. */
  href?: string;
  children: ReactNode;
}

export function Card({ variant = 'filled', href, className, children, ...rest }: CardProps) {
  const ripple = useRipple<HTMLAnchorElement>();
  const classes = cx('ydw-card', `ydw-card-${variant}`, href && 'ydw-card-interactive ydw-state ydw-focus', className);
  if (href)
    return (
      <a href={href} className={classes} onPointerDown={ripple.handlers.onPointerDown} {...(rest as HTMLAttributes<HTMLAnchorElement>)}>
        {ripple.ripples}
        {children}
      </a>
    );
  return (
    <div className={classes} {...(rest as HTMLAttributes<HTMLDivElement>)}>
      {children}
    </div>
  );
}
