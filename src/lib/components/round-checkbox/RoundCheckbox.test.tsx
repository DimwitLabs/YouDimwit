import { cleanup, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, expect, it } from 'vitest';
import { RoundCheckbox, RoundRadio } from './RoundCheckbox';

afterEach(cleanup);

it('sets and clears the mixed state on the real input, and hands out its ref', () => {
  const ref = createRef<HTMLInputElement>();
  const { rerender } = render(<RoundCheckbox ref={ref} label="All" indeterminate />);
  const input = screen.getByRole('checkbox', { name: 'All' }) as HTMLInputElement;
  expect(ref.current).toBe(input);
  expect(input.indeterminate).toBe(true);
  rerender(<RoundCheckbox ref={ref} label="All" />);
  expect(input.indeterminate).toBe(false);
});

it('renders a radio named by its label', () => {
  render(<RoundRadio label="Weekly" name="period" defaultChecked />);
  expect((screen.getByRole('radio', { name: 'Weekly' }) as HTMLInputElement).checked).toBe(true);
});
