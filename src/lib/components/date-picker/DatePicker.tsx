import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import { IconButton } from '../icon-button/IconButton';
import { Button } from '../button/Button';
import { Dialog } from '../dialog/Dialog';
import './date-picker.css';

export type DateRange = [Date | null, Date | null];

const day = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const same = (a: Date | null | undefined, b: Date | null | undefined) => !!a && !!b && a.getTime() === day(b).getTime();
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const addMonths = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), 28));

interface CalendarProps {
  locale?: string;
  /** Monday is 1, as Intl numbers weekdays; Sunday is 0. */
  firstDayOfWeek?: number;
  min?: Date;
  max?: Date;
}

export interface DatePickerProps extends CalendarProps {
  value: Date | null;
  onChange: (d: Date) => void;
}

export interface DateRangePickerProps extends CalendarProps {
  value: DateRange;
  onChange: (r: DateRange) => void;
}

export function DatePicker(props: DatePickerProps) {
  return <Calendar {...props} mode="single" selected={[props.value, null]} onPick={(d) => props.onChange(d)} />;
}

export function DateRangePicker(props: DateRangePickerProps) {
  const [start, end] = props.value;
  return (
    <Calendar
      {...props}
      mode="range"
      selected={props.value}
      onPick={(d) => props.onChange(!start || end || d < start ? [d, null] : [start, d])}
    />
  );
}

function Calendar({
  locale, firstDayOfWeek = 1, min, max, selected, onPick, mode,
}: CalendarProps & { selected: DateRange; onPick: (d: Date) => void; mode: 'single' | 'range' }) {
  const today = day(new Date());
  const [focus, setFocus] = useState<Date>(day(selected[0] ?? today));
  const [years, setYears] = useState(false);
  const grid = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  const monthFmt = useMemo(() => new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }), [locale]);
  const dayFmt = useMemo(() => new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }), [locale]);
  const weekdays = useMemo(() => {
    const narrow = new Intl.DateTimeFormat(locale, { weekday: 'narrow' });
    const long = new Intl.DateTimeFormat(locale, { weekday: 'long' });
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(2024, 0, 7 + ((firstDayOfWeek + i) % 7));
      return { narrow: narrow.format(d), long: long.format(d) };
    });
  }, [locale, firstDayOfWeek]);

  const first = new Date(focus.getFullYear(), focus.getMonth(), 1);
  const lead = (first.getDay() - firstDayOfWeek + 7) % 7;
  const daysInMonth = new Date(focus.getFullYear(), focus.getMonth() + 1, 0).getDate();
  const cells: (Date | null)[] = [...Array(lead).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => new Date(focus.getFullYear(), focus.getMonth(), i + 1))];
  while (cells.length % 7) cells.push(null);
  const outOfRange = (d: Date) => (min && d < day(min)) || (max && d > day(max));
  const [start, end] = selected;

  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    grid.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
  }, [focus]);

  const onKey = (e: KeyboardEvent) => {
    const step: Record<string, () => Date> = {
      ArrowLeft: () => addDays(focus, -1),
      ArrowRight: () => addDays(focus, 1),
      ArrowUp: () => addDays(focus, -7),
      ArrowDown: () => addDays(focus, 7),
      Home: () => addDays(focus, -((focus.getDay() - firstDayOfWeek + 7) % 7)),
      End: () => addDays(focus, 6 - ((focus.getDay() - firstDayOfWeek + 7) % 7)),
      PageUp: () => addMonths(focus, e.shiftKey ? -12 : -1),
      PageDown: () => addMonths(focus, e.shiftKey ? 12 : 1),
    };
    if (step[e.key]) {
      e.preventDefault();
      moved.current = true;
      setFocus(step[e.key]());
    } else if ((e.key === 'Enter' || e.key === ' ') && !outOfRange(focus)) {
      e.preventDefault();
      onPick(focus);
    }
  };

  return (
    <div className="ydw-calendar">
      <div className="ydw-calendar-nav">
        <button type="button" className="ydw-calendar-month ydw-state ydw-focus" aria-expanded={years} onClick={() => setYears((y) => !y)}>
          <span aria-live="polite">{monthFmt.format(focus)}</span>
          <Icon name="arrow_drop_down" className="ydw-calendar-caret" />
        </button>
        {!years && (
          <span className="ydw-calendar-arrows">
            <IconButton icon={<Icon name="chevron_left" />} aria-label="Previous month" onClick={() => setFocus(addMonths(focus, -1))} />
            <IconButton icon={<Icon name="chevron_right" />} aria-label="Next month" onClick={() => setFocus(addMonths(focus, 1))} />
          </span>
        )}
      </div>
      {years ? (
        <div className="ydw-calendar-years" role="listbox" aria-label="Year">
          {Array.from({ length: 201 }, (_, i) => today.getFullYear() - 100 + i).map((y) => (
            <button
              key={y}
              type="button"
              role="option"
              aria-selected={y === focus.getFullYear()}
              ref={(el) => {
                if (el && y === focus.getFullYear()) el.scrollIntoView({ block: 'center' });
              }}
              className="ydw-calendar-year ydw-state ydw-focus"
              onClick={() => {
                setFocus(new Date(y, focus.getMonth(), 1));
                setYears(false);
              }}
            >
              {y}
            </button>
          ))}
        </div>
      ) : (
        <div ref={grid} role="grid" aria-label={monthFmt.format(focus)} className="ydw-calendar-grid" onKeyDown={onKey}>
          <div role="row" className="ydw-calendar-row">
            {weekdays.map((w) => (
              <span key={w.long} role="columnheader" aria-label={w.long} className="ydw-calendar-weekday">{w.narrow}</span>
            ))}
          </div>
          {Array.from({ length: cells.length / 7 }, (_, r) => (
            <div key={r} role="row" className="ydw-calendar-row">
              {cells.slice(r * 7, r * 7 + 7).map((d, c) => {
                if (!d) return <span key={c} role="gridcell" className="ydw-calendar-cell" />;
                const isStart = same(start, d);
                const isEnd = same(end, d);
                const inRange = mode === 'range' && start && end && d > day(start) && d < day(end);
                const disabled = outOfRange(d);
                return (
                  <span
                    key={c}
                    role="gridcell"
                    className={cx('ydw-calendar-cell', inRange && 'ydw-calendar-in-range', isStart && end && 'ydw-calendar-range-start', isEnd && 'ydw-calendar-range-end')}
                    aria-selected={isStart || isEnd || !!inRange}
                  >
                    <button
                      type="button"
                      tabIndex={same(focus, d) ? 0 : -1}
                      aria-label={dayFmt.format(d)}
                      aria-current={same(today, d) ? 'date' : undefined}
                      aria-disabled={disabled || undefined}
                      data-selected={isStart || isEnd || undefined}
                      className="ydw-calendar-day ydw-state ydw-focus"
                      onClick={() => {
                        if (disabled) return;
                        setFocus(d);
                        onPick(d);
                      }}
                    >
                      {d.getDate()}
                    </button>
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export interface DatePickerDialogProps extends CalendarProps {
  open: boolean;
  value: Date | null;
  onClose: () => void;
  onConfirm: (d: Date | null) => void;
  headline?: string;
}

/** The modal date picker: a header with the chosen date, the calendar, and Cancel and OK. */
export function DatePickerDialog({ open, value, onClose, onConfirm, headline = 'Select date', locale, ...rest }: DatePickerDialogProps) {
  const [draft, setDraft] = useState<Date | null>(value);
  useEffect(() => {
    if (open) setDraft(value);
  }, [open, value]);
  const fmt = new Intl.DateTimeFormat(locale, { weekday: 'short', month: 'short', day: 'numeric' });
  return (
    <Dialog
      open={open}
      onClose={onClose}
      headline={headline}
      className="ydw-date-dialog"
      actions={
        <>
          <Button variant="text" onClick={onClose}>Cancel</Button>
          <Button variant="text" onClick={() => onConfirm(draft)}>OK</Button>
        </>
      }
    >
      <p className="ydw-date-dialog-date">{draft ? fmt.format(draft) : 'No date'}</p>
      <DatePicker {...rest} locale={locale} value={draft} onChange={setDraft} />
    </Dialog>
  );
}
