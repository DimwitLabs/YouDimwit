import type { CSSProperties, ReactNode } from 'react';
import { cx, useRipple } from '../../internal/interaction';
import { Card } from '../card/Card';
import { Icon } from '../icon/Icon';
import './choice-card.css';

export interface ChoiceCardProps {
  title: ReactNode;
  /** A second line. */
  note?: ReactNode;
  /** Usually a ShapeBadge. */
  leading?: ReactNode;
  /** Makes the card one radio button of the group sharing this name: arrow keys move between them. */
  name?: string;
  /** Radio and checkbox cards only. */
  selected?: boolean;
  /** Radio and checkbox cards: called when the card is picked or, for a checkbox, unpicked. */
  onSelect?: () => void;
  /** Without `name`: the card links here, with an arrow. */
  href?: string;
  /** Without `name`: the card is a button, with an arrow, or a toggle with `pressed`. */
  onClick?: () => void;
  /** `stacked` puts `leading` above a centred title, for a grid of tiles. @default 'row' */
  layout?: 'row' | 'stacked';
  /** `s` is a compact row, for longer lists of options. @default 'm' */
  size?: 's' | 'm';
  /** The trailing mark. `checkbox` makes the card a checkbox, so several can be picked. Defaults to `radio`, or `none` when stacked. */
  mark?: 'radio' | 'checkbox' | 'none';
  /** False drops the outline and tells cards apart by fill. @default true */
  stroke?: boolean;
  /** Without `name`: makes the card a toggle button that `onClick` flips, with a check while it is on. */
  pressed?: boolean;
  /** Takes the place of the mark, such as a Tag with a count. */
  trailing?: ReactNode;
  /** `add`: a dashed card for the option that makes a new one. */
  look?: 'add';
  /** Dims the card and stops it being picked. */
  disabled?: boolean;
  className?: string;
}

/** One option among a few, as a whole card: a radio button or checkbox when given a `name`, otherwise a link or action. */
export function ChoiceCard({ title, note, leading, name, selected, onSelect, href, onClick, layout = 'row', size = 'm', mark = layout === 'stacked' ? 'none' : 'radio', stroke = true, pressed, trailing, look, disabled, className }: ChoiceCardProps) {
  const ripple = useRipple<HTMLElement>(disabled);
  const classes = cx('ydw-choice-card', layout === 'stacked' ? 'ydw-choice-card-stacked' : size === 's' && 'ydw-choice-card-small', !stroke && 'ydw-choice-card-flat', look && `ydw-choice-card-${look}`, className);
  const content = (
    <>
      {leading}
      <span className="ydw-choice-card-text">
        <span className="ydw-choice-card-title">{title}</span>
        {note && <span className="ydw-choice-card-note">{note}</span>}
      </span>
    </>
  );
  const end = (icon: ReactNode) => trailing ?? (mark !== 'none' && look !== 'add' && icon);
  if (name === undefined)
    return (
      <Card variant="outlined" href={href} onClick={onClick} disabled={disabled} className={classes} aria-pressed={pressed} data-selected={pressed || undefined}>
        {content}
        {end(
          pressed === undefined ? (
            <Icon name="arrow_forward" className="ydw-choice-card-trailing" />
          ) : (
            // Kept in place while off, so the text does not move when it turns on.
            <Icon name="check_circle" filled className="ydw-choice-card-trailing" style={{ visibility: pressed ? undefined : 'hidden' }} />
          ),
        )}
      </Card>
    );
  const icons = mark === 'checkbox' ? ['check_box', 'check_box_outline_blank'] : ['check_circle', 'radio_button_unchecked'];
  return (
    <label
      className={cx('ydw-card ydw-card-outlined', !disabled && 'ydw-card-interactive ydw-state ydw-focus-within', classes)}
      data-selected={selected || undefined}
      data-disabled={disabled || undefined}
      onPointerDown={ripple.handlers.onPointerDown}
    >
      {ripple.ripples}
      <input type={mark === 'checkbox' ? 'checkbox' : 'radio'} name={name} checked={!!selected} disabled={disabled} onChange={onSelect} className="ydw-choice-card-input" />
      {content}
      {end(<Icon name={icons[selected ? 0 : 1]} filled={selected} className="ydw-choice-card-trailing" />)}
    </label>
  );
}

export interface ChoiceGroupProps {
  /** One number, or one per window width: `compact` from 0, `medium` from 600px, `expanded` from 840px. A width left out takes the one below it. @default 3 */
  columns?: number | { compact?: number; medium?: number; expanded?: number };
  /** The question the cards answer. */
  'aria-label': string;
  children: ReactNode;
}

/** Lays choice cards out in equal columns and equal rows. Three columns, the default, suit stacked tiles; row cards want one on a phone. */
export function ChoiceGroup({ columns = 3, children, ...rest }: ChoiceGroupProps) {
  const at = typeof columns === 'number' ? { compact: columns } : columns;
  const compact = at.compact ?? 1;
  const medium = at.medium ?? compact;
  return (
    <div role="group" aria-label={rest['aria-label']} className="ydw-choice-group" style={{ '--compact': compact, '--medium': medium, '--expanded': at.expanded ?? medium } as CSSProperties}>
      {children}
    </div>
  );
}
