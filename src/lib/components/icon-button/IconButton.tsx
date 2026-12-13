import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { chain, cx, useRipple } from '../../internal/interaction';
import type { ButtonSize } from '../button/Button';
import './icon-button.css';

export type IconButtonVariant = 'standard' | 'filled' | 'tonal' | 'outlined';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  /** Required: an icon alone has no accessible name. */
  'aria-label': string;
  variant?: IconButtonVariant;
  size?: ButtonSize;
  width?: 'narrow' | 'default' | 'wide';
  shape?: 'round' | 'square';
  /** Makes it a toggle: sets aria-pressed and swaps round and square when selected. */
  selected?: boolean;
  /** Renders a link that looks like an icon button. */
  href?: string;
  target?: string;
  rel?: string;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, variant = 'standard', size = 's', width = 'default', shape = 'round', selected, className, onPointerDown, type = 'button', href, target, rel, ...rest },
  ref,
) {
  const ripple = useRipple<HTMLElement>(rest.disabled);
  const classes = cx('ydw-icon-button ydw-state ydw-focus ydw-target', `ydw-icon-button-${variant}`, `ydw-size-${size}`, `ydw-width-${width}`, `ydw-shape-${shape}`, className);
  if (href)
    return (
      <a href={href} target={target} rel={rel} aria-label={rest['aria-label']} title={rest.title} className={classes} onPointerDown={ripple.handlers.onPointerDown}>
        {ripple.ripples}
        {icon}
      </a>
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
