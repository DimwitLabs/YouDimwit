import type { ReactNode } from 'react';
import { Button } from '../button/Button';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './step-progress.css';

export interface StepProgressStep {
  label: string;
  /** `blocked` has stopped and needs a person. */
  state: 'pending' | 'active' | 'done' | 'blocked';
  /** A second line: what it is doing, or why it stopped. Takes a LinearProgress too. */
  note?: ReactNode;
  /** A blocked step's look: `warning` for a problem (default), `ask` for a plain question. */
  tone?: 'ask' | 'warning';
  /** The step's own buttons, in any state; on a blocked step they replace the list's proceed and cancel. Use `xs` ones. */
  actions?: ReactNode;
}

export interface StepProgressProps {
  steps: StepProgressStep[];
  /** Shows the proceed button on a blocked step. */
  onProceed?: () => void;
  /** Shows the cancel button on a blocked step. */
  onCancel?: () => void;
  /** @default 'Go on anyway' */
  proceedLabel?: string;
  /** @default 'Cancel' */
  cancelLabel?: string;
  'aria-label'?: string;
}

const spoken = { pending: 'Not started', active: 'In progress', done: 'Done', blocked: 'Needs attention' } as const;

/** The steps of a running job, in order; a blocked step asks whether to go on. */
export function StepProgress({ steps, onProceed, onCancel, proceedLabel = 'Go on anyway', cancelLabel = 'Cancel', 'aria-label': ariaLabel }: StepProgressProps) {
  return (
    <ol className="ydw-steps" aria-label={ariaLabel}>
      {steps.map((s) => (
        <li key={s.label} className={cx('ydw-step', `ydw-step-${s.state}`, s.state === 'blocked' && s.tone === 'ask' && 'ydw-step-ask')} aria-current={s.state === 'active' ? 'step' : undefined}>
          <span className="ydw-step-mark" role="img" aria-label={spoken[s.state]}>
            {s.state === 'active' && <span className="ydw-step-spinner" />}
            {s.state === 'done' && <Icon name="check" />}
            {s.state === 'blocked' && <Icon name={s.tone === 'ask' ? 'help' : 'warning'} />}
          </span>
          <div className="ydw-step-text">
            <span className="ydw-step-label">{s.label}</span>
            {s.note && <div className="ydw-step-note">{s.note}</div>}
          </div>
          {(s.actions || (s.state === 'blocked' && (onProceed || onCancel))) && (
            <span className="ydw-step-actions">
              {s.actions ?? (
                <>
                  {onCancel && <Button size="xs" variant="outlined" onClick={onCancel}>{cancelLabel}</Button>}
                  {onProceed && <Button size="xs" onClick={onProceed}>{proceedLabel}</Button>}
                </>
              )}
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
