import { forwardRef, useEffect, useId, useImperativeHandle, useRef, useState, type ChangeEvent, type FormEvent, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import { IconButton } from '../icon-button/IconButton';
import './text-field.css';

type Shared = {
  /** Text, or text with a small button beside it on a `soft` field. */
  label: ReactNode;
  /** Keeps the label for screen readers only and shows the placeholder instead. */
  hideLabel?: boolean;
  /**
   * `soft`: a static label above a rounded filled box.
   * `sticker`: an outlined pill with a hard offset shadow; its label shows as the placeholder.
   */
  variant?: 'filled' | 'outlined' | 'soft' | 'sticker';
  /** 40px high instead of 48 or 56, for toolbars and dense dialogs. A filled field with a label stays 48px, to fit both lines. */
  compact?: boolean;
  /** With `maxLength`: the "6/80" counter always shows, never shows, or shows from 80% of the limit. */
  counter?: boolean | 'near-limit';
  /** Shows the browser's own message for a failed `required`, `type` or `pattern` under the field, in place of its bubble. */
  showValidation?: boolean;
  /** Controlled fields: how the value reads while the field is not focused, such as grouped digits. A form still sends the plain value, but the browser checks the one on show, so leave out `pattern` and `type="number"`. */
  format?: (value: string) => string;
  /** Adds a button that shows while there is text; set the value to '' when it is called. */
  onClear?: () => void;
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
  const { label, hideLabel, compact, counter = true, showValidation, format, onClear, variant = 'filled', leading, trailing, prefix, suffix, supporting, error: ownError, reveal, className, multiline, ...fieldProps } = props;
  const { textArea, ...rest } = fieldProps as typeof fieldProps & { textArea?: boolean };
  const [length, setLength] = useState(String(rest.value ?? rest.defaultValue ?? '').length);
  const count = rest.value != null ? String(rest.value).length : length;
  const [shown, setShown] = useState(false);
  const [focused, setFocused] = useState(false);
  const [invalid, setInvalid] = useState('');
  const error = ownError ?? (invalid || undefined);
  const input = useRef<HTMLInputElement | HTMLTextAreaElement>(null);
  // Handed over once per element: a callback ref that focuses the field must not run on every render.
  useImperativeHandle(ref, () => input.current!, [multiline]);
  // A value set by the app, not typed, can fix the field too.
  useEffect(() => {
    if (invalid) setInvalid(input.current!.validationMessage);
  }, [rest.value]);
  const formatted = format && !focused && rest.value != null ? format(String(rest.value)) : undefined;
  const type = (rest as InputHTMLAttributes<HTMLInputElement>).type;
  const clear = onClear && !!count && !rest.disabled && !rest.readOnly && (
    <IconButton
      icon={<Icon name="close" />}
      aria-label={typeof label === 'string' ? `Clear ${label}` : 'Clear'}
      onClick={() => {
        onClear();
        input.current?.focus();
      }}
    />
  );
  const verb = shown ? 'Hide' : 'Show';
  const end =
    reveal && !multiline && type === 'password' ? (
      <>
        {trailing}
        <IconButton icon={<Icon name={shown ? 'visibility_off' : 'visibility'} />} aria-label={typeof label === 'string' ? `${verb} ${label}` : verb} disabled={rest.disabled} onClick={() => setShown(!shown)} />
      </>
    ) : (
      (clear || trailing) ?? (error && <Icon name="error" />)
    );
  const id = useId();
  const inputId = rest.id ?? id;
  const helpId = `${inputId}-help`;
  const max = rest.maxLength;
  const counts = max != null && (counter === 'near-limit' ? count >= max * 0.8 : counter);
  const help = error ?? supporting;

  const common = {
    id: inputId,
    className: 'ydw-field-input',
    placeholder: rest.placeholder ?? ' ',
    'data-autofocus': rest.autoFocus || undefined,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': help || counts ? helpId : undefined,
    onFocus: (e: never) => {
      setFocused(true);
      (rest.onFocus as ((e: never) => void) | undefined)?.(e);
    },
    onBlur: (e: never) => {
      setFocused(false);
      (rest.onBlur as ((e: never) => void) | undefined)?.(e);
    },
    onChange: (e: ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) => {
      setLength(e.target.value.length);
      if (invalid) setInvalid(e.target.validationMessage);
      rest.onChange?.(e);
    },
    onInvalid: (e: FormEvent<HTMLInputElement & HTMLTextAreaElement>) => {
      rest.onInvalid?.(e);
      if (!showValidation) return;
      const el = e.currentTarget;
      e.preventDefault();
      setInvalid(el.validationMessage);
      // Stopping the bubble also stops the browser focusing the first bad field.
      if (el.form?.querySelector(':is(input, select, textarea):invalid') === el) el.focus();
    },
    ...(formatted !== undefined && { value: formatted, name: undefined }),
  };

  const labelEl = (
    <label htmlFor={inputId} className={hideLabel ? 'ydw-visually-hidden' : 'ydw-field-label'}>
      {label}
      {rest.required && <span aria-hidden="true">*</span>}
    </label>
  );

  return (
    <div className={cx('ydw-field', `ydw-field-${variant}`, error && 'ydw-field-error', rest.disabled && 'ydw-field-disabled', leading && 'ydw-field-has-leading', multiline && 'ydw-field-multiline', (textArea || (multiline && (rest as TextareaHTMLAttributes<HTMLTextAreaElement>).rows)) && 'ydw-field-textarea', compact && 'ydw-field-compact', hideLabel && 'ydw-field-bare', className)}>
      {variant === 'soft' && labelEl}
      <div className="ydw-field-box">
        {leading && <span className="ydw-field-leading">{leading}</span>}
        <div className="ydw-field-main">
          {prefix && <span className="ydw-field-affix">{prefix}</span>}
          {multiline ? (
            <textarea
              ref={input as React.Ref<HTMLTextAreaElement>}
              rows={textArea ? 4 : 1}
              {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
              {...common}
            />
          ) : (
            <input
              ref={input as React.Ref<HTMLInputElement>}
              {...(rest as InputHTMLAttributes<HTMLInputElement>)}
              {...common}
              type={shown ? 'text' : type}
            />
          )}
          {formatted !== undefined && rest.name && <input type="hidden" name={rest.name} form={rest.form} value={String(rest.value)} disabled={rest.disabled} />}
          {suffix && <span className="ydw-field-affix">{suffix}</span>}
          {variant !== 'soft' && labelEl}
        </div>
        {end && <span className="ydw-field-trailing">{end}</span>}
        {variant === 'outlined' && (
          <fieldset className="ydw-field-outline" aria-hidden="true">
            {!hideLabel && (
              <legend>
                <span>{label}{rest.required && '*'}</span>
              </legend>
            )}
          </fieldset>
        )}
      </div>
      {(help || counts) && (
        <div className="ydw-field-support" id={helpId}>
          <span>{help}</span>
          {counts && <span className="ydw-field-count">{count}/{max}</span>}
        </div>
      )}
    </div>
  );
});
