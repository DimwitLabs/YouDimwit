import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type PointerEvent, type ReactNode, type Ref } from 'react';
import { Anchor } from '../../internal/link';
import { chain, cx, useRipple } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './chip.css';

/** Filter and input chips have the Expressive shapes and colours; assist and suggestion chips stay baseline, and M3 Expressive suggests extra-small buttons instead. */
export type ChipVariant = 'assist' | 'filter' | 'input' | 'suggestion';

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** `assist` starts something, `filter` toggles, `input` stands for something typed, `suggestion` offers a reply. @default 'assist' */
  variant?: ChipVariant;
  icon?: ReactNode;
  /** Input chips only: a 24px image or initial for a person. The chip becomes fully rounded. */
  avatar?: ReactNode;
  /** A shadow in place of the outline, for a chip over an image. */
  elevated?: boolean;
  /** Filter and input chips only. A filter chip shows a check in place of its icon when selected. */
  selected?: boolean;
  /** Input chips only: shows a remove button that calls this. */
  onRemove?: () => void;
  /** Renders a link that looks like a chip. With `disabled` it stays a button. */
  href?: string;
  target?: string;
  rel?: string;
  /** A second target at the end of the chip, such as a `ChipAction` that opens a menu of more filters. */
  action?: ReactNode;
}

/** A label too long for its chip shows in full on hover. Set each time, as the label may have changed. */
const titleIfCut = (e: PointerEvent<HTMLElement>) => {
  const label = e.currentTarget.querySelector<HTMLElement>('.ydw-chip-label');
  if (label) e.currentTarget.title = label.scrollWidth > label.clientWidth ? (label.textContent ?? '') : '';
};

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  { variant = 'assist', icon, avatar, elevated, selected, onRemove, action, className, children, onPointerDown, onPointerEnter, type = 'button', href, target, rel, ...rest },
  ref,
) {
  const ripple = useRipple<HTMLElement>(rest.disabled);
  const toggles = variant === 'filter';
  const leading = toggles && selected ? <Icon name="check" /> : icon;
  const trailing = onRemove ? (
    <ChipAction icon="close" aria-label={`Remove ${typeof children === 'string' ? children : ''}`.trim()} onClick={onRemove} disabled={rest.disabled} />
  ) : (
    action
  );
  const shared = {
    'data-selected': selected || undefined,
    ...rest,
    onPointerDown: chain(ripple.handlers.onPointerDown, onPointerDown),
    onPointerEnter: rest.title === undefined ? chain(titleIfCut, onPointerEnter) : onPointerEnter,
    className: cx(
      'ydw-chip ydw-state ydw-focus ydw-target',
      `ydw-chip-${variant}`,
      (variant === 'filter' || variant === 'input') && 'ydw-chip-expressive',
      elevated && 'ydw-chip-elevated',
      avatar ? 'ydw-chip-has-avatar' : leading && 'ydw-chip-has-icon',
      trailing && 'ydw-chip-has-action',
      !trailing && className,
    ),
  };
  const content = (
    <>
      {ripple.ripples}
      {avatar ? <span className="ydw-chip-avatar">{avatar}</span> : leading && <span className="ydw-chip-icon">{leading}</span>}
      <span className="ydw-chip-label">{children}</span>
    </>
  );
  const chip =
    href && !rest.disabled ? (
      <Anchor ref={ref as Ref<HTMLAnchorElement>} {...(shared as unknown as AnchorHTMLAttributes<HTMLAnchorElement>)} href={href} target={target} rel={rel} aria-current={selected ? 'true' : undefined}>
        {content}
      </Anchor>
    ) : (
      <button ref={ref} type={type} aria-pressed={toggles ? !!selected : undefined} {...shared}>
        {content}
      </button>
    );
  if (!trailing) return chip;
  return (
    <span className={cx('ydw-chip-group', className)} data-selected={selected || undefined} data-disabled={rest.disabled || undefined}>
      {chip}
      {trailing}
    </span>
  );
});

export interface ChipActionProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** A Material Symbols name, such as `arrow_drop_down`, or your own icon. */
  icon: ReactNode;
  'aria-label': string;
}

/** The trailing target of a chip, passed as its `action`. Spread a `Menu` trigger's props on it to open more options. */
export const ChipAction = forwardRef<HTMLButtonElement, ChipActionProps>(function ChipAction({ icon, className, type = 'button', ...rest }, ref) {
  return (
    <button ref={ref} type={type} {...rest} className={cx('ydw-chip-action ydw-state ydw-focus ydw-target', className)}>
      <Icon>{icon}</Icon>
    </button>
  );
});

export function ChipSet({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <div className="ydw-chip-set" role="group" aria-label={label}>
      {children}
    </div>
  );
}
