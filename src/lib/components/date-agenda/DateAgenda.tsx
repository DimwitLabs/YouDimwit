import type { ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Card } from '../card/Card';
import { Icon } from '../icon/Icon';
import './date-agenda.css';

export interface AgendaDayProps {
  /** The day of the month, set as a display numeral. */
  day: number;
  weekday: string;
  month: string;
  children: ReactNode;
  className?: string;
}

/** One day of an agenda, headed by its date numeral. */
export function AgendaDay({ day, weekday, month, children, className }: AgendaDayProps) {
  return (
    <section className={cx('ydw-agenda-day', className)} aria-label={`${weekday} ${day} ${month}`}>
      <div className="ydw-agenda-date" aria-hidden="true">
        <span className="ydw-agenda-numeral">{day}</span>
        <span className="ydw-agenda-date-label">
          <span>{weekday}</span>
          <span>{month}</span>
        </span>
      </div>
      {children}
    </section>
  );
}

export interface AgendaItemProps {
  time: ReactNode;
  title: ReactNode;
  place?: ReactNode;
  /** Usually a ShapeBadge with tone="surface". */
  leading?: ReactNode;
  /** Makes the entry a link. */
  href?: string;
  /** Makes the entry a button. */
  onClick?: () => void;
  className?: string;
}

/** One entry on a tinted card; wrap it in a ThemeProvider to give it its own colour. */
export function AgendaItem({ time, title, place, leading, href, onClick, className }: AgendaItemProps) {
  return (
    <Card variant="filled" href={href} onClick={onClick} className={cx('ydw-agenda-item', className)}>
      {leading}
      <span className="ydw-agenda-item-text">
        <span className="ydw-agenda-item-time">{time}</span>
        <span className="ydw-agenda-item-title">{title}</span>
        {place && (
          <span className="ydw-agenda-item-place">
            <Icon name="location_on" size={16} />
            {place}
          </span>
        )}
      </span>
      {(href || onClick) && <Icon name="arrow_forward" />}
    </Card>
  );
}
