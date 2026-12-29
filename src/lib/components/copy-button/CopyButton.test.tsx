import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { CopyButton } from './CopyButton';

afterEach(cleanup);

const clipboard = (writeText: () => Promise<void>) => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });

test('copies, says so, and says when it could not', async () => {
  const write = vi.fn(async () => {});
  clipboard(write);
  render(<CopyButton value="abc" />);
  await act(async () => void fireEvent.click(screen.getByRole('button', { name: 'Copy' })));
  expect(write).toHaveBeenCalledWith('abc');
  expect(screen.getByRole('status').textContent).toBe('Copied');
  clipboard(async () => Promise.reject(new Error('no')));
  await act(async () => void fireEvent.click(screen.getByRole('button', { name: 'Copy' })));
  expect(screen.getByRole('status').textContent).toBe('Could not copy');
});
