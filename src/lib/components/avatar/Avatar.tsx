import type { AnchorHTMLAttributes, ButtonHTMLAttributes, HTMLAttributes, MouseEvent, Ref } from 'react';
import { Anchor } from '../../internal/link';
import { chain, cx, useRipple } from '../../internal/interaction';
import './avatar.css';

export interface AvatarProps extends Omit<HTMLAttributes<HTMLElement>, 'onClick' | 'children'> {
  /** The accessible name, and the source of the initials when there is no image. For one that opens or goes somewhere, say so with `aria-label`. */
  name: string;
  /** The picture. The initials show until it loads, and stay if it fails. */
  src?: string;
  /** Diameter in px. @default 40 */
  size?: number;
  /** Makes it a link. */
  href?: string;
  /** Makes it a button, such as the trigger of an account menu. */
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  /** Makes it a button too; a Menu's trigger props carry it. */
  popoverTarget?: string;
  ref?: Ref<HTMLElement>;
}

/** A person as a circle: their picture, or up to two initials. */
export function Avatar({ name, src, size = 40, href, onClick, className, style, onPointerDown, popoverTarget, ref, ...rest }: AvatarProps) {
  const ripple = useRipple<HTMLElement>();
  const initials = name.trim().split(/\s+/).slice(0, 2).map((w) => [...w][0]).join('').toUpperCase();
  const interactive = !!(href || onClick || popoverTarget);
  const shared = {
    'aria-label': name,
    ...rest,
    onClick,
    onPointerDown: interactive ? chain(ripple.handlers.onPointerDown, onPointerDown) : onPointerDown,
    className: cx('ydw-avatar', interactive && 'ydw-avatar-interactive ydw-state ydw-focus ydw-target', className),
    style: { width: size, height: size, fontSize: size * 0.36, ...style },
  };
  const content = (
    <>
      {interactive && ripple.ripples}
      {initials}
      {src && <img src={src} alt="" />}
    </>
  );
  if (href) return <Anchor {...(shared as AnchorHTMLAttributes<HTMLAnchorElement>)} ref={ref as Ref<HTMLAnchorElement>} href={href}>{content}</Anchor>;
  if (interactive) return <button type="button" {...(shared as ButtonHTMLAttributes<HTMLButtonElement>)} ref={ref as Ref<HTMLButtonElement>} popoverTarget={popoverTarget}>{content}</button>;
  return <span role="img" {...shared} ref={ref}>{content}</span>;
}
