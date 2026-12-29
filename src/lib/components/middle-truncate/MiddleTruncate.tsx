import { cx } from '../../internal/interaction';
import './middle-truncate.css';

export interface MiddleTruncateProps {
  text: string;
  /** Characters always kept at the end, such as a file's extension and a few before it. @default 8 */
  tail?: number;
  className?: string;
}

/** Text cut in the middle when it doesn't fit, so its start and end both stay readable. */
export function MiddleTruncate({ text, tail = 8, className }: MiddleTruncateProps) {
  const cut = Math.max(0, text.length - tail);
  return (
    <span
      className={cx('ydw-middle', className)}
      // Offers the full text on hover only when it was cut, so a name shown whole never gets a tooltip of itself.
      onPointerEnter={(e) => {
        const start = e.currentTarget.querySelector<HTMLElement>('.ydw-middle-start');
        e.currentTarget.title = start && start.scrollWidth > start.clientWidth ? text : '';
      }}
    >
      <span className="ydw-visually-hidden">{text}</span>
      <span className="ydw-middle-start" aria-hidden="true">
        {text.slice(0, cut)}
      </span>
      <span className="ydw-middle-end" aria-hidden="true">
        {text.slice(cut)}
      </span>
    </span>
  );
}
