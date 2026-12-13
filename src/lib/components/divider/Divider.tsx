import { cx } from '../../internal/interaction';
import './divider.css';

export interface DividerProps {
  vertical?: boolean;
  /** Indents the start by 16px, as between list items with leading content. */
  inset?: 'none' | 'start' | 'both';
  className?: string;
}

export function Divider({ vertical, inset = 'none', className }: DividerProps) {
  return vertical ? (
    <div role="separator" aria-orientation="vertical" className={cx('ydw-divider ydw-divider-vertical', className)} />
  ) : (
    <hr className={cx('ydw-divider', inset !== 'none' && `ydw-divider-inset-${inset}`, className)} />
  );
}
