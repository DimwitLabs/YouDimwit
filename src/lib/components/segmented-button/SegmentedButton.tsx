import type { ReactNode } from 'react';
import { cx, useRipple } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './segmented-button.css';

export interface Segment {
  /** Unique among the segments. */
  value: string;
  label?: ReactNode;
  /** Names an icon-only segment; without it the value is read out. */
  'aria-label'?: string;
  /** A longer description, shown on hover. */
  title?: string;
  icon?: ReactNode;
  /** After the label, such as an arrow for the sort direction. */
  trailingIcon?: ReactNode;
  disabled?: boolean;
  /** A small count chip after the label. */
  count?: number;
}

interface Common {
  segments: Segment[];
  'aria-label': string;
  /** `track` sets the options in a rounded track, equal in width and with no check icon. */
  variant?: 'outlined' | 'track';
  /** Track only: `flush` fills the picked option edge to edge in primary, `inset` is a tonal pill inside the track, `raised` a light pill with a shadow. */
  thumb?: 'flush' | 'inset' | 'raised';
  /** Track only: 28, 34 or 48px high. */
  size?: 'xs' | 's' | 'm';
  /** Track only: `stacked` sets each icon above its label, 56px high; `auto` does so under 600px wide. */
  layout?: 'row' | 'stacked' | 'auto';
  /** Locks every segment. */
  disabled?: boolean;
  className?: string;
}

export type SegmentedButtonProps = Common &
  (
    | { multiple?: false; value: string; onChange: (value: string) => void }
    | { multiple: true; value: string[]; onChange: (value: string[]) => void }
  );

/**
 * Not recommended in M3 Expressive: use a connected ButtonGroup instead. Two to five segments;
 * a selected segment shows a check in place of its icon.
 */
export function SegmentedButton(props: SegmentedButtonProps) {
  const { segments, variant = 'outlined', thumb = 'flush', size = 'm', layout = 'row', disabled, className } = props;
  const track = variant === 'track';
  const isOn = (v: string) => (props.multiple ? props.value.includes(v) : props.value === v);
  const toggle = (v: string) => {
    if (props.multiple) props.onChange(isOn(v) ? props.value.filter((x) => x !== v) : [...props.value, v]);
    else props.onChange(v);
  };
  return (
    <div role="group" aria-label={props['aria-label']} className={cx('ydw-segmented', track && `ydw-segmented-track ydw-segmented-${thumb} ydw-segmented-${size}`, track && layout !== 'row' && `ydw-segmented-${layout}`, className)}>
      {segments.map((s) => (
        <SegmentButton key={s.value} segment={disabled ? { ...s, disabled } : s} on={isOn(s.value)} check={!track} onClick={() => toggle(s.value)} />
      ))}
    </div>
  );
}

function SegmentButton({ segment, on, check, onClick }: { segment: Segment; on: boolean; check: boolean; onClick: () => void }) {
  const ripple = useRipple<HTMLButtonElement>(segment.disabled);
  const icon = on && check ? <Icon name="check" /> : segment.icon;
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={segment['aria-label'] ?? (segment.label ? undefined : segment.value)}
      title={segment.title}
      disabled={segment.disabled}
      className="ydw-segment ydw-state ydw-focus ydw-target"
      onPointerDown={ripple.handlers.onPointerDown}
      onClick={onClick}
    >
      {ripple.ripples}
      {icon && <span className="ydw-segment-icon">{icon}</span>}
      {segment.label && <span>{segment.label}</span>}
      {segment.trailingIcon && <span className="ydw-segment-icon">{segment.trailingIcon}</span>}
      {segment.count != null && <span className="ydw-segment-count">{segment.count}</span>}
    </button>
  );
}
