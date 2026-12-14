import type { ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Card } from '../card/Card';
import { Icon } from '../icon/Icon';
import './choice-card.css';

export interface ChoiceCardProps {
  title: ReactNode;
  note?: ReactNode;
  /** Usually a ShapeBadge. */
  leading?: ReactNode;
  /** Makes it a toggle: a check replaces the arrow and the card fills. Leave undefined for a plain link or action. */
  selected?: boolean;
  href?: string;
  onClick?: () => void;
  className?: string;
}

/** One option among a few, as a whole-card link or toggle. */
export function ChoiceCard({ title, note, leading, selected, href, onClick, className }: ChoiceCardProps) {
  const trailing = selected === undefined ? 'arrow_forward' : selected ? 'check_circle' : 'radio_button_unchecked';
  return (
    <Card
      variant="outlined"
      href={href}
      onClick={onClick}
      aria-pressed={href ? undefined : selected}
      data-selected={selected || undefined}
      className={cx('ydw-choice-card', className)}
    >
      {leading}
      <span className="ydw-choice-card-text">
        <span className="ydw-choice-card-title">{title}</span>
        {note && <span className="ydw-choice-card-note">{note}</span>}
      </span>
      <Icon name={trailing} filled={selected} className="ydw-choice-card-trailing" />
    </Card>
  );
}
