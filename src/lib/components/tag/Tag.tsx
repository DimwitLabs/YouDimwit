import type { ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './tag.css';

export interface TagProps {
  tone?: 'neutral' | 'positive' | 'negative' | 'info' | 'tertiary' | 'warning';
  /** 22, 24 or 32px high. */
  size?: 's' | 'm' | 'l';
  shape?: 'round' | 'square';
  /** Fills with the tone's strong colour instead of its container. */
  solid?: boolean;
  /** Uppercase with wider tracking. */
  caps?: boolean;
  /** A small status dot before the text. */
  dot?: boolean;
  /** A Material Symbols name. */
  icon?: string;
  children: ReactNode;
  className?: string;
}

/** A static label for a status or category. Not a button: use a Chip for anything pressable. */
export function Tag({ tone = 'neutral', size = 'm', shape = 'round', solid, caps, dot, icon, children, className }: TagProps) {
  return (
    <span className={cx('ydw-tag', `ydw-tag-${tone}`, `ydw-tag-${size}`, shape === 'square' && 'ydw-tag-square', solid && 'ydw-tag-solid', caps && 'ydw-tag-caps', className)}>
      {dot && <span className="ydw-tag-dot" />}
      {icon && <Icon name={icon} />}
      {children}
    </span>
  );
}
