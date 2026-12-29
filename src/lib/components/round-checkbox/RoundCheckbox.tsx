import { forwardRef, useEffect, useImperativeHandle, useRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './round-checkbox.css';

export interface RoundCheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label: ReactNode;
  /** Makes the whole thing a tinted, outlined row that fills when checked. */
  row?: boolean;
  /** The label's text size: `large` (16px) by default, `medium` (14px) for dense forms. */
  labelSize?: 'medium' | 'large';
  indeterminate?: boolean;
}

/** A softer checkbox: a rounded square with a check, alone or as a whole row. */
export const RoundCheckbox = forwardRef<HTMLInputElement, RoundCheckboxProps>(function RoundCheckbox(
  { label, row, indeterminate, labelSize, className, ...rest },
  ref,
) {
  const input = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => input.current!);
  useEffect(() => {
    if (input.current) input.current.indeterminate = !!indeterminate;
  }, [indeterminate]);

  return (
    <label className={cx('ydw-round-check', row && 'ydw-round-check-row ydw-state', labelSize === 'medium' && 'ydw-label-medium', className)}>
      <input ref={input} type="checkbox" {...rest} />
      <span className="ydw-round-check-box" aria-hidden="true">
        <Icon name="check" />
      </span>
      <span>{label}</span>
    </label>
  );
});

export interface RoundRadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label: ReactNode;
  /** Makes the whole thing a tinted, outlined row that fills when checked. */
  row?: boolean;
  /** The label's text size: `large` (16px) by default, `medium` (14px) for dense forms. */
  labelSize?: 'medium' | 'large';
}

/** RoundCheckbox as a radio: a circle. Group them with a shared `name`. */
export const RoundRadio = forwardRef<HTMLInputElement, RoundRadioProps>(function RoundRadio({ label, row, labelSize, className, ...rest }, ref) {
  return (
    <label className={cx('ydw-round-check ydw-round-radio', row && 'ydw-round-check-row ydw-state', labelSize === 'medium' && 'ydw-label-medium', className)}>
      <input ref={ref} type="radio" {...rest} />
      <span className="ydw-round-check-box" aria-hidden="true">
        <Icon name="check" />
      </span>
      <span>{label}</span>
    </label>
  );
});
