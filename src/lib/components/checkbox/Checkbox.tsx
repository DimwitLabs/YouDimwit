import { forwardRef, useEffect, useImperativeHandle, useRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { useControlText } from '../../internal/controlText';
import { cx } from '../../internal/interaction';
import './checkbox.css';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Shows a dash: some of the things it stands for are on. */
  indeterminate?: boolean;
  /** Turns it red and sets aria-invalid. */
  error?: boolean;
  /** Wraps the box in a label, so the text toggles it too. */
  label?: ReactNode;
  /** A line under the label, read out as the control's description. */
  supporting?: ReactNode;
  /** The label's text size: `large` (16px) by default, `medium` (14px) for dense forms. */
  labelSize?: 'medium' | 'large';
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { indeterminate, error, label, supporting, labelSize, className, ...rest },
  ref,
) {
  const input = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => input.current!);
  useEffect(() => {
    if (input.current) input.current.indeterminate = !!indeterminate;
  }, [indeterminate]);

  const { text, named } = useControlText(label, supporting);

  const box = (
    <span className={cx('ydw-checkbox', error && 'ydw-checkbox-error', !label && className)}>
      <input ref={input} type="checkbox" aria-invalid={error || undefined} className="ydw-checkbox-input" {...named} {...rest} />
      <svg className="ydw-checkbox-box" viewBox="0 0 18 18" aria-hidden="true">
        <path className="ydw-checkbox-check" d="M4.5 9.3 7.6 12.3 13.6 6.2" pathLength={1} />
        <path className="ydw-checkbox-dash" d="M5 9h8" pathLength={1} />
      </svg>
    </span>
  );
  if (!label) return box;
  return (
    <label className={cx('ydw-checkbox-label', labelSize === 'medium' && 'ydw-label-medium', className)}>
      {box}
      {text}
    </label>
  );
});
