import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ComponentProps, ReactNode, Ref } from 'react';
import { chain, cx, useRipple } from '../../internal/interaction';
import { Anchor } from '../../internal/link';
import { Icon } from '../icon/Icon';
import './tag.css';

export interface TagProps extends ComponentProps<'span'> {
  /** The same names as Banner and Snackbar. `positive` and `negative` are the older names of `success` and `error`. @default 'neutral' */
  tone?: 'neutral' | 'info' | 'success' | 'warning' | 'error' | 'tertiary' | 'positive' | 'negative';
  /** 22, 24 or 32px high. @default 'm' */
  size?: 's' | 'm' | 'l';
  /** `square` has an 8px corner. @default 'round' */
  shape?: 'round' | 'square';
  /** Fills with the tone's strong colour instead of its container. */
  solid?: boolean;
  /** Uppercase with wider tracking. */
  caps?: boolean;
  /** A small status dot before the text. */
  dot?: boolean;
  /** A Material Symbols name or your own icon. */
  icon?: ReactNode;
  /** Makes it a link. With `onClick` instead, or as a menu's trigger, it is a button. */
  href?: string;
  target?: string;
  rel?: string;
  download?: string | boolean;
  /** Greys out a pressable tag and ignores presses; a link becomes a plain label. */
  disabled?: boolean;
  /** Set by a menu's trigger props. */
  popoverTarget?: string;
  children: ReactNode;
}

/** A label for a status or category, which can also be pressed to change it. For a choice, a filter or an action use a Chip. */
export function Tag({ tone = 'neutral', size = 'm', shape = 'round', solid, caps, dot, icon, href, target, rel, download, disabled, onClick, popoverTarget, onPointerDown, ref, children, className, ...rest }: TagProps) {
  const ripple = useRipple<HTMLElement>(disabled);
  const interactive = !!((href && !disabled) || onClick || popoverTarget);
  const shared = {
    ...rest,
    onClick,
    onPointerDown: interactive ? chain(ripple.handlers.onPointerDown, onPointerDown) : onPointerDown,
    'aria-disabled': (disabled && !interactive) || rest['aria-disabled'],
    className: cx('ydw-tag', `ydw-tag-${tone === 'success' ? 'positive' : tone === 'error' ? 'negative' : tone}`, `ydw-tag-${size}`, shape === 'square' && 'ydw-tag-square', solid && 'ydw-tag-solid', caps && 'ydw-tag-caps', interactive && 'ydw-tag-interactive ydw-state ydw-focus ydw-target', className),
  };
  const content = (
    <>
      {interactive && ripple.ripples}
      {dot && <span className="ydw-tag-dot" />}
      {icon && <Icon>{icon}</Icon>}
      {children}
    </>
  );
  if (href && !disabled) return <Anchor {...(shared as AnchorHTMLAttributes<HTMLAnchorElement>)} ref={ref as Ref<HTMLAnchorElement>} href={href} target={target} rel={rel} download={download}>{content}</Anchor>;
  if (interactive) return <button type="button" {...(shared as ButtonHTMLAttributes<HTMLButtonElement>)} ref={ref as Ref<HTMLButtonElement>} popoverTarget={popoverTarget} disabled={disabled}>{content}</button>;
  return <span {...shared} ref={ref}>{content}</span>;
}
