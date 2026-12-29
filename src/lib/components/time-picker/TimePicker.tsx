import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent as RPointerEvent, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import { IconButton } from '../icon-button/IconButton';
import { Button } from '../button/Button';
import { Dialog } from '../dialog/Dialog';
import { atLeast, useBreakpoint } from '../../internal/breakpoint';
import './time-picker.css';

export interface Time {
  hours: number;
  minutes: number;
}

export interface TimePickerProps {
  value: Time;
  onChange: (t: Time) => void;
  /** 24-hour clock: no AM/PM selector, and an inner ring on the dial for 12 to 23. */
  hour24?: boolean;
  /** The picker the keyboard toggle swaps with. Dial belongs in a modal; scroll suits inline use. @default 'dial' */
  variant?: 'dial' | 'scroll';
  /** Starts in keyboard input mode. */
  input?: boolean;
  /**
   * Dial layout: fields above the dial, or beside it for wide, short windows. Horizontal stacks anyway in compact
   * windows, where it cannot fit; auto goes beside from the expanded breakpoint (840px), as M3 advises.
   * @default 'vertical'
   */
  orientation?: 'vertical' | 'horizontal' | 'auto';
  /** Shown at the end of the bottom row, beside the input toggle. */
  actions?: ReactNode;
  className?: string;
}

const DIAL = 256;
const R_OUTER = 104;
const R_INNER = 68;
const ROW = 52;
const pad = (n: number) => String(n).padStart(2, '0');
const wrap = (n: number, m: number) => ((n % m) + m) % m;

export function TimePicker({ value, onChange, hour24, variant = 'dial', input: startInput, orientation = 'vertical', actions, className }: TimePickerProps) {
  const [part, setPart] = useState<'hours' | 'minutes'>('hours');
  const [inputMode, setInputMode] = useState(!!startInput);
  const pm = value.hours >= 12;
  const shownHour = hour24 ? value.hours : value.hours % 12 || 12;
  const setHours = (h: number) => onChange({ ...value, hours: wrap(h, 24) });
  const setMinutes = (m: number) => onChange({ ...value, minutes: wrap(m, 60) });
  const mode = inputMode ? 'input' : variant;
  const bp = useBreakpoint();
  // Side by side needs about 600px; a compact window always stacks.
  const horizontal = mode === 'dial' && atLeast(bp, orientation === 'auto' ? 'expanded' : 'medium') && orientation !== 'vertical';

  const period = !hour24 && (
    <div className={cx('ydw-time-period', horizontal && 'ydw-time-period-row')} role="radiogroup" aria-label="AM or PM">
      {(['AM', 'PM'] as const).map((p) => (
        <button
          key={p}
          type="button"
          role="radio"
          aria-checked={(p === 'PM') === pm}
          tabIndex={(p === 'PM') === pm ? 0 : -1}
          className="ydw-time-period-option ydw-state ydw-focus"
          onClick={() => (p === 'PM') !== pm && setHours(value.hours + 12)}
          onKeyDown={(e) => {
            if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
            e.preventDefault();
            setHours(value.hours + 12);
            const other = e.currentTarget.parentElement?.querySelector<HTMLElement>('[aria-checked="false"]');
            other?.focus();
          }}
        >
          {p}
        </button>
      ))}
    </div>
  );

  const fields =
    mode === 'input' ? (
      <InputFields value={value} hour24={hour24} pm={pm} onHours={setHours} onMinutes={setMinutes} />
    ) : mode === 'scroll' ? (
      <>
        <ScrollField
          label="Hour"
          count={hour24 ? 24 : 12}
          index={hour24 ? value.hours : value.hours % 12}
          text={(i) => (hour24 ? pad(i) : String(i || 12))}
          onIndex={(i) => setHours(hour24 ? i : i + (pm ? 12 : 0))}
        />
        <span className="ydw-time-colon" aria-hidden="true">:</span>
        <ScrollField label="Minute" count={60} index={value.minutes} text={pad} onIndex={setMinutes} />
      </>
    ) : (
      <>
        <Selector which="hours" part={part} text={hour24 ? pad(value.hours) : String(shownHour)} onSelect={setPart} onStep={(d) => setHours(value.hours + d)} wide={hour24} />
        <span className="ydw-time-colon" aria-hidden="true">:</span>
        <Selector which="minutes" part={part} text={pad(value.minutes)} onSelect={setPart} onStep={(d) => setMinutes(value.minutes + d)} wide={hour24} />
      </>
    );

  return (
    <div className={cx('ydw-time', `ydw-time-mode-${mode}`, horizontal && 'ydw-time-horizontal', className)}>
      <div className="ydw-time-head">
        <div className="ydw-time-row">
          {fields}
          {!horizontal && period}
        </div>
        {horizontal && period}
      </div>
      {mode === 'dial' && (
        <Dial value={value} hour24={hour24} part={part} pm={pm} onHours={setHours} onMinutes={setMinutes} onHourPicked={() => setPart('minutes')} />
      )}
      <div className="ydw-time-footer">
        <IconButton
          icon={<Icon name={inputMode ? (variant === 'dial' ? 'schedule' : 'swipe_vertical') : 'keyboard'} />}
          aria-label={inputMode ? (variant === 'dial' ? 'Switch to clock dial' : 'Switch to scroll picker') : 'Switch to keyboard input'}
          onClick={() => setInputMode((m) => !m)}
        />
        {actions && <span className="ydw-time-actions">{actions}</span>}
      </div>
    </div>
  );
}

function Selector({ which, part, text, onSelect, onStep, wide }: {
  which: 'hours' | 'minutes'; part: string; text: string; onSelect: (p: 'hours' | 'minutes') => void; onStep: (d: number) => void; wide?: boolean;
}) {
  return (
    <button
      type="button"
      className={cx('ydw-time-selector ydw-state ydw-focus', wide && 'ydw-time-selector-wide')}
      aria-pressed={part === which}
      aria-label={`${which === 'hours' ? 'Hour' : 'Minute'}, ${text}. Arrow keys change it.`}
      onClick={() => onSelect(which)}
      onKeyDown={(e: KeyboardEvent) => {
        const d = e.key === 'ArrowUp' ? 1 : e.key === 'ArrowDown' ? -1 : e.key === 'PageUp' ? 5 : e.key === 'PageDown' ? -5 : 0;
        if (!d) return;
        e.preventDefault();
        onSelect(which);
        onStep(d);
      }}
    >
      {text}
    </button>
  );
}

function Dial({ value, hour24, part, pm, onHours, onMinutes, onHourPicked }: {
  value: Time; hour24?: boolean; part: 'hours' | 'minutes'; pm: boolean; onHours: (h: number) => void; onMinutes: (m: number) => void; onHourPicked: () => void;
}) {
  const dial = useRef<HTMLDivElement>(null);
  const [dragAngle, setDragAngle] = useState<number | null>(null);
  const shown = useRef(0);
  const pick = (e: RPointerEvent<HTMLDivElement>, release: boolean) => {
    const r = dial.current!.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    const turn = ((Math.atan2(x, -y) * 180) / Math.PI + 360) % 360;
    setDragAngle(release ? null : turn);
    if (part === 'minutes') return onMinutes(Math.round(turn / 6) % 60);
    const h12 = Math.round(turn / 30) % 12;
    const inner = hour24 && Math.hypot(x, y) < ((R_OUTER + R_INNER) / 2) * (r.width / DIAL);
    onHours(hour24 ? (inner ? h12 + 12 : h12) : h12 + (pm ? 12 : 0));
    if (release) onHourPicked();
  };

  const ticks = part === 'hours'
    ? [
        ...Array.from({ length: 12 }, (_, i) => ({ v: hour24 ? i : i || 12, r: R_OUTER, a: i * 30 })),
        ...(hour24 ? Array.from({ length: 12 }, (_, i) => ({ v: i + 12, r: R_INNER, a: i * 30 })) : []),
      ]
    : Array.from({ length: 12 }, (_, i) => ({ v: i * 5, r: R_OUTER, a: i * 30 }));
  const angle = part === 'hours' ? (value.hours % 12) * 30 : value.minutes * 6;
  const radius = part === 'hours' && hour24 && value.hours >= 12 ? R_INNER : R_OUTER;
  const selected = (v: number) => (part === 'minutes' ? v === value.minutes : hour24 ? v === value.hours : v === (value.hours % 12 || 12));
  const between = part === 'minutes' && value.minutes % 5 !== 0 && dragAngle == null;
  const target = dragAngle ?? angle;
  const delta = ((target - shown.current) % 360 + 540) % 360 - 180;
  shown.current += delta;
  const pos = (a: number, r: number) => ({ left: DIAL / 2 + r * Math.sin((a * Math.PI) / 180), top: DIAL / 2 - r * Math.cos((a * Math.PI) / 180) });

  return (
    <div
      ref={dial}
      className="ydw-time-dial"
      aria-hidden="true"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        pick(e, false);
      }}
      onPointerMove={(e) => e.buttons && pick(e, false)}
      onPointerUp={(e) => pick(e, true)}
      onPointerCancel={() => setDragAngle(null)}
    >
      <span className="ydw-time-arm" data-dragging={dragAngle != null || undefined} style={{ rotate: `${shown.current}deg`, height: radius }}>
        <span className="ydw-time-knob">{between && <i />}</span>
      </span>
      <span className="ydw-time-center" />
      <span key={part} className="ydw-time-face">
      {ticks.map((t) => (
        <span
          key={`${t.r}-${t.v}`}
          className={cx('ydw-time-tick', t.r === R_INNER && 'ydw-time-tick-inner', dragAngle == null && selected(t.v) && 'ydw-time-tick-on')}
          style={pos(t.a, t.r)}
        >
          {part === 'minutes' || hour24 ? pad(t.v) : t.v}
        </span>
      ))}
      </span>
    </div>
  );
}

function ScrollField({ label, count, index, text, onIndex }: {
  label: string; count: number; index: number; text: (i: number) => string; onIndex: (i: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined);
  const ready = useRef(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || Math.round(el.scrollTop / ROW) === index) return;
    const smooth = ready.current && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ top: index * ROW, behavior: smooth ? 'smooth' : 'auto' });
  }, [index]);
  const latest = useRef(index);
  latest.current = index;
  useEffect(() => {
    ready.current = true;
    const el = ref.current!;
    // A field inside a closed dialog has no layout, so align it again once it is shown.
    const ro = new ResizeObserver(() => el.clientHeight && (el.scrollTop = latest.current * ROW));
    ro.observe(el);
    return () => {
      clearTimeout(settle.current);
      ro.disconnect();
    };
  }, []);

  const onKey = (e: KeyboardEvent) => {
    const steps: Record<string, number> = { ArrowUp: -1, ArrowDown: 1, PageUp: -5, PageDown: 5 };
    if (e.key in steps) onIndex(wrap(index + steps[e.key], count));
    else if (e.key === 'Home') onIndex(0);
    else if (e.key === 'End') onIndex(count - 1);
    else return;
    e.preventDefault();
  };

  return (
    <div
      ref={ref}
      role="spinbutton"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={count - 1}
      aria-valuenow={index}
      aria-valuetext={text(index)}
      className="ydw-time-scroll ydw-focus"
      onKeyDown={onKey}
      onScroll={(e) => {
        const el = e.currentTarget;
        clearTimeout(settle.current);
        settle.current = setTimeout(() => {
          const i = Math.min(count - 1, Math.max(0, Math.round(el.scrollTop / ROW)));
          if (i !== index) onIndex(i);
        }, 120);
      }}
    >
      {Array.from({ length: count }, (_, i) => (
        <span key={i} aria-hidden="true" className="ydw-time-scroll-value" data-on={i === index || undefined} onClick={() => onIndex(i)}>
          {text(i)}
        </span>
      ))}
    </div>
  );
}

function InputFields({ value, hour24, pm, onHours, onMinutes }: {
  value: Time; hour24?: boolean; pm: boolean; onHours: (h: number) => void; onMinutes: (m: number) => void;
}) {
  const [errors, setErrors] = useState({ hours: false, minutes: false });
  const shown = hour24 ? value.hours : value.hours % 12 || 12;
  const error = errors.hours ? `Enter an hour from ${hour24 ? '0 to 23' : '1 to 12'}` : errors.minutes ? 'Enter minutes from 0 to 59' : '';
  return (
    <div className="ydw-time-inputs">
      <div className="ydw-time-row">
        <TimeField
          label="Hour"
          value={shown}
          min={hour24 ? 0 : 1}
          max={hour24 ? 23 : 12}
          invalid={errors.hours}
          onValid={(ok) => setErrors((e) => ({ ...e, hours: !ok }))}
          onChange={(h) => onHours(hour24 ? h : (h % 12) + (pm ? 12 : 0))}
          onStep={(d) => onHours(value.hours + d)}
        />
        <span className="ydw-time-colon" aria-hidden="true">:</span>
        <TimeField
          label="Minute"
          value={value.minutes}
          min={0}
          max={59}
          invalid={errors.minutes}
          onValid={(ok) => setErrors((e) => ({ ...e, minutes: !ok }))}
          onChange={onMinutes}
          onStep={(d) => onMinutes(value.minutes + d)}
        />
      </div>
      <p className="ydw-time-error" role="alert">{error}</p>
    </div>
  );
}

function TimeField({ label, value, min, max, invalid, onValid, onChange, onStep }: {
  label: string; value: number; min: number; max: number; invalid: boolean; onValid: (ok: boolean) => void; onChange: (v: number) => void; onStep: (d: number) => void;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  return (
    <label className={cx('ydw-time-field', invalid && 'ydw-time-field-error')}>
      <input
        type="text"
        inputMode="numeric"
        maxLength={2}
        value={draft ?? pad(value)}
        aria-invalid={invalid || undefined}
        onChange={(e) => {
          const text = e.target.value.replace(/\D/g, '');
          const n = parseInt(text, 10);
          const ok = text !== '' && n >= min && n <= max;
          setDraft(text);
          onValid(ok);
          if (ok) onChange(n);
        }}
        onKeyDown={(e) => {
          const d = e.key === 'ArrowUp' ? 1 : e.key === 'ArrowDown' ? -1 : 0;
          if (!d) return;
          e.preventDefault();
          setDraft(null);
          onValid(true);
          onStep(d);
        }}
        onFocus={(e) => e.target.select()}
        onBlur={() => {
          setDraft(null);
          onValid(true);
        }}
      />
      <span>{label}</span>
    </label>
  );
}

export interface TimePickerDialogProps extends Omit<TimePickerProps, 'value' | 'onChange' | 'actions'> {
  open: boolean;
  value: Time;
  onClose: () => void;
  onConfirm: (t: Time) => void;
  /** Read by assistive tech only: the Expressive picker shows no headline. @default 'Select time' */
  headline?: string;
}

/** A time picker in a modal dialog with Cancel and OK. The dial picker is modal-only. */
export function TimePickerDialog({ open, value, onClose, onConfirm, headline = 'Select time', ...rest }: TimePickerDialogProps) {
  const [draft, setDraft] = useState(value);
  useEffect(() => {
    if (open) setDraft(value);
  }, [open, value]);
  return (
    <Dialog open={open} onClose={onClose} headline={headline} className="ydw-time-dialog">
      <TimePicker
        orientation="auto"
        {...rest}
        value={draft}
        onChange={setDraft}
        actions={
          <>
            <Button variant="text" onClick={onClose}>Cancel</Button>
            <Button variant="text" onClick={() => onConfirm(draft)}>OK</Button>
          </>
        }
      />
    </Dialog>
  );
}
