import type { ReactNode } from 'react';
import { Button, type ButtonSize } from '../button/Button';
import { Icon } from '../icon/Icon';
import { Menu } from '../menu/Menu';
import { cx } from '../../internal/interaction';
import './split-button.css';

export interface SplitButtonProps {
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
  /** MenuItems for the trailing button. */
  menu: ReactNode;
  menuLabel?: string;
  variant?: 'filled' | 'tonal' | 'elevated' | 'outlined';
  size?: ButtonSize;
  disabled?: boolean;
  className?: string;
}

/** A primary action plus a menu of related ones. The trailing button turns round and its chevron flips while the menu is open. */
export function SplitButton({ label, icon, onClick, menu, menuLabel = `More ${label} options`, variant = 'filled', size = 's', disabled, className }: SplitButtonProps) {
  return (
    <div className={cx('ydw-split', `ydw-split-${size}`, className)} role="group" aria-label={label}>
      <Button variant={variant} size={size} icon={icon} onClick={onClick} disabled={disabled} className="ydw-split-leading">
        {label}
      </Button>
      <Menu
        aria-label={menuLabel}
        trigger={(p) => (
          <Button {...p} variant={variant} size={size} disabled={disabled} aria-label={menuLabel} className="ydw-split-trailing" icon={<Icon name="keyboard_arrow_down" className="ydw-split-chevron" />} />
        )}
      >
        {menu}
      </Menu>
    </div>
  );
}
