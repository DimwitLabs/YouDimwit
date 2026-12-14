import type { ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './timeline.css';

export interface TimelineStep {
  title: ReactNode;
  note?: ReactNode;
  /** Leave every step unset for a plain sequence; set them to show progress. */
  state?: 'done' | 'current' | 'upcoming';
}

/** An ordered sequence of steps joined by a rail. */
export function Timeline({ steps, className }: { steps: TimelineStep[]; className?: string }) {
  return (
    <ol className={cx('ydw-timeline', className)}>
      {steps.map((s, i) => (
        <li key={i} data-state={s.state} aria-current={s.state === 'current' ? 'step' : undefined}>
          <span className="ydw-timeline-dot">{s.state === 'done' && <Icon name="check" size={14} />}</span>
          <span className="ydw-timeline-title">{s.title}</span>
          {s.note && <span className="ydw-timeline-note">{s.note}</span>}
        </li>
      ))}
    </ol>
  );
}
