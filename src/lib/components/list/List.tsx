import type { MouseEvent, ReactNode } from 'react';
import { Anchor } from '../../internal/link';
import { cx, useRipple } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './list.css';

export interface ListProps {
  /** Expressive segmented style: each item is its own rounded segment, 2px apart. Segments use the surface colour, so place the list on a surface container. */
  segmented?: boolean;
  'aria-label'?: string;
  children: ReactNode;
  className?: string;
}

export function List({ segmented, children, className, ...rest }: ListProps) {
  return (
    <ul className={cx('ydw-list', segmented && 'ydw-list-segmented', className)} aria-label={rest['aria-label']}>
      {children}
    </ul>
  );
}

interface ItemContent {
  /** The main line. */
  headline: ReactNode;
  /** A line or two under the headline. */
  supporting?: ReactNode;
  /** A small line above the headline. */
  overline?: ReactNode;
  /** An icon, or a span with `ydw-list-avatar`, an img with `ydw-list-image` or `ydw-list-video`, or a selection control. */
  leading?: ReactNode;
  /** Set when supporting text wraps to two lines, so the item grows to 88px and aligns to the top. */
  threeLine?: boolean;
  className?: string;
}

export interface ListItemProps extends ItemContent {
  /** A status icon or a selection control. */
  trailing?: ReactNode;
  /** A short value at the end. */
  trailingText?: ReactNode;
  /** A second line under `trailingText`, which grows to the headline's size: an amount and its change. */
  trailingSupporting?: ReactNode;
  /** Makes the item a link. */
  href?: string;
  target?: string;
  rel?: string;
  /** Saves the linked file instead of opening it. */
  download?: string | boolean;
  /** `div` for a row on its own, outside a List. */
  as?: 'li' | 'div';
  /** Makes the item a button. */
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  /** Secondary actions, such as icon buttons, kept outside the primary target of a link or button item. */
  actions?: ReactNode;
  /** Set when `leading` or `trailing` is a checkbox, radio or switch: the whole item becomes its label, and a checked checkbox or radio selects the item. */
  control?: boolean;
  /** Marks the current page of a link, or a pressed button. */
  selected?: boolean;
  disabled?: boolean;
}

function lines({ threeLine, supporting, overline }: ItemContent) {
  return threeLine ? 3 : supporting || overline ? 2 : 1;
}

function Text({ headline, supporting, overline }: ItemContent) {
  return (
    <span className="ydw-list-text">
      {overline && <span className="ydw-list-overline">{overline}</span>}
      <span className="ydw-list-headline">{headline}</span>
      {supporting && <span className="ydw-list-supporting">{supporting}</span>}
    </span>
  );
}

export function ListItem(props: ListItemProps) {
  const { leading, trailing, trailingText, trailingSupporting, href, target: linkTarget, rel, download, as: Row = 'li', onClick, actions, control, selected, disabled, className } = props;
  const ripple = useRipple<HTMLElement>(disabled);
  const link = !!href && !disabled;
  const Tag = link ? Anchor : onClick ? 'button' : control ? 'label' : 'div';
  const interactive = Tag !== 'div';
  const itemClass = cx('ydw-list-item', `ydw-list-${lines(props)}`, actions && 'ydw-list-multi', className);
  const target = cx(
    actions ? 'ydw-list-primary' : itemClass,
    interactive && 'ydw-state',
    interactive && (control ? 'ydw-focus-within' : 'ydw-focus'),
  );
  const primary = (
    <Tag
      className={target}
      data-selected={(!actions && selected) || undefined}
      {...(link && { href, target: linkTarget, rel, download })}
      aria-current={link && selected ? 'page' : undefined}
      type={Tag === 'button' ? 'button' : undefined}
      aria-pressed={Tag === 'button' ? selected : undefined}
      disabled={Tag === 'button' ? disabled : undefined}
      aria-disabled={Tag === 'div' || Tag === 'label' ? disabled || undefined : undefined}
      onClick={onClick}
      onPointerDown={interactive ? ripple.handlers.onPointerDown : undefined}
    >
      {interactive && ripple.ripples}
      {leading && <span className="ydw-list-leading">{leading}</span>}
      <Text {...props} />
      {trailingSupporting ? (
        <span className="ydw-list-value">
          <span className="ydw-list-headline">{trailingText}</span>
          <span className="ydw-list-supporting">{trailingSupporting}</span>
        </span>
      ) : (
        trailingText && <span className="ydw-list-trailing-text">{trailingText}</span>
      )}
      {trailing && <span className="ydw-list-trailing">{trailing}</span>}
    </Tag>
  );
  return (
    <Row className="ydw-list-row">
      {actions ? (
        <div className={itemClass} data-selected={selected || undefined} aria-disabled={disabled || undefined}>
          {primary}
          <span className="ydw-list-actions">{actions}</span>
        </div>
      ) : (
        primary
      )}
    </Row>
  );
}

export interface ListGroupProps extends ItemContent {
  /** The nested items, revealed when the group expands. */
  children: ReactNode;
  defaultOpen?: boolean;
}

/** An item that expands and collapses to show nested items, built on a native details element. */
export function ListGroup({ children, defaultOpen, ...content }: ListGroupProps) {
  const ripple = useRipple<HTMLElement>();
  return (
    <li className="ydw-list-row">
      <details className="ydw-list-group" open={defaultOpen}>
        <summary className={cx('ydw-list-item ydw-state ydw-focus', `ydw-list-${lines(content)}`, content.className)} onPointerDown={ripple.handlers.onPointerDown}>
          {ripple.ripples}
          {content.leading && <span className="ydw-list-leading">{content.leading}</span>}
          <Text {...content} />
          <span className="ydw-list-trailing ydw-list-expand">
            <Icon name="keyboard_arrow_down" />
          </span>
        </summary>
        <ul className="ydw-list ydw-list-nested">{children}</ul>
      </details>
    </li>
  );
}
