import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import { Anchor } from '../../internal/link';
import { cx } from '../../internal/interaction';
import './link.css';

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Without it, and with `onClick`, the link is a button that looks like a link: "Sign out instead". */
  href?: string;
  /** Buttons only. */
  disabled?: boolean;
}

/** An inline text link; it takes the size of the text around it. */
export function Link({ className, disabled, ...rest }: LinkProps) {
  const classes = cx('ydw-link ydw-focus', className);
  if (!rest.href && rest.onClick) return <button {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)} type="button" disabled={disabled} className={classes} />;
  return <Anchor {...rest} className={classes} />;
}
