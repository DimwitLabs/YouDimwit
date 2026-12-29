import { cx } from '../../internal/interaction';
import './weekday-picker.css';

export interface WeekdayPickerProps {
  /** The picked days, as in `Date.getDay()`: 0 is Sunday. */
  value: number[];
  onChange: (value: number[]) => void;
  /** The day the week starts on; Monday unless set. */
  firstDayOfWeek?: number;
  /** A BCP 47 tag such as `en-IN`; the browser's language when omitted. */
  locale?: string;
  disabled?: boolean;
  /** The question the days answer. */
  'aria-label': string;
  className?: string;
}

/** Seven round toggles, one for each day of the week; any number can be on. */
export function WeekdayPicker({ value, onChange, firstDayOfWeek = 1, locale, disabled, className, 'aria-label': label }: WeekdayPickerProps) {
  const name = (day: number, weekday: 'narrow' | 'long') => new Intl.DateTimeFormat(locale, { weekday, timeZone: 'UTC' }).format(Date.UTC(2023, 0, 1 + day)); // 1 January 2023 was a Sunday
  return (
    <div role="group" aria-label={label} className={cx('ydw-weekdays', className)}>
      {Array.from({ length: 7 }, (_, i) => (firstDayOfWeek + i) % 7).map((day) => {
        const on = value.includes(day);
        return (
          <button
            key={day}
            type="button"
            aria-pressed={on}
            aria-label={name(day, 'long')}
            disabled={disabled}
            className="ydw-weekday ydw-state ydw-focus"
            onClick={() => onChange(on ? value.filter((d) => d !== day) : [...value, day].sort((a, b) => a - b))}
          >
            {name(day, 'narrow')}
          </button>
        );
      })}
    </div>
  );
}
