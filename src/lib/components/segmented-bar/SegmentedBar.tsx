import { cx } from '../../internal/interaction';
import './segmented-bar.css';

export interface SegmentedBarPart {
  label: string;
  /** Any unit; the parts are drawn as shares of their sum. */
  value: number;
  /** Any CSS colour; defaults to the next colour in the kit's series. */
  color?: string;
}

export interface SegmentedBarProps {
  parts: SegmentedBarPart[];
  /** The swatch, label and percentage of each part under the bar. @default true */
  legend?: boolean;
  /** What the whole bar measures; read out before the shares. */
  'aria-label': string;
  className?: string;
}

const series = ['primary', 'tertiary', 'secondary', 'outline', 'primary-container', 'tertiary-container', 'secondary-container', 'outline-variant'];

/** Whole percentages that sum to 100: the largest remainders take the points rounding down leaves over. */
export function shares(values: number[]): number[] {
  const total = values.reduce((a, b) => a + b, 0);
  if (total <= 0) return values.map(() => 0);
  const exact = values.map((v) => (v / total) * 100);
  const out = exact.map(Math.floor);
  const left = 100 - out.reduce((a, b) => a + b, 0);
  exact
    .map((e, i) => [e - out[i], i])
    .sort((a, b) => b[0] - a[0])
    .slice(0, left)
    .forEach(([, i]) => out[i]++);
  return out;
}

/** One bar split by share, for how a total divides. Read as an image with the shares as its text. */
export function SegmentedBar({ parts, legend = true, 'aria-label': ariaLabel, className }: SegmentedBarProps) {
  const pct = shares(parts.map((p) => Math.max(0, p.value)));
  const total = parts.reduce((sum, p) => sum + Math.max(0, p.value), 0);
  const color = (i: number) => parts[i].color ?? `var(--md-sys-color-${series[i % series.length]})`;
  return (
    <div className={cx('ydw-segbar', className)} role="img" aria-label={`${ariaLabel}: ${parts.map((p, i) => `${p.label} ${pct[i]}%`).join(', ')}`}>
      <div className="ydw-segbar-track">
        {parts.map((p, i) => p.value > 0 && <span key={i} style={{ flexGrow: (p.value / total) * 100, background: color(i) }} />)}
      </div>
      {legend && (
        <ul className="ydw-segbar-legend">
          {parts.map((p, i) => (
            <li key={i}>
              <span className="ydw-segbar-swatch" style={{ background: color(i) }} />
              {p.label} <b>{pct[i]}%</b>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
