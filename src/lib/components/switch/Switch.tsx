import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { useControlText } from '../../internal/controlText';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './switch.css';

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** `true` shows a check on the handle when on and a cross when off; `'selected'` shows only the check. */
  icons?: boolean | 'selected';
  label?: ReactNode;
  /** A line under the label, read out as the control's description. */
  supporting?: ReactNode;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch({ icons, label, supporting, className, ...rest }, ref) {
  const { text, named } = useControlText(label, supporting);
  const control = (
    <span className={cx('ydw-switch', icons === true && 'ydw-switch-icons', !label && className)}>
      <input ref={ref} type="checkbox" role="switch" className="ydw-switch-input" {...named} {...rest} />
      <span className="ydw-switch-track" aria-hidden="true">
        <span className="ydw-switch-handle">
          {icons && (
            <>
              <Icon name="check" className="ydw-switch-on" />
              {icons === true && <Icon name="close" className="ydw-switch-off" />}
            </>
          )}
        </span>
      </span>
    </span>
  );
  if (!label) return control;
  return (
    <label className={cx('ydw-switch-label', className)}>
      {text}
      {control}
    </label>
  );
});
