import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { chain, cx, useRipple } from '../../internal/interaction';
import { atLeast, useBreakpoint } from '../../internal/breakpoint';
import './fab.css';

/** `surface` is a baseline style that M3 Expressive no longer recommends. */
export type FabColor = 'primary-container' | 'secondary-container' | 'tertiary-container' | 'primary' | 'secondary' | 'tertiary' | 'surface';
/** `s` is the 56dp FAB, `m` the 80dp medium FAB, `l` the 96dp large FAB; `xs` is the 40dp small FAB, no longer recommended and icon-only. */
export type FabSize = 'xs' | 's' | 'm' | 'l';

export interface FabProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Required unless it is an extended FAB, which may be label-only. */
  icon?: ReactNode;
  /** The container colour; the `-container` ones are quieter. @default 'primary-container' */
  color?: FabColor;
  /** 56, 80 or 96px. @default 's' */
  size?: FabSize;
  /** Makes it an extended FAB; the label is also its accessible name. */
  label?: string;
  /** Extended FABs only: false collapses it to an icon-only FAB, keeping the label as its name. `auto` shows the label from the expanded window size (840px) up. @default true */
  expanded?: boolean | 'auto';
  /** Drops the shadow, for FABs placed on a surface such as a toolbar. */
  lowered?: boolean;
  /** Sits beside a floating toolbar: level 1 elevation (level 2 for the medium FAB), from FloatingToolbarFabTokens. */
  toolbar?: boolean;
}

export const Fab = forwardRef<HTMLButtonElement, FabProps>(function Fab(
  { icon, color = 'primary-container', size = 's', label, expanded: expandedProp = true, lowered, toolbar, className, onPointerDown, type = 'button', ...rest },
  ref,
) {
  const ripple = useRipple<HTMLButtonElement>(rest.disabled);
  const extended = label != null;
  const wide = atLeast(useBreakpoint(), 'expanded');
  const expanded = expandedProp === 'auto' ? wide : expandedProp;
  return (
    <button
      ref={ref}
      type={type}
      aria-label={extended ? label : rest['aria-label']}
      {...rest}
      data-expanded={extended && (expanded || !icon) ? '' : undefined}
      onPointerDown={chain(ripple.handlers.onPointerDown, onPointerDown)}
      className={cx('ydw-fab ydw-state ydw-focus', `ydw-fab-${color}`, `ydw-fab-${size}`, extended && 'ydw-fab-extended', lowered && 'ydw-fab-lowered', toolbar && 'ydw-fab-toolbar', className)}
    >
      {ripple.ripples}
      {icon && <span className="ydw-fab-icon">{icon}</span>}
      {extended && (
        <span className="ydw-fab-label" aria-hidden="true">
          <span>{label}</span>
        </span>
      )}
    </button>
  );
});
