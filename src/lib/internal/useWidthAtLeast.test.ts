import { afterEach, expect, test, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { useWidthAtLeast } from './useWidthAtLeast';

afterEach(() => vi.unstubAllGlobals());

test('once wide, stays wide until the width drops more than the hysteresis below the threshold', () => {
  let resized = () => {};
  vi.stubGlobal('ResizeObserver', class {
    constructor(cb: () => void) { resized = cb; }
    observe() {}
    disconnect() {}
  });
  const el = document.createElement('div');
  let width = 830;
  Object.defineProperty(el, 'clientWidth', { get: () => width });
  const { result } = renderHook(() => useWidthAtLeast({ current: el }, 840, { hysteresis: 16 }));
  const resize = (w: number) => act(() => { width = w; resized(); });

  expect(result.current).toBe(false);
  resize(840);
  expect(result.current).toBe(true);
  resize(830);
  expect(result.current).toBe(true);
  resize(823);
  expect(result.current).toBe(false);
  resize(830);
  expect(result.current).toBe(false);
});
