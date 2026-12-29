import type { ComponentProps, ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './tag.css';

export interface TagProps extends ComponentProps<'span'> {
  /** The same names as Banner and Snackbar. `positive` and `negative` are the older names of `success` and `error`. @default 'neutral' */
  tone?: 'neutral' | 'info' | 'success' | 'warning' | 'error' | 'tertiary' | 'positive' | 'negative';
  /** 22, 24 or 32px high. @default 'm' */
  size?: 's' | 'm' | 'l';
  /** `square` has an 8px corner. @default 'round' */
  shape?: 'round' | 'square';
  /** Fills with the tone's strong colour instead of its container. */
  solid?: boolean;
  /** Uppercase with wider tracking. */
  caps?: boolean;
  /** A small status dot before the text. */
  dot?: boolean;
  /** A Material Symbols name or your own icon. */
  icon?: ReactNode;
  children: ReactNode;
}

/** A static label for a status or category. Not a button: use a Chip for anything pressable. */
export function Tag({ tone = 'neutral', size = 'm', shape = 'round', solid, caps, dot, icon, children, className, ...rest }: TagProps) {
  return (
    <span {...rest} className={cx('ydw-tag', `ydw-tag-${tone === 'success' ? 'positive' : tone === 'error' ? 'negative' : tone}`, `ydw-tag-${size}`, shape === 'square' && 'ydw-tag-square', solid && 'ydw-tag-solid', caps && 'ydw-tag-caps', className)}>
      {dot && <span className="ydw-tag-dot" />}
      {icon && <Icon>{icon}</Icon>}
      {children}
    </span>
  );
}
