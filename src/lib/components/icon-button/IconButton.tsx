import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode, type Ref } from 'react';
import { Anchor } from '../../internal/link';
import { chain, cx, useRipple } from '../../internal/interaction';
import type { ButtonSize } from '../button/Button';
import './icon-button.css';

export type IconButtonVariant = 'standard' | 'filled' | 'tonal' | 'outlined';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Default buttons show it filled; toggles show it outlined until selected. */
  icon: ReactNode;
  /** Required: an icon alone has no accessible name. On the web M3 also wants a tooltip, so wrap it in Tooltip. */
  'aria-label': string;
  /** How much it stands out: `standard` has no container. @default 'standard' */
  variant?: IconButtonVariant;
  /** 32, 40, 56, 96 or 136px high. @default 's' */
  size?: ButtonSize;
  /** The container's width against its height. @default 'default' */
  width?: 'narrow' | 'default' | 'wide';
  /** `square` has rounded corners; a selected toggle swaps the two. @default 'round' */
  shape?: 'round' | 'square';
  /** Makes it a toggle: sets aria-pressed and swaps round and square when selected. */
  selected?: boolean;
  /** `danger` turns any variant red, for destructive actions. */
  tone?: 'danger';
  /** Renders a link that looks like an icon button. */
  href?: string;
  target?: string;
  rel?: string;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, variant = 'standard', size = 's', width = 'default', shape = 'round', selected, tone, className, onPointerDown, type = 'button', href, target, rel, ...rest },
  ref,
) {
  const ripple = useRipple<HTMLElement>(rest.disabled);
  const classes = cx('ydw-icon-button ydw-state ydw-focus ydw-target', `ydw-icon-button-${variant}`, `ydw-size-${size}`, `ydw-width-${width}`, `ydw-shape-${shape}`, tone && `ydw-tone-${tone}`, className);
  if (href)
    return (
      <Anchor
        ref={ref as Ref<HTMLAnchorElement>}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
        href={href}
        target={target}
        rel={rel}
        className={classes}
        onPointerDown={chain(ripple.handlers.onPointerDown, onPointerDown as AnchorHTMLAttributes<HTMLAnchorElement>['onPointerDown'])}
      >
        {ripple.ripples}
        {icon}
      </Anchor>
    );
  return (
    <button
      ref={ref}
      type={type}
      aria-pressed={selected}
      data-selected={selected || undefined}
      {...rest}
      onPointerDown={chain(ripple.handlers.onPointerDown, onPointerDown)}
      className={classes}
    >
      {ripple.ripples}
      {icon}
    </button>
  );
});
