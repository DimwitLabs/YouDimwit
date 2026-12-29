import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { useControlText } from '../../internal/controlText';
import { cx } from '../../internal/interaction';
import './radio.css';

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: ReactNode;
  /** A line under the label, read out as the control's description. */
  supporting?: ReactNode;
  /** The label's text size: `large` (16px) by default, `medium` (14px) for dense forms. */
  labelSize?: 'medium' | 'large';
}

/** Group radios with a shared `name`; arrow keys then move between them natively. */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio({ label, supporting, labelSize, className, ...rest }, ref) {
  const { text, named } = useControlText(label, supporting);
  const control = (
    <span className={cx('ydw-radio', !label && className)}>
      <input ref={ref} type="radio" className="ydw-radio-input" {...named} {...rest} />
      <span className="ydw-radio-icon" aria-hidden="true" />
    </span>
  );
  if (!label) return control;
  return (
    <label className={cx('ydw-radio-label', labelSize === 'medium' && 'ydw-label-medium', className)}>
      {control}
      {text}
    </label>
  );
});
