import type { ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import type { MaterialShapeName } from '../../shapes';
import { Icon } from '../icon/Icon';
import { ShapeBadge } from '../shape-badge/ShapeBadge';
import './empty-state.css';

export interface EmptyStateProps {
  /** A Material Symbols name. */
  icon: string;
  title: ReactNode;
  /** One sentence on why it is empty or what fills it. */
  line?: ReactNode;
  /** Usually one button that fills it. */
  action?: ReactNode;
  /** The badge's shape; ignored when inline. */
  shape?: MaterialShapeName;
  /** A single quiet row for inside a card or list, with no badge. */
  inline?: boolean;
  className?: string;
}

/** What shows where content will be: why it is empty and the one thing that fills it. */
export function EmptyState({ icon, title, line, action, shape = 'cookie9Sided', inline, className }: EmptyStateProps) {
  if (inline)
    return (
      <div className={cx('ydw-empty ydw-empty-inline', className)}>
        <Icon name={icon} />
        <span className="ydw-empty-text">
          <span className="ydw-empty-title">{title}</span>
          {line && <span className="ydw-empty-line">{line}</span>}
        </span>
        {action}
      </div>
    );
  return (
    <div className={cx('ydw-empty', className)}>
      <ShapeBadge shape={shape} icon={icon} size={96} className="ydw-empty-badge" />
      <p className="ydw-empty-title">{title}</p>
      {line && <p className="ydw-empty-line">{line}</p>}
      {action && <div className="ydw-empty-action">{action}</div>}
    </div>
  );
}
