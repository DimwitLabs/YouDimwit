import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { closedByBrowser, modalOpened } from '../../internal/modal';
import { useAnchor } from '../../internal/anchor';
import { Icon } from '../icon/Icon';
import { IconButton } from '../icon-button/IconButton';
import { Button } from '../button/Button';
import { Dialog } from '../dialog/Dialog';
import { TextField } from '../text-field/TextField';
import './date-picker.css';

export type DateRange = [Date | null, Date | null];

const day = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const same = (a: Date | null | undefined, b: Date | null | undefined) => !!a && !!b && day(a).getTime() === day(b).getTime();
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const addMonths = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), 28));
const monthKey = (d: Date) => d.getFullYear() * 12 + d.getMonth();
const iso = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const pickRange = ([start, end]: DateRange, d: Date): DateRange => (!start || end || d < start ? [d, null] : [start, d]);

interface CalendarProps {
  /** A BCP 47 tag such as `en-IN`; the browser's language when omitted. */
  locale?: string;
  /** Monday is 1, as Intl numbers weekdays; Sunday is 0. @default 1 */
  firstDayOfWeek?: number;
  /** The first day that can be picked. */
  min?: Date;
  /** The last day that can be picked. */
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

/** The modal picker's calendar on its own, for embedding in a surface of your own. */
export function DatePicker(props: DatePickerProps) {
  return <Calendar {...props} selected={[props.value, null]} onPick={props.onChange} />;
}

export function DateRangePicker(props: DateRangePickerProps) {
  return <Calendar {...props} range selected={props.value} onPick={(d) => props.onChange(pickRange(props.value, d))} />;
}

function useWeekdays(locale: string | undefined, firstDayOfWeek: number) {
  return useMemo(() => {
    const narrow = new Intl.DateTimeFormat(locale, { weekday: 'narrow' });
    const long = new Intl.DateTimeFormat(locale, { weekday: 'long' });
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(2024, 0, 7 + ((firstDayOfWeek + i) % 7));
      return { narrow: narrow.format(d), long: long.format(d) };
    });
  }, [locale, firstDayOfWeek]);
}

/** Locale-ordered numeric dates, such as MM/DD/YYYY or DD.MM.YYYY, for the text fields. */
function useDateFormat(locale?: string) {
  return useMemo(() => {
    const fmt = new Intl.DateTimeFormat(locale, { year: 'numeric', month: '2-digit', day: '2-digit' });
    const parts = fmt.formatToParts(new Date(2024, 10, 22));
    const order = parts.map((p) => p.type).filter((t) => t === 'year' || t === 'month' || t === 'day');
    const sep = parts.find((p) => p.type === 'literal')?.value ?? '/';
    const hint = order.map((t) => (t === 'year' ? 'YYYY' : t === 'month' ? 'MM' : 'DD')).join(sep);
    const parse = (s: string) => {
      const nums = s.split(/\D+/).filter(Boolean).map(Number);
      if (nums.length !== 3) return null;
      const n = Object.fromEntries(order.map((t, i) => [t, nums[i]])) as Record<'year' | 'month' | 'day', number>;
      const d = new Date(n.year, n.month - 1, n.day);
      return n.year >= 1000 && d.getMonth() === n.month - 1 && d.getDate() === n.day ? d : null;
    };
    return { hint, parse, format: (d: Date) => fmt.format(d) };
  }, [locale]);
}

function dayStep(e: KeyboardEvent, focus: Date, firstDayOfWeek: number): Date | null {
  const col = (focus.getDay() - firstDayOfWeek + 7) % 7;
  const rtl = getComputedStyle(e.currentTarget).direction === 'rtl' ? -1 : 1;
  switch (e.key) {
    case 'ArrowLeft': return addDays(focus, -rtl);
    case 'ArrowRight': return addDays(focus, rtl);
    case 'ArrowUp': return addDays(focus, -7);
    case 'ArrowDown': return addDays(focus, 7);
    case 'Home': return addDays(focus, -col);
    case 'End': return addDays(focus, 6 - col);
    case 'PageUp': return addMonths(focus, e.shiftKey ? -12 : -1);
    case 'PageDown': return addMonths(focus, e.shiftKey ? 12 : 1);
    default: return null;
  }
}

interface GridProps {
  month: Date;
  focus: Date;
  selected: DateRange;
  range?: boolean;
  min?: Date;
  max?: Date;
  locale?: string;
  firstDayOfWeek: number;
  /** Docked pickers fill the grid with the neighbouring months' days. */
  outside?: boolean;
  weekdays?: { narrow: string; long: string }[];
  label: string;
  onPick: (d: Date) => void;
  onKeyDown?: (e: KeyboardEvent) => void;
}

function MonthGrid({ month, focus, selected, range, min, max, locale, firstDayOfWeek, outside, weekdays, label, onPick, onKeyDown }: GridProps) {
  const today = day(new Date());
  const dayFmt = useMemo(() => new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }), [locale]);
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const lead = (first.getDay() - firstDayOfWeek + 7) % 7;
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const total = outside ? 42 : Math.ceil((lead + daysInMonth) / 7) * 7;
  const cells = Array.from({ length: total }, (_, i) => {
    const d = addDays(first, i - lead);
    return d.getMonth() === month.getMonth() || outside ? d : null;
  });
  const [start, end] = selected;
  const out = (d: Date) => (min && d < day(min)) || (max && d > day(max));

  return (
    <div role="grid" aria-label={label} className="ydw-calendar-grid" onKeyDown={onKeyDown}>
      {weekdays && (
        <div role="row" className="ydw-calendar-row">
          {weekdays.map((w) => (
            <span key={w.long} role="columnheader" aria-label={w.long} className="ydw-calendar-weekday">{w.narrow}</span>
          ))}
        </div>
      )}
      {Array.from({ length: total / 7 }, (_, r) => (
        <div key={r} role="row" className="ydw-calendar-row">
          {cells.slice(r * 7, r * 7 + 7).map((d, c) => {
            if (!d) return <span key={c} role="gridcell" className="ydw-calendar-cell" />;
            const other = d.getMonth() !== month.getMonth();
            const isStart = !other && same(start, d);
            const isEnd = !other && same(end, d);
            const inRange = !other && range && start && end && d > day(start) && d < day(end);
            const disabled = out(d);
            return (
              <span
                key={c}
                role="gridcell"
                className={cx('ydw-calendar-cell', inRange && 'ydw-calendar-in-range', isStart && end && !isEnd && 'ydw-calendar-range-start', isEnd && !isStart && 'ydw-calendar-range-end')}
                aria-selected={isStart || isEnd || !!inRange}
              >
                <button
                  type="button"
                  tabIndex={!other && same(focus, d) ? 0 : -1}
                  data-date={other ? undefined : iso(d)}
                  aria-label={dayFmt.format(d)}
                  aria-current={same(today, d) ? 'date' : undefined}
                  aria-disabled={disabled || undefined}
                  data-selected={isStart || isEnd || undefined}
                  data-outside={other || undefined}
                  className="ydw-calendar-day ydw-state ydw-focus"
                  onClick={() => !disabled && onPick(d)}
                >
                  {d.getDate()}
                </button>
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function yearSpan(min?: Date, max?: Date) {
  const now = new Date().getFullYear();
  const from = min?.getFullYear() ?? now - 100;
  const to = max?.getFullYear() ?? now + 100;
  return Array.from({ length: to - from + 1 }, (_, i) => from + i);
}

function Calendar({
  locale, firstDayOfWeek = 1, min, max, selected, onPick, range, docked,
}: CalendarProps & { selected: DateRange; onPick: (d: Date) => void; range?: boolean; docked?: boolean }) {
  const [focus, setFocus] = useState<Date>(day(selected[0] ?? new Date()));
  const [view, setView] = useState<'days' | 'months' | 'years'>('days');
  const box = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const weekdays = useWeekdays(locale, firstDayOfWeek);
  const monthYear = useMemo(() => new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }), [locale]);
  const monthShort = useMemo(() => new Intl.DateTimeFormat(locale, { month: 'short' }), [locale]);
  const monthLong = useMemo(() => new Intl.DateTimeFormat(locale, { month: 'long' }), [locale]);

  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    box.current?.querySelector<HTMLElement>('[role=grid] [tabindex="0"], [role=listbox] [aria-selected=true]')?.focus();
  }, [focus, view]);

  const goto = (d: Date, nextView: typeof view = 'days') => {
    moved.current = true;
    setFocus(d);
    setView(nextView);
  };
  const onKey = (e: KeyboardEvent) => {
    const next = dayStep(e, focus, firstDayOfWeek);
    if (next) {
      e.preventDefault();
      moved.current = true;
      setFocus(next);
    }
  };
  const pick = (d: Date) => {
    setFocus(d);
    onPick(d);
  };

  const yearOptions = (
    <div className={docked ? 'ydw-calendar-list' : 'ydw-calendar-years'} role="listbox" aria-label="Year">
      {yearSpan(min, max).map((y) => (
        <button
          key={y}
          type="button"
          role="option"
          aria-selected={y === focus.getFullYear()}
          ref={(el) => {
            if (el && y === focus.getFullYear()) el.scrollIntoView({ block: 'center' });
          }}
          className={docked ? 'ydw-calendar-option ydw-state ydw-focus' : 'ydw-calendar-year ydw-state ydw-focus'}
          onClick={() => goto(new Date(y, focus.getMonth(), 1))}
        >
          {docked && <Icon name="check" className="ydw-calendar-check" />}
          {y}
        </button>
      ))}
    </div>
  );

  const monthOptions = (
    <div className="ydw-calendar-list" role="listbox" aria-label="Month">
      {Array.from({ length: 12 }, (_, m) => (
        <button
          key={m}
          type="button"
          role="option"
          aria-selected={m === focus.getMonth()}
          className="ydw-calendar-option ydw-state ydw-focus"
          onClick={() => goto(new Date(focus.getFullYear(), m, 1))}
        >
          <Icon name="check" className="ydw-calendar-check" />
          {monthLong.format(new Date(2024, m, 1))}
        </button>
      ))}
    </div>
  );

  const menuButton = (which: 'months' | 'years', text: string, label: string) => (
    <button
      type="button"
      className="ydw-calendar-menu ydw-state ydw-focus"
      aria-expanded={view === which}
      aria-label={label}
      disabled={view !== 'days' && view !== which}
      onClick={() => goto(focus, view === which ? 'days' : which)}
    >
      <span aria-live="polite">{text}</span>
      <Icon name="arrow_drop_down" className="ydw-calendar-caret" />
    </button>
  );
  const arrow = (dir: -1 | 1, unit: 'month' | 'year') => (
    <IconButton
      icon={<Icon name={dir < 0 ? 'chevron_left' : 'chevron_right'} />}
      aria-label={`${dir < 0 ? 'Previous' : 'Next'} ${unit}`}
      disabled={view !== 'days'}
      onClick={() => setFocus(addMonths(focus, unit === 'month' ? dir : dir * 12))}
    />
  );

  return (
    <div ref={box} className={cx('ydw-calendar', docked && 'ydw-calendar-docked')}>
      {docked ? (
        <div className="ydw-calendar-nav">
          <span className="ydw-calendar-arrows">
            {arrow(-1, 'month')}
            {menuButton('months', monthShort.format(focus), `Month, ${monthLong.format(focus)}`)}
            {arrow(1, 'month')}
          </span>
          <span className="ydw-calendar-arrows">
            {arrow(-1, 'year')}
            {menuButton('years', String(focus.getFullYear()), `Year, ${focus.getFullYear()}`)}
            {arrow(1, 'year')}
          </span>
        </div>
      ) : (
        <div className="ydw-calendar-nav">
          {menuButton('years', monthYear.format(focus), `${monthYear.format(focus)}, choose year`)}
          {view === 'days' && (
            <span className="ydw-calendar-arrows">
              {arrow(-1, 'month')}
              {arrow(1, 'month')}
            </span>
          )}
        </div>
      )}
      {view === 'years' ? yearOptions : view === 'months' ? monthOptions : (
        <MonthGrid
          month={focus}
          focus={focus}
          selected={selected}
          range={range}
          min={min}
          max={max}
          locale={locale}
          firstDayOfWeek={firstDayOfWeek}
          outside={docked}
          weekdays={weekdays}
          label={monthYear.format(focus)}
          onPick={pick}
          onKeyDown={onKey}
        />
      )}
    </div>
  );
}

function DateField({ label, value, onChange, locale, min, max, trailing, autoFocus, onClick }: {
  label: string; value: Date | null; onChange: (d: Date | null) => void; locale?: string; min?: Date; max?: Date;
  trailing?: ReactNode; autoFocus?: boolean; onClick?: () => void;
}) {
  const { hint, parse, format } = useDateFormat(locale);
  const [draft, setDraft] = useState<string | null>(null);
  const text = draft ?? (value ? format(value) : '');
  const parsed = parse(text);
  const outOfRange = parsed && ((min && parsed < day(min)) || (max && parsed > day(max)));
  const error = draft && text ? (!parsed ? `Use the format ${hint}` : outOfRange ? 'That date is out of range' : undefined) : undefined;
  return (
    <TextField
      variant="outlined"
      label={label}
      value={text}
      placeholder={hint}
      inputMode="numeric"
      autoComplete="off"
      autoFocus={autoFocus}
      supporting={hint}
      error={error}
      trailing={trailing}
      onClick={onClick}
      onChange={(e) => {
        const t = (e.target as HTMLInputElement).value;
        setDraft(t);
        const d = parse(t);
        if (!t) onChange(null);
        else if (d && !((min && d < day(min)) || (max && d > day(max)))) onChange(d);
      }}
      onBlur={() => !error && setDraft(null)}
    />
  );
}

export interface DockedDatePickerProps extends CalendarProps {
  value: Date | null;
  onChange: (d: Date | null) => void;
  /** @default 'Date' */
  label?: string;
}

/** A text field that drops a calendar below it, for medium and larger windows. Type a date or pick one. */
export function DockedDatePicker({ value, onChange, label = 'Date', locale, ...cal }: DockedDatePickerProps) {
  const id = useId();
  const anchor = useRef<HTMLDivElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(value);
  const focusIn = useRef(false);
  const { triggerStyle, popoverStyle } = useAnchor(anchor, pop);
  const hide = () => pop.current?.hidePopover();

  return (
    <div ref={anchor} className="ydw-date-docked" style={triggerStyle}>
      <DateField
        label={label}
        value={value}
        onChange={onChange}
        locale={locale}
        min={cal.min}
        max={cal.max}
        onClick={() => pop.current?.matches(':popover-open') || pop.current?.showPopover()}
        trailing={
          <IconButton
            ref={toggle}
            icon={<Icon name="calendar_today" />}
            aria-label="Choose date from calendar"
            aria-haspopup="dialog"
            aria-expanded={open}
            popoverTarget={id}
            onClick={() => (focusIn.current = true)}
          />
        }
      />
      <div
        ref={pop}
        id={id}
        popover="auto"
        role="dialog"
        aria-label={`${label}, calendar`}
        className="ydw-date-docked-menu ydw-popover ydw-anchored"
        style={popoverStyle}
        onToggle={(e) => {
          if (e.target !== e.currentTarget) return;
          const nowOpen = e.newState === 'open';
          setOpen(nowOpen);
          if (nowOpen) setDraft(value);
          if (nowOpen && focusIn.current) requestAnimationFrame(() => pop.current?.querySelector<HTMLElement>('[role=grid] [tabindex="0"]')?.focus());
          if (!nowOpen && pop.current?.contains(document.activeElement)) toggle.current?.focus();
          focusIn.current = false;
        }}
      >
        {open && <Calendar {...cal} locale={locale} docked selected={[draft, null]} onPick={setDraft} />}
        <div className="ydw-date-actions">
          <Button variant="text" onClick={hide}>Cancel</Button>
          <Button variant="text" onClick={() => { onChange(draft); hide(); }}>OK</Button>
        </div>
      </div>
    </div>
  );
}

export interface DatePickerDialogProps extends CalendarProps {
  open: boolean;
  value: Date | null;
  onClose: () => void;
  onConfirm: (d: Date | null) => void;
  headline?: string;
  /** Opens on the text field instead of the calendar: the modal date input. */
  input?: boolean;
}

/** The modal date picker; its pencil button swaps to the modal date input and back. */
export function DatePickerDialog({ open, value, onClose, onConfirm, headline, locale, input, ...rest }: DatePickerDialogProps) {
  const [draft, setDraft] = useState<Date | null>(value);
  const [typing, setTyping] = useState(!!input);
  useEffect(() => {
    if (!open) return;
    setDraft(value);
    setTyping(!!input);
  }, [open, value, input]);
  useEffect(() => {
    // React's autoFocus runs before showModal, which then moves focus to the first button.
    if (open && typing) requestAnimationFrame(() => document.querySelector<HTMLElement>('.ydw-date-dialog[open] .ydw-date-input-body input')?.focus());
  }, [open, typing]);
  const fmt = new Intl.DateTimeFormat(locale, { weekday: 'short', month: 'short', day: 'numeric' });
  return (
    <Dialog
      open={open}
      onClose={onClose}
      headline={headline ?? (typing ? 'Enter date' : 'Select date')}
      className={cx('ydw-date-dialog', typing && 'ydw-date-dialog-input')}
      actions={
        <>
          <Button variant="text" onClick={onClose}>Cancel</Button>
          <Button variant="text" onClick={() => onConfirm(draft)}>OK</Button>
        </>
      }
    >
      <div className="ydw-date-header">
        <p className="ydw-date-headline" aria-live="polite">{draft ? fmt.format(draft) : typing ? 'Enter a date' : 'No date chosen'}</p>
        <IconButton
          icon={<Icon name={typing ? 'calendar_today' : 'edit'} />}
          aria-label={typing ? 'Switch to calendar' : 'Switch to typing a date'}
          onClick={() => setTyping((t) => !t)}
        />
      </div>
      {typing ? (
        <div className="ydw-date-input-body">
          <DateField label="Date" value={draft} onChange={setDraft} locale={locale} min={rest.min} max={rest.max} autoFocus />
        </div>
      ) : (
        <Calendar {...rest} locale={locale} selected={[draft, null]} onPick={setDraft} />
      )}
    </Dialog>
  );
}

export interface DateRangePickerDialogProps extends CalendarProps {
  open: boolean;
  value: DateRange;
  onClose: () => void;
  onConfirm: (r: DateRange) => void;
  /** @default 'Select dates' */
  headline?: string;
}

/** The full-screen range picker: months scroll vertically; Save confirms, the close button discards. */
export function DateRangePickerDialog({ open, value, onClose, onConfirm, headline = 'Select dates', locale, firstDayOfWeek = 1, min, max }: DateRangePickerDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const [draft, setDraft] = useState<DateRange>(value);
  const [typing, setTyping] = useState(false);
  const [focus, setFocus] = useState(() => day(value[0] ?? new Date()));
  const weekdays = useWeekdays(locale, firstDayOfWeek);
  const monthYear = useMemo(() => new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }), [locale]);
  const short = new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric' });

  const today = day(new Date());
  const first = min ? monthKey(min) : monthKey(today) - 12;
  const last = max ? monthKey(max) : monthKey(today) + 24;
  const months = Array.from({ length: last - first + 1 }, (_, i) => new Date(Math.floor((first + i) / 12), (first + i) % 12, 1));

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      setDraft(value);
      setTyping(false);
      setFocus(day(value[0] ?? today));
      d.showModal();
    }
    if (!open && d.open) d.close();
    if (open) return modalOpened(d);
  }, [open]);

  useLayoutEffect(() => {
    if (open && !typing) scroller.current?.querySelector<HTMLElement>('[role=grid] [tabindex="0"]')?.scrollIntoView({ block: 'center' });
  }, [open, typing]);

  const clamp = (d: Date) => (monthKey(d) < first ? months[0] : monthKey(d) > last ? new Date(months[months.length - 1].getFullYear(), months[months.length - 1].getMonth() + 1, 0) : d);
  const onKey = (e: KeyboardEvent) => {
    const next = dayStep(e, focus, firstDayOfWeek);
    if (!next) return;
    e.preventDefault();
    const d = clamp(next);
    setFocus(d);
    requestAnimationFrame(() => scroller.current?.querySelector<HTMLElement>(`[data-date="${iso(d)}"]`)?.focus());
  };

  const [start, end] = draft;
  return (
    <dialog ref={ref} className="ydw-date-full" aria-labelledby={titleId} onClose={closedByBrowser(open, onClose)}>
      <div className="ydw-date-full-top">
        <IconButton icon={<Icon name="close" />} aria-label="Close without saving" onClick={onClose} />
        <Button variant="text" disabled={!start} onClick={() => onConfirm(draft)}>Save</Button>
      </div>
      <div className="ydw-date-full-header">
        <p id={titleId} className="ydw-date-full-label">{typing ? 'Enter dates' : headline}</p>
        <div className="ydw-date-header">
          <p className="ydw-date-full-headline" aria-live="polite">
            {start ? short.format(start) : 'Start date'} – {end ? short.format(end) : 'End date'}
          </p>
          <IconButton
            icon={<Icon name={typing ? 'calendar_today' : 'edit'} />}
            aria-label={typing ? 'Switch to calendar' : 'Switch to typing dates'}
            onClick={() => setTyping((t) => !t)}
          />
        </div>
      </div>
      {typing ? (
        <div className="ydw-date-input-body ydw-date-input-range">
          <DateField label="Start date" value={start} onChange={(d) => setDraft([d, end && d && end < d ? null : end])} locale={locale} min={min} max={max} autoFocus />
          <DateField label="End date" value={end} onChange={(d) => setDraft([start, d && start && d < start ? null : d])} locale={locale} min={start ?? min} max={max} />
        </div>
      ) : (
        <>
          <div className="ydw-calendar-row ydw-date-full-weekdays" aria-hidden="true">
            {weekdays.map((w) => <span key={w.long} className="ydw-calendar-weekday">{w.narrow}</span>)}
          </div>
          <div ref={scroller} className="ydw-date-full-months">
            {months.map((m) => {
              const id = `${titleId}-${monthKey(m)}`;
              return (
                <section key={monthKey(m)} aria-labelledby={id} className="ydw-calendar">
                  <div id={id} role="heading" aria-level={2} className="ydw-date-full-month">{monthYear.format(m)}</div>
                  <MonthGrid
                    month={m}
                    focus={focus}
                    selected={draft}
                    range
                    min={min}
                    max={max}
                    locale={locale}
                    firstDayOfWeek={firstDayOfWeek}
                    label={monthYear.format(m)}
                    onKeyDown={onKey}
                    onPick={(d) => {
                      setFocus(d);
                      setDraft(pickRange(draft, d));
                    }}
                  />
                </section>
              );
            })}
          </div>
        </>
      )}
    </dialog>
  );
}
