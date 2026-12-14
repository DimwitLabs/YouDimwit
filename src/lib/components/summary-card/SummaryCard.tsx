import type { ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './summary-card.css';

export interface SummaryFact {
  icon: string;
  text: ReactNode;
}

export interface SummaryCardProps {
  facts: SummaryFact[];
  title?: ReactNode;
  /** Usually a ShapeBadge; it sits in the top corner, overlapping the first fact's row. */
  badge?: ReactNode;
  /** Buttons, stacked full width: one filled, then tonal, then outlined. */
  actions?: ReactNode;
  children?: ReactNode;
  className?: string;
}

/** The essentials of one thing at a glance, with what you can do about it. */
export function SummaryCard({ facts, title, badge, actions, children, className }: SummaryCardProps) {
  return (
    <section className={cx('ydw-summary-card', className)}>
      {(badge || title) && (
        <div className="ydw-summary-card-head">
          {title && <h3 className="ydw-summary-card-title">{title}</h3>}
          {badge}
        </div>
      )}
      <ul className="ydw-summary-card-facts">
        {facts.map((f, i) => (
          <li key={i}>
            <Icon name={f.icon} />
            <span>{f.text}</span>
          </li>
        ))}
      </ul>
      {children}
      {actions && <div className="ydw-summary-card-actions">{actions}</div>}
    </section>
  );
}
