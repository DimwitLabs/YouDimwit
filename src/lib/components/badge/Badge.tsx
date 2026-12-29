import type { ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import './badge.css';

export interface BadgeProps {
  /** Omit for a small dot. Numbers over `max` show as `max+`. */
  value?: number | string;
  /** Larger counts show as this number and a plus. @default 999 */
  max?: number;
  /** Describes the badge to screen readers, e.g. "3 new messages"; without it the badge is decorative. */
  label?: string;
  className?: string;
}

export function Badge({ value, max = 999, label, className }: BadgeProps) {
  const text = typeof value === 'number' && value > max ? `${max}+` : value;
  return (
    <span className={cx('ydw-badge', text == null && 'ydw-badge-small', className)} aria-hidden={label ? undefined : true} aria-label={label} role={label ? 'status' : undefined}>
      {text}
    </span>
  );
}

/** Places a badge on the top end of an icon. */
export function BadgedIcon({ icon, badge }: { icon: ReactNode; badge: ReactNode }) {
  return (
    <span className="ydw-badged">
      {icon}
      {badge}
    </span>
  );
}
