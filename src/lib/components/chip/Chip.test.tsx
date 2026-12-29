import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { Chip } from './Chip';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

test('a cut label shows in full on hover, and follows the label', () => {
  const width = vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockReturnValue(200);
  const chip = () => screen.getByRole('button');
  const { rerender } = render(<Chip>First</Chip>);
  fireEvent.pointerEnter(chip());
  expect(chip().title).toBe('First');
  rerender(<Chip>Second</Chip>);
  fireEvent.pointerEnter(chip());
  expect(chip().title).toBe('Second');
  width.mockReturnValue(0);
  fireEvent.pointerEnter(chip());
  expect(chip().title).toBe('');
  rerender(<Chip title="Mine">Second</Chip>);
  fireEvent.pointerEnter(chip());
  expect(chip().title).toBe('Mine');
});
