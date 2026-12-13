import { useRef, useState, type KeyboardEvent, type PointerEvent as RPointerEvent } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import { IconButton } from '../icon-button/IconButton';
import './time-picker.css';

export interface Time {
  hours: number;
  minutes: number;
}

export interface TimePickerProps {
  value: Time;
  onChange: (t: Time) => void;
  /** 24-hour clock: no AM/PM selector, and an inner ring on the dial for 13 to 00. */
  hour24?: boolean;
  /** Starts in keyboard input mode. */
  input?: boolean;
}

const DIAL = 256;
const R_OUTER = 100;
const R_INNER = 66;
const pad = (n: number) => String(n).padStart(2, '0');

export function TimePicker({ value, onChange, hour24, input: startInput }: TimePickerProps) {
  const [part, setPart] = useState<'hours' | 'minutes'>('hours');
  const [inputMode, setInputMode] = useState(!!startInput);
  const dial = useRef<HTMLDivElement>(null);
  const pm = value.hours >= 12;
  const shownHour = hour24 ? value.hours : value.hours % 12 || 12;

  const setHours = (h: number) => onChange({ ...value, hours: ((h % 24) + 24) % 24 });
  const setMinutes = (m: number) => onChange({ ...value, minutes: ((m % 60) + 60) % 60 });

  const pick = (e: RPointerEvent<HTMLDivElement>, release: boolean) => {
    const r = dial.current!.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    const angle = (Math.atan2(x, -y) * 180) / Math.PI;
    const turn = (angle + 360) % 360;
    if (part === 'minutes') {
      setMinutes(Math.round(turn / 6) % 60);
    } else {
      const h12 = Math.round(turn / 30) % 12;
      const inner = hour24 && Math.hypot(x, y) < ((R_OUTER + R_INNER) / 2) * (r.width / DIAL);
      const h = hour24 ? (inner ? (h12 === 0 ? 0 : h12 + 12) : h12 === 0 ? 12 : h12) : h12 + (pm ? 12 : 0);
      setHours(h);
      if (release) setPart('minutes');
    }
  };

  const selector = (which: 'hours' | 'minutes', text: string) => (
    <button
      type="button"
      className="ydw-time-selector ydw-state ydw-focus"
      aria-pressed={part === which}
      aria-label={which === 'hours' ? `Hour, ${text}` : `Minute, ${text}`}
      onClick={() => setPart(which)}
      onKeyDown={(e: KeyboardEvent) => {
        const d = e.key === 'ArrowUp' ? 1 : e.key === 'ArrowDown' ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        if (which === 'hours') setHours(value.hours + d);
        else setMinutes(value.minutes + d);
      }}
    >
      {text}
    </button>
  );

  const ticks = part === 'hours'
    ? [...Array.from({ length: 12 }, (_, i) => ({ v: hour24 ? (i === 0 ? 12 : i) : i === 0 ? 12 : i, r: R_OUTER, a: i * 30 })),
       ...(hour24 ? Array.from({ length: 12 }, (_, i) => ({ v: i === 0 ? 0 : i + 12, r: R_INNER, a: i * 30 })) : [])]
    : Array.from({ length: 12 }, (_, i) => ({ v: i * 5, r: R_OUTER, a: i * 30 }));
  const selAngle = part === 'hours' ? (value.hours % 12) * 30 : value.minutes * 6;
  const selR = part === 'hours' && hour24 && (value.hours === 0 || value.hours > 12) ? R_INNER : R_OUTER;
  const label = (v: number) => (part === 'minutes' ? pad(v) : hour24 && v === 0 ? '00' : String(v));
  const selected = (v: number) => (part === 'minutes' ? v === value.minutes : hour24 ? v === value.hours : v === shownHour);

  return (
    <div className={cx('ydw-time', inputMode && 'ydw-time-input-mode')}>
      <p className="ydw-time-headline">{inputMode ? 'Enter time' : 'Select time'}</p>
      <div className="ydw-time-row">
        {inputMode ? (
          <>
            <TimeField label="Hour" value={shownHour} min={hour24 ? 0 : 1} max={hour24 ? 23 : 12} onChange={(h) => setHours(hour24 ? h : (h % 12) + (pm ? 12 : 0))} />
            <span className="ydw-time-colon">:</span>
            <TimeField label="Minute" value={value.minutes} min={0} max={59} onChange={setMinutes} />
          </>
        ) : (
          <>
            {selector('hours', hour24 ? pad(value.hours) : String(shownHour))}
            <span className="ydw-time-colon" aria-hidden="true">:</span>
            {selector('minutes', pad(value.minutes))}
          </>
        )}
        {!hour24 && (
          <div className="ydw-time-period" role="radiogroup" aria-label="AM or PM">
            {(['AM', 'PM'] as const).map((p) => (
              <button
                key={p}
                type="button"
                role="radio"
                aria-checked={(p === 'PM') === pm}
                className="ydw-time-period-option ydw-state ydw-focus"
                onClick={() => (p === 'PM') !== pm && setHours(value.hours + (pm ? -12 : 12))}
              >
                {p}
              </button>
            ))}
          </div>
        )}
      </div>
      {!inputMode && (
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
        >
          <span className="ydw-time-hand" style={{ rotate: `${selAngle}deg`, height: selR }} />
          <span className="ydw-time-center" />
          {ticks.map((t) => {
            const rad = (t.a * Math.PI) / 180;
            return (
              <span
                key={`${t.r}-${t.v}`}
                className={cx('ydw-time-tick', t.r === R_INNER && 'ydw-time-tick-inner', selected(t.v) && 'ydw-time-tick-on')}
                style={{ left: DIAL / 2 + t.r * Math.sin(rad), top: DIAL / 2 - t.r * Math.cos(rad) }}
              >
                {label(t.v)}
              </span>
            );
          })}
        </div>
      )}
      <div className="ydw-time-footer">
        <IconButton
          icon={<Icon name={inputMode ? 'schedule' : 'keyboard'} />}
          aria-label={inputMode ? 'Switch to clock' : 'Switch to keyboard input'}
          onClick={() => setInputMode((m) => !m)}
        />
      </div>
    </div>
  );
}

function TimeField({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  return (
    <label className="ydw-time-field">
      <input
        type="text"
        inputMode="numeric"
        maxLength={2}
        value={pad(value)}
        aria-label={label}
        onChange={(e) => {
          const n = parseInt(e.target.value.replace(/\D/g, ''), 10);
          if (!Number.isNaN(n) && n >= min && n <= max) onChange(n);
        }}
        onFocus={(e) => e.target.select()}
      />
      <span>{label}</span>
    </label>
  );
}
