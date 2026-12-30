import { forwardRef, useContext, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type MouseEvent, type ReactNode, type Ref } from 'react';
import { ButtonVariantContext } from '../../internal/buttonVariant';
import { Anchor } from '../../internal/link';
import { chain, cx, useRipple } from '../../internal/interaction';
import { LoadingIndicator } from '../loading-indicator/LoadingIndicator';
import './button.css';

export type ButtonVariant = 'filled' | 'tonal' | 'elevated' | 'outlined' | 'text';
export type ButtonSize = 'xs' | 's' | 'm' | 'l' | 'xl';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** How much it stands out: one `filled` button per screen, the rest quieter. `outlined` by default inside a Banner. @default 'filled' */
  variant?: ButtonVariant;
  /** 32, 40, 56, 96 or 136px high. @default 's' */
  size?: ButtonSize;
  /** `square` has rounded corners; a selected toggle swaps the two. @default 'round' */
  shape?: 'round' | 'square';
  /** One icon, leading by default; M3 asks for a filled glyph once a toggle is selected, which this sets. */
  icon?: ReactNode;
  /** Puts the icon after the label, for menu triggers; M3 otherwise keeps icons leading. */
  trailingIcon?: boolean;
  /** Makes it a toggle button: sets aria-pressed and swaps round and square when selected. M3 has no text toggle. */
  selected?: boolean;
  /** `danger` turns any variant red, for destructive actions. */
  tone?: 'danger';
  /** Shows a loading indicator in place of the content, at the same width, and ignores presses. It keeps focus, which `disabled` would drop. */
  loading?: boolean;
  /** Fills the width it is given. */
  fullWidth?: boolean;
  /** Renders a link that looks like a button. With `disabled` it stays a button, since a link cannot be disabled. */
  href?: string;
  target?: string;
  rel?: string;
  download?: string | boolean;
}

/** preventDefault also stops a submit button from sending its form again. */
const ignore = (e: MouseEvent) => {
  e.preventDefault();
  e.stopPropagation();
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant: ownVariant, size = 's', shape = 'round', icon, trailingIcon, selected, tone, loading, fullWidth, className, children, onPointerDown, type = 'button', href, target, rel, download, ...rest },
  ref,
) {
  const usualVariant = useContext(ButtonVariantContext);
  const variant = ownVariant ?? usualVariant;
  const ripple = useRipple<HTMLElement>(rest.disabled || loading);
  const classes = cx('ydw-button ydw-state ydw-focus ydw-target', `ydw-button-${variant}`, `ydw-size-${size}`, `ydw-shape-${shape}`, trailingIcon && 'ydw-button-trailing', tone && `ydw-tone-${tone}`, loading && 'ydw-button-loading', fullWidth && 'ydw-button-full', className);
  const content = (
    <>
      {ripple.ripples}
      {icon && <span className="ydw-button-icon">{icon}</span>}
      {children != null && <span className="ydw-button-label">{children}</span>}
      {loading && (
        <span className="ydw-button-spinner" aria-hidden="true">
          <LoadingIndicator aria-label="Loading" />
        </span>
      )}
    </>
  );
  const wantsFocus = rest.autoFocus || undefined;
  const busy = loading && { 'aria-busy': true, 'aria-disabled': true, onClick: ignore };
  if (href && !rest.disabled) {
    const { disabled: _, ...link } = rest;
    return (
      <Anchor
        ref={ref as Ref<HTMLAnchorElement>}
        {...(link as AnchorHTMLAttributes<HTMLAnchorElement>)}
        {...busy}
        data-autofocus={wantsFocus}
        href={href}
        target={target}
        rel={rel}
        download={download}
        className={classes}
        onPointerDown={chain(ripple.handlers.onPointerDown, onPointerDown as AnchorHTMLAttributes<HTMLAnchorElement>['onPointerDown'])}
      >
        {content}
      </Anchor>
    );
  }
  return (
    <button
      ref={ref}
      type={type}
      aria-pressed={selected}
      data-selected={selected || undefined}
      {...rest}
      {...busy}
      data-autofocus={wantsFocus}
      onPointerDown={chain(ripple.handlers.onPointerDown, onPointerDown)}
      className={classes}
    >
      {content}
    </button>
  );
});
