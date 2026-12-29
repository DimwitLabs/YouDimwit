import type { ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import './status-line.css';

export interface StatusLineProps {
  /** The dot's colour. The words must say the state too, since colour alone does not. @default 'neutral' */
  tone?: 'neutral' | 'success' | 'warning' | 'error';
  /** "Running, up to date". */
  children: ReactNode;
  className?: string;
}

/** A dot and a few words in running text: whether a thing is up. For a label with a fill use a Tag. */
export function StatusLine({ tone = 'neutral', children, className }: StatusLineProps) {
  return <span className={cx('ydw-status-line', `ydw-status-line-${tone}`, className)}>{children}</span>;
}
