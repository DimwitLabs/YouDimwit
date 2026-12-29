import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { WeekdayPicker } from './WeekdayPicker';

afterEach(cleanup);

test('starts on Monday, numbers days as Date does, and keeps them in order', () => {
  const onChange = vi.fn();
  const { rerender } = render(<WeekdayPicker aria-label="Repeat" locale="en" value={[3]} onChange={onChange} />);
  const names = () => screen.getAllByRole('button').map((b) => b.getAttribute('aria-label'));
  expect(names()[0]).toBe('Monday');
  expect(screen.getByRole('button', { name: 'Wednesday' }).getAttribute('aria-pressed')).toBe('true');
  fireEvent.click(screen.getByRole('button', { name: 'Sunday' }));
  expect(onChange).toHaveBeenLastCalledWith([0, 3]);
  fireEvent.click(screen.getByRole('button', { name: 'Wednesday' }));
  expect(onChange).toHaveBeenLastCalledWith([]);
  rerender(<WeekdayPicker aria-label="Repeat" locale="en" firstDayOfWeek={0} value={[]} onChange={onChange} />);
  expect(names()[0]).toBe('Sunday');
});
