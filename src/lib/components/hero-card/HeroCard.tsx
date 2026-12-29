import type { ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import { Tag } from '../tag/Tag';
import './hero-card.css';

export interface HeroCardProps {
  /** A Material Symbols name. */
  icon?: string;
  title: ReactNode;
  /** A quiet note at the end of the header: a period, a count. */
  meta?: ReactNode;
  /** The one big number. */
  figure?: ReactNode;
  /** Two figures side by side, in place of or above `figure`. */
  pair?: { label: string; figure: ReactNode; hint?: ReactNode }[];
  /** A solid pill beside the figure, e.g. "+12%". */
  trend?: ReactNode;
  /** Sets the trend's arrow and colour. */
  trendDirection?: 'up' | 'down';
  /** One line that says what the figure means. */
  sentence?: ReactNode;
  /** Small boxes under the figure; three fit a row. */
  stats?: { label: string; value: ReactNode }[];
  /** A quiet last line, such as when it was updated. */
  foot?: ReactNode;
  /** A Material Symbols name before the foot line. */
  footIcon?: string;
  /** The container colour it sits on. */
  tone?: 'primary' | 'secondary' | 'tertiary' | 'surface';
  /** Less padding and a smaller, fixed figure. */
  compact?: boolean;
  className?: string;
}

/** The one big number a screen is about, on a container colour. */
export function HeroCard({ icon, title, meta, figure, pair, trend, trendDirection = 'up', sentence, stats, foot, footIcon, tone = 'primary', compact, className }: HeroCardProps) {
  const down = trendDirection === 'down';
  return (
    <section className={cx('ydw-hero', `ydw-hero-${tone}`, compact && 'ydw-hero-compact', className)}>
      <header className="ydw-hero-head">
        {icon && (
          <span className="ydw-hero-icon">
            <Icon name={icon} filled />
          </span>
        )}
        <h3 className="ydw-hero-title">{title}</h3>
        {meta && <span className="ydw-hero-meta">{meta}</span>}
      </header>
      {pair && (
        <div className="ydw-hero-pair">
          {pair.map((p) => (
            <div key={p.label}>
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
            <Tag solid tone={down ? 'negative' : 'positive'} size="l" icon={down ? 'south_east' : 'north_east'}>
              {trend}
            </Tag>
          )}
        </div>
      )}
      {sentence && <p className="ydw-hero-sentence">{sentence}</p>}
      {stats && (
        <dl className="ydw-hero-stats">
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {foot && (
        <footer className="ydw-hero-foot">
          {footIcon && <Icon name={footIcon} />}
          {foot}
        </footer>
      )}
    </section>
  );
}
