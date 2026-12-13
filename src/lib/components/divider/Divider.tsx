import type { CSSProperties } from 'react';
import { cx } from '../../internal/interaction';
import './divider.css';

export interface DividerProps {
  vertical?: boolean;
  /** `start` indents the leading edge by 16px; `both` indents both edges. Override `margin-inline-start` to line up with text after a leading avatar or icon. */
  inset?: 'none' | 'start' | 'both';
  className?: string;
  style?: CSSProperties;
}

export function Divider({ vertical, inset = 'none', className, style }: DividerProps) {
  return vertical ? (
    <div role="separator" aria-orientation="vertical" className={cx('ydw-divider ydw-divider-vertical', className)} style={style} />
  ) : (
    <hr className={cx('ydw-divider', inset !== 'none' && `ydw-divider-inset-${inset}`, className)} style={style} />
  );
}
