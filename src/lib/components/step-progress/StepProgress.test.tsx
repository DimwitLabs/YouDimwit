import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { StepProgress, type StepProgressStep } from './StepProgress';

afterEach(cleanup);

const steps: StepProgressStep[] = [
  { label: 'Read', state: 'done' },
  { label: 'Check', state: 'blocked', note: 'Two pages look empty' },
  { label: 'Write', state: 'pending' },
];

it('offers the actions only on a blocked step, and only those with a handler', () => {
  const onProceed = vi.fn();
  const { rerender } = render(<StepProgress steps={steps} />);
  expect(screen.queryByRole('button')).toBeNull();

  rerender(<StepProgress steps={steps} onProceed={onProceed} />);
  const button = screen.getByRole('button');
  expect(button.textContent).toBe('Go on anyway');
  expect(button.closest('li')?.textContent).toContain('Check');
  button.click();
  expect(onProceed).toHaveBeenCalledOnce();

  rerender(<StepProgress steps={steps.filter((s) => s.state !== 'blocked')} onProceed={onProceed} onCancel={() => {}} />);
  expect(screen.queryByRole('button')).toBeNull();
});

it("shows a blocked step's own actions in place of the list's", () => {
  render(<StepProgress steps={[{ ...steps[1], tone: 'ask', actions: <button>Open it</button> }]} onProceed={() => {}} />);
  expect(screen.getAllByRole('button').map((b) => b.textContent)).toEqual(['Open it']);
});
