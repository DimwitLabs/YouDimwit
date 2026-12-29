import type { CSSProperties, ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import './divider.css';

export interface DividerProps {
  vertical?: boolean;
  /** `start` indents the leading edge by 16px; `both` indents both edges. Override `margin-inline-start` to line up with text after a leading avatar or icon. @default 'none' */
  inset?: 'none' | 'start' | 'both';
  /** Text centred between two lines, such as "or"; horizontal only. */
  label?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function Divider({ vertical, inset = 'none', label, className, style }: DividerProps) {
  const insetClass = inset !== 'none' && `ydw-divider-inset-${inset}`;
  if (label != null && !vertical)
    return (
      // A separator's content is not read out, so a text label is also its name.
      <div role="separator" aria-label={typeof label === 'string' ? label : undefined} className={cx('ydw-divider ydw-divider-labelled', insetClass, className)} style={style}>
        {label}
      </div>
    );
  return vertical ? (
    <div role="separator" aria-orientation="vertical" className={cx('ydw-divider ydw-divider-vertical', className)} style={style} />
  ) : (
    <hr className={cx('ydw-divider', insetClass, className)} style={style} />
  );
}
