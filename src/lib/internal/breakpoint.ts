import { useSyncExternalStore } from 'react';
import { breakpointFor, breakpoints, type Breakpoint } from '../tokens/static';

const subscribe = (cb: () => void) => {
  addEventListener('resize', cb);
  return () => removeEventListener('resize', cb);
};

/** The window's M3 breakpoint, updated on resize. Server rendering assumes compact. */
export function useBreakpoint(): Breakpoint {
  return useSyncExternalStore(subscribe, () => breakpointFor(innerWidth), () => 'compact');
}

export const atLeast = (current: Breakpoint, min: Breakpoint) => breakpoints[current] >= breakpoints[min];
