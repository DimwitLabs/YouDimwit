import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './stepper.css';

export interface StepperProps {
  /** The names of the steps, in order. */
  steps: string[];
  /** The current step, counted from 0. */
  step: number;
  /** Makes the finished steps buttons that go back. */
  onStep?: (step: number) => void;
  /** @default 'Steps' */
  'aria-label'?: string;
  className?: string;
}

/** Numbered steps across the top of a form. Under 480px wide only the current one shows its name. For a running job use StepProgress. */
export function Stepper({ steps, step, onStep, className, 'aria-label': label = 'Steps' }: StepperProps) {
  return (
    <ol className={cx('ydw-stepper', className)} aria-label={label}>
      {steps.map((name, i) => {
        const done = i < step;
        const content = (
          <>
            <span className="ydw-stepper-mark">{done ? <Icon name="check" /> : i + 1}</span>
            <span className="ydw-stepper-name">{name}</span>
            {done && <span className="ydw-visually-hidden">, done</span>}
          </>
        );
        return (
          <li key={i} aria-current={i === step ? 'step' : undefined} data-done={done || undefined}>
            {done && onStep ? (
              <button type="button" className="ydw-stepper-step ydw-state ydw-focus ydw-target" onClick={() => onStep(i)}>
                {content}
              </button>
            ) : (
              <span className="ydw-stepper-step">{content}</span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
