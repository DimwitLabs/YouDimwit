import type { ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './stat.css';

export interface StatProps {
  label: ReactNode;
  value: ReactNode;
  /** A line under the value: a comparison, a unit or a date range. */
  sub?: ReactNode;
  /** Colours the sub line and adds a trend arrow: positive in primary, negative in error. */
  tone?: 'positive' | 'negative';
  /** A Material Symbols name beside the label; tiles only. */
  icon?: string;
}

/** One figure. Use it inside a StatGroup, which supplies the list it belongs to. */
export function Stat({ label, value, sub, tone, icon }: StatProps) {
  return (
    <div className={cx('ydw-stat', tone && `ydw-stat-${tone}`)}>
      <dt className="ydw-stat-label">
        {icon && <Icon name={icon} />}
        {label}
      </dt>
      <dd className="ydw-stat-value">{value}</dd>
      {sub && (
        <dd className="ydw-stat-sub">
          {tone && <Icon name={tone === 'positive' ? 'trending_up' : 'trending_down'} />}
          {sub}
        </dd>
      )}
    </div>
  );
}

export interface StatGroupProps {
  /**
   * `hero`: the first figure large, for the one number a screen is about (a balance, this month's sales).
   * `tiles`: each figure on its own tonal tile, for a dashboard's row of measures.
   * `inline`: label over value in a divided row, for facts inside a card or under a header.
   */
  look?: 'hero' | 'tiles' | 'inline';
  /** Names the group for assistive tech. */
  label?: string;
  children: ReactNode;
  className?: string;
}

export function StatGroup({ look = 'tiles', label, children, className }: StatGroupProps) {
  return (
    <dl aria-label={label} className={cx('ydw-stats', `ydw-stats-${look}`, className)}>
      {children}
    </dl>
  );
}
