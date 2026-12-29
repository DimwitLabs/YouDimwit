import { useId, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './icon-picker.css';

export interface IconChoice {
  /** What `onChange` gives back. */
  value: string;
  /** Your own icon; the value is read as a Material Symbols name when omitted. */
  icon?: ReactNode;
  /** The spoken name; made from the value when omitted. */
  label?: string;
}

export interface IconPickerProps {
  /** Material Symbols names, or choices with their own icon and label. */
  icons: (string | IconChoice)[];
  value: string;
  onChange: (value: string) => void;
  /** The form name; made up when omitted. */
  name?: string;
  disabled?: boolean;
  /** What the icon is for. */
  'aria-label': string;
  className?: string;
}

/** A grid of icons to pick one from. Arrow keys move between them, as in any group of radio buttons. */
export function IconPicker({ icons, value, onChange, name, disabled, className, 'aria-label': label }: IconPickerProps) {
  const own = useId();
  return (
    <div role="radiogroup" aria-label={label} className={cx('ydw-icon-picker', className)}>
      {icons.map((i) => (typeof i === 'string' ? { value: i } : i)).map((i: IconChoice) => (
        <label key={i.value} className="ydw-icon-choice ydw-state ydw-focus-within">
          <input type="radio" name={name ?? own} value={i.value} checked={value === i.value} disabled={disabled} onChange={() => onChange(i.value)} aria-label={i.label ?? i.value.replaceAll('_', ' ')} />
          <Icon filled={value === i.value}>{i.icon ?? i.value}</Icon>
        </label>
      ))}
    </div>
  );
}
