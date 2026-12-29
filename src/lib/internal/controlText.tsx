import { useId, type ReactNode } from 'react';

/** The label of a checkbox, radio or switch, with an optional line under it that describes the control without joining its name. */
export function useControlText(label: ReactNode, supporting?: ReactNode) {
  const id = useId();
  if (!supporting) return { text: <span>{label}</span>, named: undefined };
  return {
    text: (
      <span className="ydw-control-text">
        <span id={`${id}-label`}>{label}</span>
        <span id={`${id}-note`} className="ydw-control-note">{supporting}</span>
      </span>
    ),
    named: { 'aria-labelledby': `${id}-label`, 'aria-describedby': `${id}-note` },
  };
}
