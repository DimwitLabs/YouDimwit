import type { ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import './button-group.css';

export interface ButtonGroupProps {
  /** Connected groups replace segmented buttons: 2px apart, sharing one rounded outline. */
  connected?: boolean;
  'aria-label': string;
  children: ReactNode;
  className?: string;
}

/**
 * Lays out Buttons or IconButtons as a group. Pressing one widens it and its
 * neighbours give way. For single or multi-select, pass `selected` to each button.
 */
export function ButtonGroup({ connected, children, className, ...rest }: ButtonGroupProps) {
  return (
    <div role="group" aria-label={rest['aria-label']} className={cx('ydw-button-group', connected && 'ydw-button-group-connected', className)}>
      {children}
    </div>
  );
}
