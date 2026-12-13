import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../internal/interaction';

export interface IconProps extends HTMLAttributes<HTMLSpanElement> {
  name?: string;
  filled?: boolean;
  size?: number;
  children?: ReactNode;
}

/** Always aria-hidden: name the control around it. */
export function Icon({ name, filled, size, className, style, children, ...rest }: IconProps) {
  return (
    <span
      aria-hidden="true"
      {...rest}
      className={cx('ydw-icon', className)}
      style={{
        ...(filled ? { ['--ydw-icon-fill' as string]: 1 } : null),
        ...(size ? { ['--ydw-icon-size' as string]: `${size}px` } : null),
        ...style,
      }}
    >
      {children ?? name}
    </span>
  );
}
