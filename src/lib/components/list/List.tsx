import type { MouseEvent, ReactNode } from 'react';
import { cx, useRipple } from '../../internal/interaction';
import './list.css';

export interface ListProps {
  /** Expressive segmented list: each item is its own rounded segment, 2px apart. */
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

export interface ListItemProps {
  headline: ReactNode;
  supporting?: ReactNode;
  overline?: ReactNode;
  leading?: ReactNode;
  /** Trailing icon or control, such as a checkbox or switch. */
  trailing?: ReactNode;
  trailingText?: ReactNode;
  /** Makes the whole item a link. */
  href?: string;
  /** Makes the whole item a button. Don't combine with an interactive `trailing` control. */
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  selected?: boolean;
  disabled?: boolean;
  /** Set when supporting text wraps to two lines, so the item grows to 88px and aligns to the top. */
  threeLine?: boolean;
  className?: string;
}

export function ListItem({ headline, supporting, overline, leading, trailing, trailingText, href, onClick, selected, disabled, threeLine, className }: ListItemProps) {
  const ripple = useRipple<HTMLElement>(disabled);
  const interactive = !!(href || onClick);
  const lines = threeLine ? 3 : supporting || overline ? 2 : 1;
  const body = (
    <>
      {interactive && ripple.ripples}
      {leading && <span className="ydw-list-leading">{leading}</span>}
      <span className="ydw-list-text">
        {overline && <span className="ydw-list-overline">{overline}</span>}
        <span className="ydw-list-headline">{headline}</span>
        {supporting && <span className="ydw-list-supporting">{supporting}</span>}
      </span>
      {trailingText && <span className="ydw-list-trailing-text">{trailingText}</span>}
      {trailing && <span className="ydw-list-trailing">{trailing}</span>}
    </>
  );
  const itemClass = cx('ydw-list-item', `ydw-list-${lines}`, interactive && 'ydw-state ydw-focus', className);
  const shared = {
    className: itemClass,
    'data-selected': selected || undefined,
    onPointerDown: interactive ? ripple.handlers.onPointerDown : undefined,
  };
  return (
    <li className="ydw-list-row">
      {href && !disabled ? (
        <a href={href} {...shared} aria-current={selected ? 'page' : undefined} onClick={onClick}>
          {body}
        </a>
      ) : onClick ? (
        <button type="button" {...shared} aria-pressed={selected} disabled={disabled} onClick={onClick}>
          {body}
        </button>
      ) : (
        <div {...shared} aria-disabled={disabled || undefined}>
          {body}
        </div>
      )}
    </li>
  );
}
