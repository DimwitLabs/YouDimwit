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
  /** Radio and checkbox cards only. */
  selected?: boolean;
  onSelect?: () => void;
  /** Without `name`: the card links here, with an arrow. */
  href?: string;
  /** Without `name`: the card is a button, with an arrow. */
  onClick?: () => void;
  /** `stacked` puts `leading` above a centred title, for a grid of tiles. */
  layout?: 'row' | 'stacked';
  /** The trailing mark. `checkbox` makes the card a checkbox, so several can be picked. Defaults to `radio`, or `none` when stacked. */
  mark?: 'radio' | 'checkbox' | 'none';
  /** False drops the outline and tells cards apart by fill. */
  stroke?: boolean;
  className?: string;
}

/** One option among a few, as a whole card: a radio button or checkbox when given a `name`, otherwise a link or action. */
export function ChoiceCard({ title, note, leading, name, selected, onSelect, href, onClick, layout = 'row', mark = layout === 'stacked' ? 'none' : 'radio', stroke = true, className }: ChoiceCardProps) {
  const ripple = useRipple<HTMLElement>();
  const classes = cx('ydw-choice-card', layout === 'stacked' && 'ydw-choice-card-stacked', !stroke && 'ydw-choice-card-flat', className);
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
      <Card variant="outlined" href={href} onClick={onClick} className={classes}>
        {content}
        {mark !== 'none' && <Icon name="arrow_forward" className="ydw-choice-card-trailing" />}
      </Card>
    );
  const icons = mark === 'checkbox' ? ['check_box', 'check_box_outline_blank'] : ['check_circle', 'radio_button_unchecked'];
  return (
    <label
      className={cx('ydw-card ydw-card-outlined ydw-card-interactive ydw-state ydw-focus-within', classes)}
      data-selected={selected || undefined}
      onPointerDown={ripple.handlers.onPointerDown}
    >
      {ripple.ripples}
      <input type={mark === 'checkbox' ? 'checkbox' : 'radio'} name={name} checked={!!selected} onChange={onSelect} className="ydw-choice-card-input" />
      {content}
      {mark !== 'none' && <Icon name={icons[selected ? 0 : 1]} filled={selected} className="ydw-choice-card-trailing" />}
    </label>
  );
}

/** Lays choice cards out in equal columns and equal rows; the label names the question they answer. Three columns suit stacked tiles; for row cards on a phone pass `columns={1}`. */
export function ChoiceGroup({ columns = 3, children, ...rest }: { columns?: number; 'aria-label': string; children: ReactNode }) {
  return (
    <div role="group" aria-label={rest['aria-label']} className="ydw-choice-group" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
      {children}
    </div>
  );
}
