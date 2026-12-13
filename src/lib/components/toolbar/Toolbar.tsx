import type { ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import './toolbar.css';

export interface ToolbarProps {
  'aria-label': string;
  /** Docked toolbars span the bottom edge and replace the bottom app bar; floating ones are pills over content. */
  type?: 'docked' | 'floating';
  /** Vibrant uses primary container, for toolbars that should draw the eye. */
  vibrant?: boolean;
  vertical?: boolean;
  /** A FAB placed beside a floating toolbar. */
  fab?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Toolbar({ type = 'floating', vibrant, vertical, fab, children, className, ...rest }: ToolbarProps) {
  const bar = (
    <div
      role="toolbar"
      aria-label={rest['aria-label']}
      aria-orientation={vertical ? 'vertical' : 'horizontal'}
      className={cx('ydw-toolbar', `ydw-toolbar-${type}`, vibrant && 'ydw-toolbar-vibrant', vertical && 'ydw-toolbar-vertical', !fab && className)}
    >
      {children}
    </div>
  );
  if (!fab) return bar;
  return (
    <div className={cx('ydw-toolbar-with-fab', vertical && 'ydw-toolbar-vertical', className)}>
      {bar}
      {fab}
    </div>
  );
}
