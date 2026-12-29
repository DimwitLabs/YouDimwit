import { afterEach, expect, test, vi } from 'vitest';
import { act, cleanup, render, screen } from '@testing-library/react';
import { useEffect } from 'react';
import { SnackbarHost, useSnackbar, type SnackbarOptions } from './Snackbar';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function Show({ options }: { options?: SnackbarOptions }) {
  const show = useSnackbar();
  useEffect(() => show('Saved', options), [show, options]);
  return null;
}

const mount = (options?: SnackbarOptions) => {
  vi.useFakeTimers();
  render(<SnackbarHost><Show options={options} /></SnackbarHost>);
  act(() => void vi.advanceTimersByTime(10_000));
  return document.querySelector<HTMLElement>('.ydw-snackbar')!;
};

test('a plain snackbar leaves on its own', () => {
  expect(mount().dataset.leaving).toBe('true');
});

test('an error snackbar stays until dismissed', () => {
  const bar = mount({ tone: 'error' });
  expect(bar.dataset.leaving).toBeUndefined();
  expect(screen.getByRole('button', { name: 'Dismiss' })).toBeTruthy();
  expect(bar.querySelector('.ydw-snackbar-icon')?.textContent).toBe('error');
});

test('a loading snackbar stays until it is replaced', () => {
  expect(mount({ tone: 'loading' }).dataset.leaving).toBeUndefined();
});

test('icon: false removes the tone icon', () => {
  expect(mount({ tone: 'success', icon: false }).querySelector('.ydw-snackbar-icon')).toBeNull();
});
