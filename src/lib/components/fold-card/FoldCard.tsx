import type { ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './fold-card.css';

export interface FoldCardProps {
  /** A Material Symbols name for the leading circle. */
  icon?: string;
  /** A step number for the leading circle, when there is no icon. */
  step?: number;
  /** Swaps the leading circle for a check. */
  done?: boolean;
  title: ReactNode;
  /** One line under the title; it truncates. */
  summary?: ReactNode;
  /** Sits before the chevron: usually a Tag. */
  badge?: ReactNode;
  defaultOpen?: boolean;
  /** Controls it; pair with `onToggle`. */
  open?: boolean;
  onToggle?: (open: boolean) => void;
  children: ReactNode;
  className?: string;
}

/** A card whose header opens its body. */
export function FoldCard({ icon, step, done, title, summary, badge, defaultOpen, open, onToggle, children, className }: FoldCardProps) {
  return (
    <details className={cx('ydw-fold', className)} open={open ?? defaultOpen} onToggle={(e) => onToggle?.(e.currentTarget.open)}>
      <summary className="ydw-fold-head ydw-state ydw-focus">
        {(done || icon || step != null) && (
          <span className="ydw-fold-lead" data-done={done || undefined}>
            {done ? <Icon name="check" /> : icon ? <Icon name={icon} /> : step}
          </span>
        )}
        <span className="ydw-fold-text">
          <span className="ydw-fold-title">{title}</span>
          {summary && <span className="ydw-fold-summary">{summary}</span>}
        </span>
        {badge}
        <Icon name="expand_more" className="ydw-fold-chevron" />
      </summary>
      <div className="ydw-fold-body">{children}</div>
    </details>
  );
}
