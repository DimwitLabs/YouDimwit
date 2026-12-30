import type { ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import './progress.css';

interface ProgressProps {
  /** 0 to 1. Omit for an indeterminate indicator; switch to a value once progress is known. */
  value?: number;
  /** Expressive wavy active indicator. Avoid it at very small sizes, where the wave does not read. */
  wavy?: boolean;
  /** Active indicator and track thickness in px; 4 by default. */
  thickness?: number;
  'aria-label': string;
  className?: string;
}

const clamp = (v: number) => Math.min(1, Math.max(0, v));

function aria(value: number | undefined, label: string) {
  return {
    role: 'progressbar',
    'aria-label': label,
    'aria-valuemin': value == null ? undefined : 0,
    'aria-valuemax': value == null ? undefined : 100,
    'aria-valuenow': value == null ? undefined : Math.round(clamp(value) * 100),
  } as const;
}

const LINEAR_AMPLITUDE = 3;
const LINEAR_WAVELENGTH = 40;
const LINEAR_INDETERMINATE_WAVELENGTH = 20;
const CIRCULAR_AMPLITUDE = 1.6;
const CIRCULAR_WAVELENGTH = 15;
const TRACK_GAP = 4;

/** Draws one period-aligned sine path across `width`; CSS clips it to the progress. */
function wavePath(width: number, mid: number, wavelength: number, amplitude: number): string {
  let d = `M0 ${mid}`;
  for (let x = 0; x <= width + wavelength; x += wavelength / 2) {
    const dir = (x / (wavelength / 2)) % 2 === 0 ? -1 : 1;
    d += ` Q${x + wavelength / 4} ${mid + dir * amplitude * 2} ${x + wavelength / 2} ${mid}`;
  }
  return d;
}

export interface LinearProgressProps extends ProgressProps {
  /** With `wavy`: px from one crest to the next. @default 40, or 20 with no `value` */
  wavelength?: number;
  /** With `wavy`: px each crest rises above the middle. @default 3 */
  amplitude?: number;
  /** Shorthand for an 8px thickness. */
  thick?: boolean;
  /**
   * The 4dp dot marking the end of a determinate track. Only turn it off when the track
   * has at least 3:1 contrast with the surface behind it.
   * @default true
   */
  stop?: boolean;
  /** Text before the bar. With `label` or `valueText` the bar becomes a row; `--ydw-meter-label` sets the label width so rows line up. */
  label?: ReactNode;
  /** Text after the bar, such as "3/5"; a string is also read out as the value. */
  valueText?: ReactNode;
}

export function LinearProgress({ value, wavy, thick, thickness = thick ? 8 : 4, stop = true, wavelength: length, amplitude = LINEAR_AMPLITUDE, label, valueText, className, ...rest }: LinearProgressProps) {
  const indeterminate = value == null;
  const height = wavy ? thickness + amplitude * 2 : thickness;
  const wavelength = length ?? (indeterminate ? LINEAR_INDETERMINATE_WAVELENGTH : LINEAR_WAVELENGTH);
  const active = (
    <div className="ydw-linear-active">
      {wavy ? (
        <svg className="ydw-linear-wave" height={height} aria-hidden="true" style={{ ['--wavelength' as string]: `${wavelength}px` }}>
          <path d={wavePath(2400, height / 2, wavelength, amplitude)} />
        </svg>
      ) : (
        <span className="ydw-linear-bar" />
      )}
    </div>
  );
  const bar = (
    <div
      {...aria(value, rest['aria-label'])}
      aria-valuetext={typeof valueText === 'string' ? valueText : undefined}
      className={cx('ydw-linear', wavy && 'ydw-linear-wavy', indeterminate && 'ydw-linear-indeterminate', className)}
      style={{
        ['--p' as string]: indeterminate ? undefined : clamp(value),
        // At low progress the active indicator shows as a dot rather than nothing.
        ['--dot' as string]: !indeterminate && value > 0 ? `${thickness}px` : '0px',
        ['--thickness' as string]: `${thickness}px`,
        ['--gap' as string]: !indeterminate && value > 0 ? `${TRACK_GAP}px` : '0px',
        height,
      }}
    >
      {active}
      {indeterminate && <div className="ydw-linear-active-2">{active}</div>}
      <div className="ydw-linear-track" />
      {!indeterminate && stop && <span className="ydw-linear-stop" />}
    </div>
  );
  if (label == null && valueText == null) return bar;
  return (
    <div className="ydw-meter">
      {label != null && <span className="ydw-meter-label">{label}</span>}
      {bar}
      {valueText != null && <span className="ydw-meter-value">{valueText}</span>}
    </div>
  );
}

export interface CircularProgressProps extends ProgressProps {
  /** Diameter in px: 40 by default, 48 for the large token size; M3 allows 24 to 240. */
  size?: number;
  /** Hides the track and takes the surrounding text colour, for indicators inside buttons. @default true */
  track?: boolean;
  /** Content centred inside the ring, such as the figure it shows; for sizes large enough to hold it. */
  children?: ReactNode;
}

export function CircularProgress({ value, wavy, size = 40, thickness = 4, track = true, children, className, ...rest }: CircularProgressProps) {
  const indeterminate = value == null;
  // The wave keeps the token proportions at 40 and 48 and scales up with larger indicators.
  const scale = Math.max(1, size / 48);
  const amplitude = wavy ? CIRCULAR_AMPLITUDE * scale : 0;
  const r = (size - thickness) / 2 - amplitude;
  const c = 2 * Math.PI * r;
  const unit = 100 / c;
  const p = indeterminate ? 0.25 : clamp(value);
  const gap = (thickness + TRACK_GAP) * unit;
  const active = p === 0 ? 0 : Math.max(0.01, p * 100 - (p < 1 ? gap : 0));
  const trackLength = Math.max(0, 100 - p * 100 - (p > 0 ? gap : 0));
  const waves = Math.max(3, Math.round(c / (CIRCULAR_WAVELENGTH * scale)));
  const shape = { pathLength: 100, strokeWidth: thickness };
  return (
    <div
      {...aria(value, rest['aria-label'])}
      className={cx('ydw-circular', indeterminate && 'ydw-circular-indeterminate', !track && 'ydw-circular-trackless', className)}
      style={{ width: size, height: size }}
    >
      <svg viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        {track && !indeterminate && trackLength > 0 && (
          <circle className="ydw-circular-track" cx={size / 2} cy={size / 2} r={r} {...shape} strokeDasharray={`${trackLength} 100`} strokeDashoffset={-(p * 100 + gap / 2)} />
        )}
        {wavy ? (
          <path className="ydw-circular-active" d={circleWave(size / 2, r, amplitude, waves)} {...shape} strokeDasharray={`${active} 100`} strokeDashoffset={indeterminate ? 0 : -gap / 2} />
        ) : (
          <circle className="ydw-circular-active" cx={size / 2} cy={size / 2} r={r} {...shape} strokeDasharray={`${active} 100`} strokeDashoffset={indeterminate ? 0 : -gap / 2} />
        )}
      </svg>
      {children != null && <span className="ydw-circular-content">{children}</span>}
    </div>
  );
}

function circleWave(center: number, r: number, amplitude: number, waves: number): string {
  const steps = 240;
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const rr = r + amplitude * Math.sin(waves * t);
    d += `${i ? 'L' : 'M'}${(center + rr * Math.cos(t)).toFixed(2)} ${(center + rr * Math.sin(t)).toFixed(2)}`;
  }
  return d;
}
