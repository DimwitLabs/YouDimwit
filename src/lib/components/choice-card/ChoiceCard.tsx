import type { ReactNode } from 'react';
import { cx, useRipple } from '../../internal/interaction';
import { Card } from '../card/Card';
import { Icon } from '../icon/Icon';
import './choice-card.css';

export interface ChoiceCardProps {
  title: ReactNode;
  note?: ReactNode;
  /** Usually a ShapeBadge. */
  leading?: ReactNode;
  /** Makes the card one radio button of the group sharing this name: arrow keys move between them. */
  name?: string;
  /** Radio cards only. */
  selected?: boolean;
  onSelect?: () => void;
  /** Without `name`: the card links here, with an arrow. */
  href?: string;
  /** Without `name`: the card is a button, with an arrow. */
  onClick?: () => void;
  className?: string;
}

/** One option among a few, as a whole card: a radio button when given a `name`, otherwise a link or action. */
export function ChoiceCard({ title, note, leading, name, selected, onSelect, href, onClick, className }: ChoiceCardProps) {
  const ripple = useRipple<HTMLElement>();
  const content = (
    <>
      {leading}
      <span className="ydw-choice-card-text">
        <span className="ydw-choice-card-title">{title}</span>
        {note && <span className="ydw-choice-card-note">{note}</span>}
      </span>
    </>
  );
  if (name === undefined)
    return (
      <Card variant="outlined" href={href} onClick={onClick} className={cx('ydw-choice-card', className)}>
        {content}
        <Icon name="arrow_forward" className="ydw-choice-card-trailing" />
      </Card>
    );
  return (
    <label
      className={cx('ydw-card ydw-card-outlined ydw-card-interactive ydw-state ydw-focus-within ydw-choice-card', className)}
      data-selected={selected || undefined}
      onPointerDown={ripple.handlers.onPointerDown}
    >
      {ripple.ripples}
      <input type="radio" name={name} checked={!!selected} onChange={onSelect} className="ydw-choice-card-input" />
      {content}
      <Icon name={selected ? 'check_circle' : 'radio_button_unchecked'} filled={selected} className="ydw-choice-card-trailing" />
    </label>
  );
}
