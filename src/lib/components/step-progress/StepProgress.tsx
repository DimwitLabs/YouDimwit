import { Button } from '../button/Button';
import { Icon } from '../icon/Icon';
import './step-progress.css';

export interface StepProgressStep {
  label: string;
  state: 'pending' | 'active' | 'done' | 'blocked';
  /** A second line: what it is doing, or why it stopped. */
  note?: string;
}

export interface StepProgressProps {
  steps: StepProgressStep[];
  /** Shows the proceed button on a blocked step. */
  onProceed?: () => void;
  /** Shows the cancel button on a blocked step. */
  onCancel?: () => void;
  proceedLabel?: string;
  cancelLabel?: string;
  'aria-label'?: string;
}

const marks = { done: 'check', blocked: 'warning' } as const;
const spoken = { pending: 'Not started', active: 'In progress', done: 'Done', blocked: 'Needs attention' } as const;

/** The steps of a running job, in order; a blocked step asks whether to go on. */
export function StepProgress({ steps, onProceed, onCancel, proceedLabel = 'Go on anyway', cancelLabel = 'Cancel', 'aria-label': ariaLabel }: StepProgressProps) {
  return (
    <ol className="ydw-steps" aria-label={ariaLabel}>
      {steps.map((s) => (
        <li key={s.label} className={`ydw-step ydw-step-${s.state}`} aria-current={s.state === 'active' ? 'step' : undefined}>
          <span className="ydw-step-mark" role="img" aria-label={spoken[s.state]}>
            {s.state === 'active' && <span className="ydw-step-spinner" />}
            {(s.state === 'done' || s.state === 'blocked') && <Icon name={marks[s.state]} />}
          </span>
          <span className="ydw-step-text">
            <span className="ydw-step-label">{s.label}</span>
            {s.note && <span className="ydw-step-note">{s.note}</span>}
          </span>
          {s.state === 'blocked' && (onProceed || onCancel) && (
            <span className="ydw-step-actions">
              {onCancel && <Button size="xs" variant="outlined" onClick={onCancel}>{cancelLabel}</Button>}
              {onProceed && <Button size="xs" onClick={onProceed}>{proceedLabel}</Button>}
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
