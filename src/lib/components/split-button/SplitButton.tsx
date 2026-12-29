import type { ReactNode } from 'react';
import { Button, type ButtonSize } from '../button/Button';
import { Icon } from '../icon/Icon';
import { Menu } from '../menu/Menu';
import { cx } from '../../internal/interaction';
import { springToCss } from '../../motion/spring';
import { motionSchemes } from '../../motion/tokens';
import './split-button.css';

export interface SplitButtonProps {
  /** The leading button's label, and its accessible name when `iconOnly`. */
  label: string;
  icon?: ReactNode;
  /** Shows only the icon in the leading button. */
  iconOnly?: boolean;
  /** Called for the main button. */
  onClick?: () => void;
  /** MenuItems for the trailing button. */
  menu: ReactNode;
  /** Names the button that opens the menu. */
  menuLabel?: string;
  /** @default 'filled' */
  variant?: 'filled' | 'tonal' | 'elevated' | 'outlined';
  /** @default 's' */
  size?: ButtonSize;
  disabled?: boolean;
  className?: string;
}

/** M3 turns the chevron with the standard scheme, not the expressive one, so it does not overshoot. */
const chevronSpring = springToCss(motionSchemes.standard.fastSpatial);
const chevronStyle = { transition: `rotate ${chevronSpring.duration}ms ${chevronSpring.easing}, translate ${chevronSpring.duration}ms ${chevronSpring.easing}` };

/**
 * A primary action plus a menu of related ones. While the menu is open the
 * trailing button turns fully round and its chevron turns inwards 180°.
 */
export function SplitButton({ label, icon, iconOnly, onClick, menu, menuLabel = `More ${label} options`, variant = 'filled', size = 's', disabled, className }: SplitButtonProps) {
  return (
    <div className={cx('ydw-split', `ydw-split-${size}`, className)} role="group" aria-label={label}>
      <Button
        variant={variant}
        size={size}
        icon={icon}
        onClick={onClick}
        disabled={disabled}
        aria-label={iconOnly ? label : undefined}
        className={cx('ydw-split-leading', iconOnly && 'ydw-split-icon-only')}
      >
        {iconOnly ? undefined : label}
      </Button>
      <Menu
        aria-label={menuLabel}
        className="ydw-split-menu"
        trigger={(p) => (
          <Button
            {...p}
            variant={variant}
            size={size}
            disabled={disabled}
            aria-label={menuLabel}
            className="ydw-split-trailing"
            icon={<Icon name="keyboard_arrow_down" className="ydw-split-chevron" style={chevronStyle} />}
          />
        )}
      >
        {menu}
      </Menu>
    </div>
  );
}
