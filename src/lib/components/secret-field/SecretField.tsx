import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Button } from '../button/Button';
import { Icon } from '../icon/Icon';
import { IconButton } from '../icon-button/IconButton';
import { TextField } from '../text-field/TextField';
import './secret-field.css';

export interface SecretFieldProps {
  /** Text, or text with a small button beside it. */
  label: ReactNode;
  /** Whether a secret is stored already. The stored one never reaches this component. */
  saved: boolean;
  /** The new secret being typed. Set it back to '' once it is saved, and the field closes. */
  value: string;
  onChange: (value: string) => void;
  /** Shows a remove button while a secret is saved. */
  onRemove?: () => void;
  /** Shown under the field while there is nothing saved. */
  supporting?: ReactNode;
  /** Replaces the supporting text and turns the field red. */
  error?: string;
  placeholder?: string;
  /** The form name of the input that takes a new value. */
  name?: string;
  disabled?: boolean;
  className?: string;
}

/** A key or token that can be replaced or removed, but never read back. */
export function SecretField({ label, saved, value, onChange, onRemove, supporting, error, placeholder, name, disabled, className }: SecretFieldProps) {
  const id = useId();
  const named = (verb: string) => (typeof label === 'string' ? `${verb} ${label}` : verb);
  const [mode, setMode] = useState<'idle' | 'replacing' | 'kept'>('idle');
  const typed = useRef('');

  // Emptied by the app, after a save, rather than by the person deleting what they typed.
  useEffect(() => {
    if (value === '' && typed.current !== '') {
      typed.current = '';
      setMode('idle');
    }
  }, [value]);

  if (saved && mode !== 'replacing')
    return (
      <div role="group" aria-labelledby={id} className={cx('ydw-field ydw-field-soft', disabled && 'ydw-field-disabled', className)}>
        <span id={id} className="ydw-field-label">{label}</span>
        <div className="ydw-field-box ydw-secret-box">
          <span className="ydw-field-leading"><Icon name="key" size={20} /></span>
          <span className="ydw-secret-text">Saved, hidden</span>
          <span className="ydw-field-trailing">
            <IconButton size="xs" icon={<Icon name="edit" />} aria-label={named('Replace')} disabled={disabled} autoFocus={mode === 'kept'} onClick={() => setMode('replacing')} />
            {onRemove && <IconButton size="xs" tone="danger" icon={<Icon name="delete" />} aria-label={named('Remove')} disabled={disabled} onClick={onRemove} />}
          </span>
        </div>
      </div>
    );

  const keep = () => {
    typed.current = '';
    onChange('');
    setMode('kept');
  };
  return (
    <TextField
      variant="soft"
      type="password"
      autoComplete="off"
      label={label}
      name={name}
      value={value}
      onChange={(e) => {
        typed.current = e.target.value;
        onChange(e.target.value);
      }}
      reveal={!saved}
      autoFocus={saved}
      placeholder={placeholder}
      supporting={saved ? 'Leave empty to keep the saved one' : supporting}
      error={error}
      disabled={disabled}
      className={className}
      trailing={saved ? <Button size="xs" variant="text" disabled={disabled} onClick={keep}>Keep</Button> : undefined}
    />
  );
}
