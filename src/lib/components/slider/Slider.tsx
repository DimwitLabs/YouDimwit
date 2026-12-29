import { useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent as RPointerEvent, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import './slider.css';

export type SliderSize = 'xs' | 's' | 'm' | 'l' | 'xl';

interface Common {
  min?: number;
  max?: number;
  /** The size of one step. */
  step?: number;
  /** Shows a dot at each step: the stops configuration. */
  stops?: boolean;
  /** Shows the value beside the handle while it is dragged or focused. */
  valueLabel?: boolean;
  /** How the value reads in the bubble and to a screen reader. */
  format?: (v: number) => string;
  /** Values grow upwards when vertical. */
  orientation?: 'horizontal' | 'vertical';
  /** Track thickness: 16, 24, 40, 56 or 96px. */
  size?: SliderSize;
  disabled?: boolean;
  name?: string;
  className?: string;
}

export interface SliderProps extends Common {
  value: number;
  onChange: (value: number) => void;
  'aria-label': string;
  /** The active track starts at the middle of the range, for values either side of a default. */
  centered?: boolean;
  /** Inset icon inside the track; shown only on standard sliders of size m and up. */
  icon?: ReactNode;
}

export interface RangeSliderProps extends Common {
  value: [number, number];
  onChange: (value: [number, number]) => void;
  'aria-label': [string, string];
}

const snap = (v: number, min: number, max: number, step: number) =>
  Math.min(max, Math.max(min, Math.round((v - min) / step) * step + min));

// Half the 4px handle plus the 6px space on each side of it.
const GAP = 8;
const ICON: Record<SliderSize, number> = { xs: 0, s: 0, m: 24, l: 24, xl: 32 };
// 8px from the end, or centred in the 28px corner of XL, whose 32px icon would otherwise crowd the curve.
const ICON_PAD: Record<SliderSize, number> = { xs: 8, s: 8, m: 8, l: 8, xl: 12 };

export function Slider({ centered, icon, ...props }: SliderProps) {
  return (
    <SliderBase
      {...props}
      values={[props.value]}
      labels={[props['aria-label']]}
      onValues={(v) => props.onChange(v[0])}
      centered={centered}
      icon={centered ? undefined : icon}
    />
  );
}

export function RangeSlider(props: RangeSliderProps) {
  return <SliderBase {...props} values={props.value} labels={props['aria-label']} onValues={(v) => props.onChange([v[0], v[1]])} />;
}

function SliderBase({
  values, labels, onValues, centered, icon, min = 0, max = 100, step = 1, stops, valueLabel, format = String,
  orientation = 'horizontal', size = 'xs', disabled, name, className,
}: Common & { values: number[]; labels: string[]; onValues: (v: number[]) => void; centered?: boolean; icon?: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState<number | null>(null);
  const [length, setLength] = useState(0);
  const vertical = orientation === 'vertical';
  const range = values.length === 2;
  const frac = (v: number) => (v - min) / (max - min);

  useLayoutEffect(() => {
    const el = track.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => setLength(vertical ? el.clientHeight : el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, [vertical]);

  const set = (i: number, v: number) => {
    const next = [...values];
    next[i] = snap(v, min, max, step);
    if (range) next[i] = i === 0 ? Math.min(next[0], values[1]) : Math.max(next[1], values[0]);
    if (next[i] !== values[i]) onValues(next);
  };

  const rtl = () => !vertical && getComputedStyle(track.current!).direction === 'rtl';

  const fromPointer = (e: RPointerEvent) => {
    const r = track.current!.getBoundingClientRect();
    const f = vertical ? (r.bottom - e.clientY) / r.height : rtl() ? (r.right - e.clientX) / r.width : (e.clientX - r.left) / r.width;
    return min + Math.min(1, Math.max(0, f)) * (max - min);
  };

  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    if (disabled || e.button !== 0) return;
    const v = fromPointer(e);
    const i = range ? (Math.abs(v - values[0]) <= Math.abs(v - values[1]) ? 0 : 1) : 0;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(i);
    set(i, v);
    track.current?.querySelectorAll<HTMLElement>('[role=slider]')[i]?.focus();
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => dragging != null && set(dragging, fromPointer(e));
  const onUp = () => setDragging(null);

  const onKey = (i: number) => (e: KeyboardEvent) => {
    const big = Math.max(step, snap((max - min) / 10, 0, max - min, step));
    const by = e.shiftKey ? big : step;
    const back = rtl() ? -1 : 1;
    const delta: Record<string, number> = {
      ArrowRight: by * back, ArrowLeft: -by * back, ArrowUp: by, ArrowDown: -by, PageUp: big, PageDown: -big,
    };
    if (e.key in delta) set(i, values[i] + delta[e.key]);
    else if (e.key === 'Home') set(i, min);
    else if (e.key === 'End') set(i, max);
    else return;
    e.preventDefault();
  };

  const handles = values.map(frac);
  const mid = 0.5;
  const [activeFrom, activeTo] = range ? handles : centered ? [Math.min(mid, handles[0]), Math.max(mid, handles[0])] : [0, handles[0]];
  const nearHandle = (f: number) => handles.some((h) => Math.abs(h - f) < 1e-9);

  const along = (from: number, to: number): CSSProperties => {
    const s = from === 0 ? 0 : nearHandle(from) ? GAP : 0;
    const e = to === 1 ? 0 : nearHandle(to) ? GAP : 0;
    const start = `calc(${from * 100}% + ${s}px)`;
    const len = `max(0px, calc(${(to - from) * 100}% - ${s + e}px))`;
    return vertical ? { bottom: start, height: len } : { insetInlineStart: start, width: len };
  };
  const at = (f: number): CSSProperties => (vertical ? { bottom: `${f * 100}%` } : { insetInlineStart: `${f * 100}%` });
  // End stops sit at the centre of the track's corner radius, so they stay clear of its curve.
  const stopAt = (f: number): CSSProperties => {
    const p = `clamp(var(--radius) - 2px, ${f * 100}% - 2px, 100% - var(--radius) - 2px)`;
    return vertical ? { bottom: p } : { insetInlineStart: p };
  };

  const cuts = [0, ...handles, 1];
  const inactive = cuts.slice(1).map((to, k) => [cuts[k], to] as const).filter(([a, b]) => a < activeFrom || b > activeTo);
  const stopFracs = stops
    ? Array.from({ length: Math.round((max - min) / step) + 1 }, (_, k) => k / Math.round((max - min) / step))
    : range || centered ? [0, 1] : [1];
  const px = (f: number) => f * length;
  const hiddenStop = (f: number) => length > 0 && handles.some((h) => Math.abs(px(h) - px(f)) < GAP + 2);

  const iconSize = ICON[size];
  const iconPad = ICON_PAD[size];
  const iconOnActive = length > 0 && px(handles[0]) - GAP >= iconSize + 2 * iconPad;
  const iconStyle: CSSProperties = iconOnActive
    ? (vertical ? { bottom: iconPad } : { insetInlineStart: iconPad })
    : (vertical ? { bottom: `calc(${handles[0] * 100}% + ${GAP + iconPad}px)` } : { insetInlineStart: `calc(${handles[0] * 100}% + ${GAP + iconPad}px)` });
  const showIcon = icon && iconSize > 0 && length > 0 && (iconOnActive || length - px(handles[0]) - GAP >= iconSize + 2 * iconPad);

  return (
    <div className={cx('ydw-slider', `ydw-slider-${size}`, vertical && 'ydw-slider-vertical', disabled && 'ydw-slider-disabled', className)}>
      <div ref={track} className="ydw-slider-track" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
        {inactive.map(([a, b], k) => (
          <span key={k} className={cx('ydw-slider-part', a === 0 && 'ydw-slider-first', b === 1 && 'ydw-slider-last')} style={along(a, b)} />
        ))}
        <span className={cx('ydw-slider-part ydw-slider-active', activeFrom === 0 && 'ydw-slider-first', activeTo === 1 && 'ydw-slider-last')} style={along(activeFrom, activeTo)} />
        {stopFracs.map((f) =>
          hiddenStop(f) ? null : (
            <span key={f} className="ydw-slider-stop" data-on={(f >= activeFrom && f <= activeTo) || undefined} style={stopAt(f)} />
          ),
        )}
        {showIcon && (
          <span className="ydw-slider-icon" data-on={iconOnActive || undefined} style={iconStyle} aria-hidden="true">
            {icon}
          </span>
        )}
        {values.map((v, i) => (
          <span
            key={i}
            role="slider"
            tabIndex={disabled ? -1 : 0}
            aria-label={labels[i]}
            aria-orientation={orientation}
            aria-valuemin={range && i === 1 ? values[0] : min}
            aria-valuemax={range && i === 0 ? values[1] : max}
            aria-valuenow={v}
            aria-valuetext={format(v)}
            aria-disabled={disabled || undefined}
            className="ydw-slider-handle ydw-focus"
            data-dragging={dragging === i || undefined}
            style={at(handles[i])}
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
