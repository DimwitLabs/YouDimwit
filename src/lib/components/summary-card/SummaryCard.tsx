import type { ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './summary-card.css';

export interface SummaryFact {
  icon: ReactNode;
  text: ReactNode;
}

export interface SummaryCardProps {
  facts: SummaryFact[];
  title?: ReactNode;
  /** The title's heading level: one below the heading it sits under. @default 3 */
  level?: 2 | 3 | 4;
  /** Usually a ShapeBadge, in the top corner: beside the title, or beside the facts when there is no title. */
  badge?: ReactNode;
  /** Buttons, stacked full width: one filled, then tonal, then outlined. */
  actions?: ReactNode;
  children?: ReactNode;
  className?: string;
}

/** The essentials of one thing at a glance, with what you can do about it. */
export function SummaryCard({ facts, title, level = 3, badge, actions, children, className }: SummaryCardProps) {
  const Heading = `h${level}` as const;
  const list = (
    <ul className="ydw-summary-card-facts">
      {facts.map((f, i) => (
        <li key={i}>
          <Icon>{f.icon}</Icon>
          <span>{f.text}</span>
        </li>
      ))}
    </ul>
  );
  return (
    <section className={cx('ydw-summary-card', className)}>
      {title ? (
        <>
          <div className="ydw-summary-card-head">
            <Heading className="ydw-summary-card-title">{title}</Heading>
            {badge}
          </div>
          {list}
        </>
      ) : badge ? (
        <div className="ydw-summary-card-head">
          {list}
          {badge}
        </div>
      ) : (
        list
      )}
      {children}
      {actions && <div className="ydw-summary-card-actions">{actions}</div>}
    </section>
  );
}
