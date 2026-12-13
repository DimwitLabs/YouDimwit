import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { chain, cx, useRipple } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './chip.css';

export type ChipVariant = 'assist' | 'filter' | 'input' | 'suggestion';

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ChipVariant;
  icon?: ReactNode;
  elevated?: boolean;
  /** Filter and input chips only. A filter chip shows a check in place of its icon when selected. */
  selected?: boolean;
  /** Input chips only: shows a remove button that calls this. */
  onRemove?: () => void;
}

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  { variant = 'assist', icon, elevated, selected, onRemove, className, children, onPointerDown, type = 'button', ...rest },
  ref,
) {
  const ripple = useRipple<HTMLButtonElement>(rest.disabled);
  const toggles = variant === 'filter';
  const leading = toggles && selected ? <Icon name="check" /> : icon;
  const chip = (
    <button
      ref={ref}
      type={type}
      aria-pressed={toggles ? !!selected : undefined}
      data-selected={selected || undefined}
      {...rest}
      onPointerDown={chain(ripple.handlers.onPointerDown, onPointerDown)}
      className={cx(
        'ydw-chip ydw-state ydw-focus ydw-target',
        `ydw-chip-${variant}`,
        elevated && 'ydw-chip-elevated',
        leading && 'ydw-chip-has-icon',
        onRemove && 'ydw-chip-has-remove',
        !onRemove && className,
      )}
    >
      {ripple.ripples}
      {leading && <span className="ydw-chip-icon">{leading}</span>}
      <span className="ydw-chip-label">{children}</span>
    </button>
  );
  if (!onRemove) return chip;
  return (
    <span className={cx('ydw-chip-group', className)} data-selected={selected || undefined}>
      {chip}
      <button type="button" className="ydw-chip-remove ydw-state ydw-focus ydw-target" aria-label={`Remove ${typeof children === 'string' ? children : ''}`.trim()} onClick={onRemove} disabled={rest.disabled}>
        <Icon name="close" />
      </button>
    </span>
  );
});

export function ChipSet({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <div className="ydw-chip-set" role="group" aria-label={label}>
      {children}
    </div>
  );
}
