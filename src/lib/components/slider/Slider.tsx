import { useRef, useState, type KeyboardEvent, type PointerEvent as RPointerEvent } from 'react';
import { cx } from '../../internal/interaction';
import './slider.css';

interface Common {
  min?: number;
  max?: number;
  step?: number;
  /** Shows a dot at each step, for discrete sliders. */
  stops?: boolean;
  /** Shows the value above the handle while it is dragged or focused. */
  valueLabel?: boolean;
  format?: (v: number) => string;
  disabled?: boolean;
  name?: string;
  className?: string;
}

export interface SliderProps extends Common {
  value: number;
  onChange: (value: number) => void;
  'aria-label': string;
}

export interface RangeSliderProps extends Common {
  value: [number, number];
  onChange: (value: [number, number]) => void;
  'aria-label': [string, string];
}

const snap = (v: number, min: number, max: number, step: number) =>
  Math.min(max, Math.max(min, Math.round((v - min) / step) * step + min));

export function Slider(props: SliderProps) {
  return <SliderBase {...props} values={[props.value]} labels={[props['aria-label']]} onValues={(v) => props.onChange(v[0])} />;
}

export function RangeSlider(props: RangeSliderProps) {
  return <SliderBase {...props} values={props.value} labels={props['aria-label']} onValues={(v) => props.onChange([v[0], v[1]])} />;
}

function SliderBase({
  values, labels, onValues, min = 0, max = 100, step = 1, stops, valueLabel, format = String, disabled, name, className,
}: Common & { values: number[]; labels: string[]; onValues: (v: number[]) => void }) {
  const track = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState<number | null>(null);
  const frac = (v: number) => (v - min) / (max - min);
  const range = values.length === 2;

  const set = (i: number, v: number) => {
    const next = [...values];
    next[i] = snap(v, min, max, step);
    if (range) next[i] = i === 0 ? Math.min(next[0], values[1]) : Math.max(next[1], values[0]);
    if (next[i] !== values[i]) onValues(next);
  };

  const fromPointer = (clientX: number) => {
    const r = track.current!.getBoundingClientRect();
    const f = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    return min + f * (max - min);
  };

  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    if (disabled || e.button !== 0) return;
    const v = fromPointer(e.clientX);
    const i = range ? (Math.abs(v - values[0]) <= Math.abs(v - values[1]) ? 0 : 1) : 0;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(i);
    set(i, v);
    track.current?.querySelectorAll<HTMLElement>('[role=slider]')[i]?.focus();
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => dragging != null && set(dragging, fromPointer(e.clientX));
  const onUp = () => setDragging(null);

  const onKey = (i: number) => (e: KeyboardEvent) => {
    const big = Math.max(step, (max - min) / 10);
    const delta: Record<string, number> = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step, PageUp: big, PageDown: -big };
    if (e.key in delta) set(i, values[i] + delta[e.key]);
    else if (e.key === 'Home') set(i, min);
    else if (e.key === 'End') set(i, max);
    else return;
    e.preventDefault();
  };

  const lo = range ? frac(values[0]) : 0;
  const hi = frac(values[values.length - 1]);
  const stopCount = stops ? Math.round((max - min) / step) : 0;

  return (
    <div
      className={cx('ydw-slider', range && 'ydw-slider-range', disabled && 'ydw-slider-disabled', className)}
      style={{ ['--lo' as string]: lo, ['--hi' as string]: hi }}
    >
      <div ref={track} className="ydw-slider-track" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
        {range && <span className="ydw-slider-inactive ydw-slider-before" />}
        <span className="ydw-slider-active" />
        <span className="ydw-slider-inactive ydw-slider-after" />
        {stops &&
          Array.from({ length: stopCount + 1 }, (_, k) => k / stopCount).map((f) => (
            <span key={f} className="ydw-slider-stop" data-on={(f >= lo && f <= hi) || undefined} style={{ left: `${f * 100}%` }} />
          ))}
        {values.map((v, i) => (
          <span
            key={i}
            role="slider"
            tabIndex={disabled ? -1 : 0}
            aria-label={labels[i]}
            aria-valuemin={range && i === 1 ? values[0] : min}
            aria-valuemax={range && i === 0 ? values[1] : max}
            aria-valuenow={v}
            aria-valuetext={format(v)}
            aria-disabled={disabled || undefined}
            className="ydw-slider-handle ydw-focus"
            data-dragging={dragging === i || undefined}
            style={{ left: `${frac(v) * 100}%` }}
            onKeyDown={onKey(i)}
          >
            {valueLabel && <span className="ydw-slider-value" aria-hidden="true">{format(v)}</span>}
          </span>
        ))}
      </div>
      {name && values.map((v, i) => <input key={i} type="hidden" name={range ? `${name}[${i}]` : name} value={v} />)}
    </div>
  );
}
