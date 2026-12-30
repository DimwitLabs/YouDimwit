import type { ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import { Tag, type TagProps } from '../tag/Tag';
import './hero-card.css';

export interface HeroCardProps {
  /** A Material Symbols name or your own icon. */
  icon?: ReactNode;
  title: ReactNode;
  /** The title's heading level: one below the heading it sits under. @default 3 */
  level?: 2 | 3 | 4;
  /** A quiet note at the end of the header: a period, a count. */
  meta?: ReactNode;
  /** The one big number. */
  figure?: ReactNode;
  /** Two figures side by side, in place of or above `figure`. */
  pair?: { label: ReactNode; figure: ReactNode; hint?: ReactNode }[];
  /** A solid pill beside the figure, e.g. "+12%". */
  trend?: ReactNode;
  /** Sets the trend's arrow and, unless `trendTone` says otherwise, its colour. */
  trendDirection?: 'up' | 'down';
  /** Replaces the arrow, for a pill that is not a rise or a fall: a due date. `false` leaves it out. */
  trendIcon?: ReactNode;
  /** The pill's colour, for when up is bad: spending. */
  trendTone?: TagProps['tone'];
  /** One line that says what the figure means. */
  sentence?: ReactNode;
  /** Small boxes under the figure. `sub` is a line under the label, and `tone` colours the box. */
  stats?: { label: ReactNode; value: ReactNode; sub?: ReactNode; tone?: 'error' }[];
  /** How many boxes share a row: three, or two when there are two. */
  statColumns?: 1 | 2 | 3 | 4;
  /** A quiet last line, such as when it was updated. */
  foot?: ReactNode;
  /** A Material Symbols name or your own icon before the foot line. */
  footIcon?: ReactNode;
  /** Leaves the last line out while the card is under 400px wide. */
  hideFootWhenNarrow?: boolean;
  /** The container colour it sits on. @default 'primary' */
  tone?: 'primary' | 'secondary' | 'tertiary' | 'surface';
  /** Less padding and a smaller, fixed figure. */
  compact?: boolean;
  className?: string;
}

/** The one big number a screen is about, on a container colour. */
export function HeroCard({ icon, title, level = 3, meta, figure, pair, trend, trendDirection = 'up', trendIcon, trendTone, sentence, stats, statColumns = stats?.length === 2 ? 2 : 3, foot, footIcon, hideFootWhenNarrow, tone = 'primary', compact, className }: HeroCardProps) {
  const Heading = `h${level}` as const;
  const down = trendDirection === 'down';
  return (
    <section className={cx('ydw-hero', `ydw-hero-${tone}`, compact && 'ydw-hero-compact', className)}>
      <header className="ydw-hero-head">
        <div className="ydw-hero-lead">
          {icon && (
            <span className="ydw-hero-icon">
              <Icon filled>{icon}</Icon>
            </span>
          )}
          <Heading className="ydw-hero-title">{title}</Heading>
        </div>
        {meta && <span className="ydw-hero-meta">{meta}</span>}
      </header>
      {pair && (
        <div className="ydw-hero-pair">
          {pair.map((p, i) => (
            <div key={i}>
              <span className="ydw-hero-pair-label">{p.label}</span>
              <span className="ydw-hero-pair-figure">{p.figure}</span>
              {p.hint && <span className="ydw-hero-pair-label">{p.hint}</span>}
            </div>
          ))}
        </div>
      )}
      {figure != null && (
        <div className="ydw-hero-figure">
          {figure}
          {trend && (
            <Tag solid tone={trendTone ?? (down ? 'error' : 'success')} size="l" icon={trendIcon ?? (down ? 'south_east' : 'north_east')}>
              {trend}
            </Tag>
          )}
        </div>
      )}
      {sentence && <p className="ydw-hero-sentence">{sentence}</p>}
      {stats && (
        <dl className="ydw-hero-stats" style={{ ['--cols' as string]: statColumns }}>
          {stats.map((s, i) => (
            <div key={i} data-tone={s.tone}>
              <dt>
                {s.label}
                {s.sub && <small>{s.sub}</small>}
              </dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {foot && (
        <footer className={cx('ydw-hero-foot', hideFootWhenNarrow && 'ydw-hero-foot-wide')}>
          {footIcon && <Icon>{footIcon}</Icon>}
          {foot}
        </footer>
      )}
    </section>
  );
}
