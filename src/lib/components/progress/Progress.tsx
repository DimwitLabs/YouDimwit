import { cx } from '../../internal/interaction';
import './progress.css';

interface ProgressProps {
  /** 0 to 1. Omit for an indeterminate indicator. */
  value?: number;
  /** Expressive wavy active indicator. */
  wavy?: boolean;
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

const LINEAR_WAVELENGTH = 40;
const LINEAR_AMPLITUDE = 3;

/** Draws one period-aligned sine path across `width`; CSS clips it to the progress. */
function wavePath(width: number, mid: number, wavelength: number, amplitude: number): string {
  let d = `M0 ${mid}`;
  for (let x = 0; x <= width + wavelength; x += wavelength / 2) {
    const cx1 = x + wavelength / 4;
    const dir = (x / (wavelength / 2)) % 2 === 0 ? -1 : 1;
    d += ` Q${cx1} ${mid + dir * amplitude * 2} ${x + wavelength / 2} ${mid}`;
  }
  return d;
}

export interface LinearProgressProps extends ProgressProps {
  /** Expressive thick track: 8px instead of 4px. */
  thick?: boolean;
}

export function LinearProgress({ value, wavy, thick, className, ...rest }: LinearProgressProps) {
  const indeterminate = value == null;
  const height = wavy ? 4 + LINEAR_AMPLITUDE * 2 + (thick ? 4 : 0) : thick ? 8 : 4;
  return (
    <div
      {...aria(value, rest['aria-label'])}
      className={cx('ydw-linear', wavy && 'ydw-linear-wavy', thick && 'ydw-linear-thick', indeterminate && 'ydw-linear-indeterminate', className)}
      style={{ ['--p' as string]: indeterminate ? undefined : clamp(value), height }}
    >
      <div className="ydw-linear-active">
        {wavy ? (
          <svg className="ydw-linear-wave" height={height} aria-hidden="true">
            <path d={wavePath(2400, height / 2, LINEAR_WAVELENGTH, LINEAR_AMPLITUDE)} />
          </svg>
        ) : (
          <span className="ydw-linear-bar" />
        )}
      </div>
      {indeterminate && <div className="ydw-linear-active ydw-linear-active-2"><span className="ydw-linear-bar" /></div>}
      <div className="ydw-linear-track" />
      {!indeterminate && <span className="ydw-linear-stop" />}
    </div>
  );
}

export interface CircularProgressProps extends ProgressProps {
  /** 40 (default) or 48. */
  size?: 40 | 48;
}

export function CircularProgress({ value, wavy, size = 40, className, ...rest }: CircularProgressProps) {
  const indeterminate = value == null;
  const stroke = 4;
  const r = (size - stroke) / 2 - (wavy ? 1.6 : 0);
  const c = 2 * Math.PI * r;
  const p = indeterminate ? 0.25 : clamp(value);
  const gap = stroke + 4;
  const active = Math.max(0, p * c - (p > 0 && p < 1 ? gap : 0));
  const track = Math.max(0, c - p * c - (p > 0 ? gap : 0));
  const waveD = wavy ? circleWave(size / 2, r, 1.6, 12) : undefined;
  return (
    <div {...aria(value, rest['aria-label'])} className={cx('ydw-circular', indeterminate && 'ydw-circular-indeterminate', className)} style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        {!indeterminate && track > 0 && (
          <circle className="ydw-circular-track" cx={size / 2} cy={size / 2} r={r} pathLength={c} strokeDasharray={`${track} ${c}`} strokeDashoffset={-(p * c + gap / 2)} />
        )}
        {wavy ? (
          <path className="ydw-circular-active" d={waveD} pathLength={c} strokeDasharray={`${active} ${c}`} strokeDashoffset={indeterminate ? 0 : -gap / 2} />
        ) : (
          <circle className="ydw-circular-active" cx={size / 2} cy={size / 2} r={r} pathLength={c} strokeDasharray={`${active} ${c}`} strokeDashoffset={indeterminate ? 0 : -gap / 2} />
        )}
      </svg>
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
