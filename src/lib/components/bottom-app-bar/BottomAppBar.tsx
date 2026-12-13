import type { ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import './bottom-app-bar.css';

export interface BottomAppBarProps {
  'aria-label': string;
  /** Up to four icon buttons. */
  children: ReactNode;
  /** A FAB at the trailing end; use one without a shadow (`lowered`). */
  fab?: ReactNode;
  className?: string;
}

/** Not recommended in M3 Expressive: use a docked Toolbar instead, which is shorter and more flexible. */
export function BottomAppBar({ children, fab, className, ...rest }: BottomAppBarProps) {
  return (
    <div role="toolbar" aria-label={rest['aria-label']} className={cx('ydw-bottom-app-bar', className)}>
      <div className="ydw-bottom-app-bar-actions">{children}</div>
      {fab && <div className="ydw-bottom-app-bar-fab">{fab}</div>}
    </div>
  );
}
