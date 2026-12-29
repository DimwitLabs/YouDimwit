import { forwardRef, useId, useState, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import { IconButton } from '../icon-button/IconButton';
import './text-field.css';

type Shared = {
  label: string;
  /**
   * `soft`: a static label above a rounded filled box.
   * `sticker`: an outlined pill with a hard offset shadow; its label shows as the placeholder.
   */
  variant?: 'filled' | 'outlined' | 'soft' | 'sticker';
  leading?: ReactNode;
  trailing?: ReactNode;
  prefix?: string;
  suffix?: string;
  supporting?: ReactNode;
  /** Replaces the supporting text, turns the field red, sets aria-invalid and shows an error icon unless `trailing` is set. */
  error?: string;
  /** With `type="password"`: adds a trailing button that shows or hides what was typed. */
  reveal?: boolean;
  className?: string;
};

export type TextFieldProps = Shared &
  (
    | ({ multiline?: false } & Omit<InputHTMLAttributes<HTMLInputElement>, 'prefix'>)
    | ({
        /** Starts as one line and grows with the text. */
        multiline: true;
        /** A fixed-height text area of `rows` lines that scrolls, which M3 prefers on the web for long answers. */
        textArea?: boolean;
      } & TextareaHTMLAttributes<HTMLTextAreaElement>)
  );

export const TextField = forwardRef<HTMLInputElement | HTMLTextAreaElement, TextFieldProps>(function TextField(props, ref) {
  const { label, variant = 'filled', leading, trailing, prefix, suffix, supporting, error, reveal, className, multiline, ...fieldProps } = props;
  const { textArea, ...rest } = fieldProps as typeof fieldProps & { textArea?: boolean };
  const [shown, setShown] = useState(false);
  const type = (rest as InputHTMLAttributes<HTMLInputElement>).type;
  const end =
    reveal && !multiline && type === 'password' ? (
      <>
        {trailing}
        <IconButton icon={<Icon name={shown ? 'visibility_off' : 'visibility'} />} aria-label={shown ? 'Hide password' : 'Show password'} disabled={rest.disabled} onClick={() => setShown(!shown)} />
      </>
    ) : (
      trailing ?? (error && <Icon name="error" />)
    );
  const id = useId();
  const inputId = rest.id ?? id;
  const helpId = `${inputId}-help`;
  const [length, setLength] = useState(String(rest.value ?? rest.defaultValue ?? '').length);
  const max = rest.maxLength;
  const help = error ?? supporting;

  const common = {
    id: inputId,
    className: 'ydw-field-input',
    placeholder: rest.placeholder ?? ' ',
    'aria-invalid': error ? true : undefined,
    'aria-describedby': help || max ? helpId : undefined,
  };

  const labelEl = (
    <label htmlFor={inputId} className="ydw-field-label">
      {label}
      {rest.required && <span aria-hidden="true">*</span>}
    </label>
  );

  return (
    <div className={cx('ydw-field', `ydw-field-${variant}`, error && 'ydw-field-error', rest.disabled && 'ydw-field-disabled', leading && 'ydw-field-has-leading', multiline && 'ydw-field-multiline', (textArea || (multiline && (rest as TextareaHTMLAttributes<HTMLTextAreaElement>).rows)) && 'ydw-field-textarea', className)}>
      {variant === 'soft' && labelEl}
      <div className="ydw-field-box">
        {leading && <span className="ydw-field-leading">{leading}</span>}
        <div className="ydw-field-main">
          {prefix && <span className="ydw-field-affix">{prefix}</span>}
          {multiline ? (
            <textarea
              ref={ref as React.Ref<HTMLTextAreaElement>}
              rows={textArea ? 4 : 1}
              {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
              {...common}
              onChange={(e) => {
                setLength(e.target.value.length);
                (rest as TextareaHTMLAttributes<HTMLTextAreaElement>).onChange?.(e);
              }}
            />
          ) : (
            <input
              ref={ref as React.Ref<HTMLInputElement>}
              {...(rest as InputHTMLAttributes<HTMLInputElement>)}
              {...common}
              type={shown ? 'text' : type}
              onChange={(e) => {
                setLength(e.target.value.length);
                (rest as InputHTMLAttributes<HTMLInputElement>).onChange?.(e);
              }}
            />
          )}
          {suffix && <span className="ydw-field-affix">{suffix}</span>}
          {variant !== 'soft' && labelEl}
        </div>
        {end && <span className="ydw-field-trailing">{end}</span>}
        {variant === 'outlined' && (
          <fieldset className="ydw-field-outline" aria-hidden="true">
            <legend>
              <span>{label}{rest.required && '*'}</span>
            </legend>
          </fieldset>
        )}
      </div>
      {(help || max) && (
        <div className="ydw-field-support" id={helpId}>
          <span>{help}</span>
          {max != null && <span className="ydw-field-count">{length}/{max}</span>}
        </div>
      )}
    </div>
  );
});
