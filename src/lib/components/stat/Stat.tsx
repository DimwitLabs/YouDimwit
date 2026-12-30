import type { ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './stat.css';

export interface StatProps {
  label: ReactNode;
  value: ReactNode;
  /** A line under the value: a comparison, a unit or a date range. */
  sub?: ReactNode;
  /** Colours the sub line and adds a trend arrow: up in primary for `success`, down in error for `error`. `positive` and `negative` are their older names. */
  tone?: 'success' | 'error' | 'positive' | 'negative';
  /** Which way the arrow points, when that is not what `tone` says: a falling error rate is a `success`. On its own it adds an arrow with no colour. */
  trend?: 'up' | 'down';
  /** A Material Symbols name or your own icon beside the label; tiles only. */
  icon?: ReactNode;
  /** Colours the value itself. */
  valueTone?: 'primary' | 'secondary' | 'tertiary' | 'error';
  /** A small control in the figure's top corner, such as an icon button. */
  action?: ReactNode;
}

/** One figure. Use it inside a StatGroup, which supplies the list it belongs to. */
export function Stat({ label, value, sub, tone, trend, icon, valueTone, action }: StatProps) {
  const good = tone === 'success' || tone === 'positive';
  const way = trend ?? (tone && (good ? 'up' : 'down'));
  return (
    <div className={cx('ydw-stat', tone && `ydw-stat-${good ? 'positive' : 'negative'}`, !!action && 'ydw-stat-has-action', valueTone && `ydw-stat-value-${valueTone}`)}>
      <dt className="ydw-stat-label">
        {icon && <Icon>{icon}</Icon>}
        {label}
      </dt>
      <dd className="ydw-stat-value">{value}</dd>
      {sub && (
        <dd className="ydw-stat-sub">
          {way && <Icon name={way === 'up' ? 'trending_up' : 'trending_down'} />}
          {sub}
        </dd>
      )}
      {action && <dd className="ydw-stat-action">{action}</dd>}
    </div>
  );
}

export interface StatGroupProps {
  /**
   * `hero`: the first figure large, for the one number a screen is about (a balance, this month's sales).
   * `tiles`: each figure on its own tonal tile, for a dashboard's row of measures.
   * `inline`: label over value in a divided row, for facts inside a card or under a header.
   * `box`: the value over its label in a padded tonal box.
   * `tile`: as `box` with a larger figure, on a raised light surface.
   * `plain`: a small label over a medium value, with no box.
   * @default 'tiles'
   */
  look?: 'hero' | 'tiles' | 'inline' | 'box' | 'tile' | 'plain';
  /** Lays the figures out in this many equal columns, with rows of equal height. */
  columns?: number;
  /** Names the group for assistive tech. */
  label?: string;
  children: ReactNode;
  className?: string;
}

export function StatGroup({ look = 'tiles', columns, label, children, className }: StatGroupProps) {
  return (
    <dl aria-label={label} className={cx('ydw-stats', `ydw-stats-${look}`, columns && 'ydw-stats-columns', className)} style={columns ? { ['--cols' as string]: columns } : undefined}>
      {children}
    </dl>
  );
}
