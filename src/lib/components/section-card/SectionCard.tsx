import { useId, useState, type ComponentProps, type ReactNode } from 'react';
import { Anchor } from '../../internal/link';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './section-card.css';

export type TileTone = 'primary' | 'secondary' | 'tertiary';

export interface SectionCardProps extends Omit<ComponentProps<'section'>, 'title' | 'onToggle'> {
  /** A Material Symbols name or your own icon. */
  icon?: ReactNode;
  title: ReactNode;
  /** The title's heading level: one below the heading it sits under. @default 3 */
  level?: 2 | 3 | 4;
  /** A quiet figure after the title: how many things are inside. */
  count?: ReactNode;
  /** A quiet line under the title. */
  note?: ReactNode;
  /** Buttons at the end of the header, beside the title and never part of its toggle. */
  actions?: ReactNode;
  /** Makes the title a button that folds the content away. */
  collapsible?: boolean;
  /** What folds a collapsible card: the title, or the whole `header` row with its arrow at the start. @default 'title' */
  toggle?: 'title' | 'header';
  /** @default true */
  defaultOpen?: boolean;
  /** Controls it; pair with `onToggle`. */
  open?: boolean;
  onToggle?: (open: boolean) => void;
  children: ReactNode;
  className?: string;
}

/** A titled group of related content on a low surface; children stack 16px apart. */
export function SectionCard({ icon, title, level = 3, count, note, actions, collapsible, toggle: hold = 'title', defaultOpen = true, open, onToggle, children, className, ...rest }: SectionCardProps) {
  const id = useId();
  const [ownOpen, setOwnOpen] = useState(defaultOpen);
  const shown = !collapsible || (open ?? ownOpen);
  const toggle = () => {
    setOwnOpen(!shown);
    onToggle?.(!shown);
  };
  const Heading = `h${level}` as const;
  const chevron = <Icon name="expand_more" className="ydw-section-card-chevron" />;
  const heading = (
    <>
      {icon && <Icon>{icon}</Icon>}
      <span>{title}</span>
      {count != null && <span className="ydw-section-card-count">{count}</span>}
    </>
  );
  return (
    <section {...rest} className={cx('ydw-section-card', className)}>
      <div className="ydw-section-card-bar">
        <Heading className="ydw-section-card-head">
          {collapsible ? (
            <button type="button" className={cx('ydw-section-card-toggle ydw-state ydw-focus', hold === 'header' && 'ydw-section-card-toggle-header')} aria-expanded={shown} aria-controls={id} onClick={toggle}>
              {hold === 'header' && chevron}
              {heading}
              {hold === 'title' && chevron}
            </button>
          ) : (
            heading
          )}
        </Heading>
        {actions && <div className="ydw-section-card-actions">{actions}</div>}
      </div>
      {note && <div className="ydw-section-card-note">{note}</div>}
      {collapsible ? (
        <div id={id} hidden={!shown} className="ydw-section-card-body">
          {children}
        </div>
      ) : (
        children
      )}
    </section>
  );
}

export interface TileRowProps {
  icon: ReactNode;
  title: ReactNode;
  note?: ReactNode;
  /** @default 'secondary' */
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
        <Icon>{icon}</Icon>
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
  icon: ReactNode;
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
        <Icon>{icon}</Icon>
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
