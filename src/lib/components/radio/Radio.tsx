import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import './radio.css';

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: ReactNode;
}

/** Group radios with a shared `name`; arrow keys then move between them natively. */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio({ label, className, ...rest }, ref) {
  const control = (
    <span className={cx('ydw-radio', !label && className)}>
      <input ref={ref} type="radio" className="ydw-radio-input" {...rest} />
      <span className="ydw-radio-icon" aria-hidden="true" />
    </span>
  );
  if (!label) return control;
  return (
    <label className={cx('ydw-radio-label', className)}>
      {control}
      <span>{label}</span>
    </label>
  );
});
