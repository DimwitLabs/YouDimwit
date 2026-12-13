import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './switch.css';

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Shows a check on the handle when on, and a cross when off. */
  icons?: boolean;
  label?: ReactNode;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch({ icons, label, className, ...rest }, ref) {
  const control = (
    <span className={cx('ydw-switch', icons && 'ydw-switch-icons', !label && className)}>
      <input ref={ref} type="checkbox" role="switch" className="ydw-switch-input" {...rest} />
      <span className="ydw-switch-track" aria-hidden="true">
        <span className="ydw-switch-handle">
          {icons && (
            <>
              <Icon name="check" className="ydw-switch-on" />
              <Icon name="close" className="ydw-switch-off" />
            </>
          )}
        </span>
      </span>
    </span>
  );
  if (!label) return control;
  return (
    <label className={cx('ydw-switch-label', className)}>
      <span>{label}</span>
      {control}
    </label>
  );
});
