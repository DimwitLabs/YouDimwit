import type { ReactNode } from 'react';
import { cx, useRipple } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './segmented-button.css';

export interface Segment {
  value: string;
  label?: string;
  icon?: ReactNode;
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
  /** Track only. */
  size?: 's' | 'm';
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
  const { segments, variant = 'outlined', thumb = 'flush', size = 'm', className } = props;
  const track = variant === 'track';
  const isOn = (v: string) => (props.multiple ? props.value.includes(v) : props.value === v);
  const toggle = (v: string) => {
    if (props.multiple) props.onChange(isOn(v) ? props.value.filter((x) => x !== v) : [...props.value, v]);
    else props.onChange(v);
  };
  return (
    <div role="group" aria-label={props['aria-label']} className={cx('ydw-segmented', track && `ydw-segmented-track ydw-segmented-${thumb} ydw-segmented-${size}`, className)}>
      {segments.map((s) => (
        <SegmentButton key={s.value} segment={s} on={isOn(s.value)} check={!track} onClick={() => toggle(s.value)} />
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
      aria-label={segment.label ? undefined : segment.value}
      disabled={segment.disabled}
      className="ydw-segment ydw-state ydw-focus ydw-target"
      onPointerDown={ripple.handlers.onPointerDown}
      onClick={onClick}
    >
      {ripple.ripples}
      {icon && <span className="ydw-segment-icon">{icon}</span>}
      {segment.label && <span>{segment.label}</span>}
      {segment.count != null && <span className="ydw-segment-count">{segment.count}</span>}
    </button>
  );
}
