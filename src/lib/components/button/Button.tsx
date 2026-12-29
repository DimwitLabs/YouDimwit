import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { chain, cx, useRipple } from '../../internal/interaction';
import './button.css';

export type ButtonVariant = 'filled' | 'tonal' | 'elevated' | 'outlined' | 'text';
export type ButtonSize = 'xs' | 's' | 'm' | 'l' | 'xl';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: 'round' | 'square';
  /** One icon, leading by default; M3 asks for a filled glyph once a toggle is selected, which this sets. */
  icon?: ReactNode;
  /** Puts the icon after the label, for menu triggers; M3 otherwise keeps icons leading. */
  trailingIcon?: boolean;
  /** Makes it a toggle button: sets aria-pressed and swaps round and square when selected. M3 has no text toggle. */
  selected?: boolean;
  /** `danger` turns any variant red, for destructive actions. */
  tone?: 'danger';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'filled', size = 's', shape = 'round', icon, trailingIcon, selected, tone, className, children, onPointerDown, type = 'button', ...rest },
  ref,
) {
  const ripple = useRipple<HTMLButtonElement>(rest.disabled);
  return (
    <button
      ref={ref}
      type={type}
      aria-pressed={selected}
      data-selected={selected || undefined}
      {...rest}
      onPointerDown={chain(ripple.handlers.onPointerDown, onPointerDown)}
      className={cx('ydw-button ydw-state ydw-focus ydw-target', `ydw-button-${variant}`, `ydw-size-${size}`, `ydw-shape-${shape}`, trailingIcon && 'ydw-button-trailing', tone && `ydw-tone-${tone}`, className)}
    >
      {ripple.ripples}
      {icon && <span className="ydw-button-icon">{icon}</span>}
      {children != null && <span className="ydw-button-label">{children}</span>}
    </button>
  );
});
