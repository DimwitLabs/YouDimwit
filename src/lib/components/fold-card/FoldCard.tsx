import { useState, type HTMLAttributes, type ReactNode } from 'react';
import { Anchor } from '../../internal/link';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './fold-card.css';

export interface FoldCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'onToggle'> {
  /** A Material Symbols name, or your own icon, for the leading circle. */
  icon?: ReactNode;
  /** A step number for the leading circle, when there is no icon. */
  step?: number;
  /** Swaps the leading circle for a check. */
  done?: boolean;
  title: ReactNode;
  /** Text under the title; it truncates. */
  summary?: ReactNode;
  /** How many lines the summary may take: one by default. */
  summaryLines?: 1 | 2;
  /** Sits before the chevron: usually a Tag. */
  badge?: ReactNode;
  defaultOpen?: boolean;
  /** Controls it; pair with `onToggle`. */
  open?: boolean;
  onToggle?: (open: boolean) => void;
  /** Makes the card a link that looks like its folding siblings, with no body. */
  href?: string;
  /** Gives the body the card's full width and full-strength text, for a form or a list. */
  flush?: boolean;
  /** Draws the body only while the card is open, for one that is slow to draw. */
  lazy?: boolean;
  children?: ReactNode;
}

/** A card whose header opens its body, or leads to another page. */
export function FoldCard({ icon, step, done, title, summary, summaryLines = 1, badge, defaultOpen, open, onToggle, href, flush, lazy, children, className, ...rest }: FoldCardProps) {
  const [ownOpen, setOwnOpen] = useState(!!defaultOpen);
  const head = (
    <>
      {(done || icon || step != null) && (
        <span className="ydw-fold-lead" data-done={done || undefined}>
          {done ? <Icon name="check" /> : icon ? <Icon>{icon}</Icon> : step}
        </span>
      )}
      <span className="ydw-fold-text">
        <span className="ydw-fold-title">{title}</span>
        {summary && <span className={cx('ydw-fold-summary', summaryLines === 2 && 'ydw-fold-summary-two')}>{summary}</span>}
      </span>
      {badge}
      <Icon name={href ? 'chevron_right' : 'expand_more'} className="ydw-fold-chevron" />
    </>
  );
  if (href)
    return (
      <Anchor {...rest} href={href} className={cx('ydw-fold ydw-fold-link ydw-fold-head ydw-state ydw-focus', className)}>
        {head}
      </Anchor>
    );
  return (
    <details
      {...rest}
      className={cx('ydw-fold', flush && 'ydw-fold-flush', className)}
      open={open ?? defaultOpen}
      onToggle={(e) => {
        if (e.target !== e.currentTarget) return; // a menu's or another fold's, inside this one
        setOwnOpen(e.currentTarget.open);
        onToggle?.(e.currentTarget.open);
      }}
    >
      <summary className="ydw-fold-head ydw-state ydw-focus">{head}</summary>
      <div className="ydw-fold-body">{(!lazy || (open ?? ownOpen)) && children}</div>
    </details>
  );
}
