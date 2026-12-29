import { useId, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './field-group.css';

export interface FieldGroupProps {
  label: ReactNode;
  /** A line under the label, before the control: the rule a password must meet. */
  hint?: ReactNode;
  /** Takes the hint's place in red, and is read out when it appears. */
  error?: ReactNode;
  /** Marks the label with an asterisk; set `required` on the control too. */
  required?: boolean;
  /** Any control, or several that answer one question. */
  children: ReactNode;
  className?: string;
}

/** A label, a hint and an error around a control that has none of its own: choice cards, a slider, a WeekdayPicker. A TextField already has them. */
export function FieldGroup({ label, hint, error, required, children, className }: FieldGroupProps) {
  const id = useId();
  return (
    <div role="group" aria-labelledby={`${id}-label`} aria-describedby={hint || error ? `${id}-help` : undefined} className={cx('ydw-field-group', className)}>
      <div id={`${id}-label`} className="ydw-field-group-label">
        {label}
        {required && <span aria-hidden="true">*</span>}
      </div>
      {hint && !error && <div id={`${id}-help`} className="ydw-field-group-help">{hint}</div>}
      <div className="ydw-field-group-control">{children}</div>
      <div role="alert">
        {error && (
          <div id={`${id}-help`} className="ydw-field-group-help ydw-field-group-error">
            <Icon name="error" />
            {error}
          </div>
        )}
      </div>
    </div>
  );
}
