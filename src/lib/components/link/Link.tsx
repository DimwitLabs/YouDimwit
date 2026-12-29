import type { AnchorHTMLAttributes } from 'react';
import { Anchor } from '../../internal/link';
import { cx } from '../../internal/interaction';
import './link.css';

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {}

/** An inline text link; it takes the size of the text around it. */
export function Link({ className, ...rest }: LinkProps) {
  return <Anchor {...rest} className={cx('ydw-link ydw-focus', className)} />;
}
