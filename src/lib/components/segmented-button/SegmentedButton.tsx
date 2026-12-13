import type { ReactNode } from 'react';
import { cx, useRipple } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './segmented-button.css';

export interface Segment {
  value: string;
  label?: string;
  icon?: ReactNode;
  disabled?: boolean;
}

interface Common {
  segments: Segment[];
  'aria-label': string;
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
  const { segments, className } = props;
  const isOn = (v: string) => (props.multiple ? props.value.includes(v) : props.value === v);
  const toggle = (v: string) => {
    if (props.multiple) props.onChange(isOn(v) ? props.value.filter((x) => x !== v) : [...props.value, v]);
    else props.onChange(v);
  };
  return (
    <div role="group" aria-label={props['aria-label']} className={cx('ydw-segmented', className)}>
      {segments.map((s) => (
        <SegmentButton key={s.value} segment={s} on={isOn(s.value)} onClick={() => toggle(s.value)} />
      ))}
    </div>
  );
}

function SegmentButton({ segment, on, onClick }: { segment: Segment; on: boolean; onClick: () => void }) {
  const ripple = useRipple<HTMLButtonElement>(segment.disabled);
  const icon = on ? <Icon name="check" /> : segment.icon;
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
    </button>
  );
}
