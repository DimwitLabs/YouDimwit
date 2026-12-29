import type { ReactNode } from 'react';
import { Anchor } from '../../internal/link';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './section-card.css';

export type TileTone = 'primary' | 'secondary' | 'tertiary';

/** A titled group of related content on a low surface; children stack 16px apart. */
export function SectionCard({ icon, title, children, className }: { icon: string; title: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cx('ydw-section-card', className)}>
      <h3 className="ydw-section-card-head">
        <Icon name={icon} />
        {title}
      </h3>
      {children}
    </section>
  );
}

export interface TileRowProps {
  icon: string;
  title: ReactNode;
  note?: ReactNode;
  tone?: TileTone;
  /** A small action at the end, such as an extra-small Button. */
  trailing?: ReactNode;
  className?: string;
}

/** A line of information led by a tinted icon tile. Not interactive; use ActionRow for that. */
export function TileRow({ icon, title, note, tone = 'secondary', trailing, className }: TileRowProps) {
  return (
    <div className={cx('ydw-tile-row', className)}>
      <span className={`ydw-tile ydw-tile-${tone}`}>
        <Icon name={icon} />
      </span>
      <span className="ydw-row-text">
        <span className="ydw-row-title">{title}</span>
        {note && <span className="ydw-row-note">{note}</span>}
      </span>
      {trailing}
    </div>
  );
}

export interface ActionRowProps {
  icon: string;
  title: ReactNode;
  note?: ReactNode;
  /** Renders a link; otherwise a button. */
  href?: string;
  onClick?: () => void;
  className?: string;
}

/** A whole-row tonal action that leads somewhere, with a trailing arrow. */
export function ActionRow({ icon, title, note, href, onClick, className }: ActionRowProps) {
  const content = (
    <>
      <span className="ydw-action-row-icon">
        <Icon name={icon} />
      </span>
      <span className="ydw-row-text">
        <span className="ydw-row-title">{title}</span>
        {note && <span className="ydw-row-note">{note}</span>}
      </span>
      <Icon name="arrow_forward" />
    </>
  );
  const classes = cx('ydw-action-row ydw-state ydw-focus', className);
  return href ? (
    <Anchor href={href} onClick={onClick} className={classes}>
      {content}
    </Anchor>
  ) : (
    <button type="button" onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
