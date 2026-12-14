import { useLayoutEffect, useState, type RefObject } from 'react';

/**
 * Whether the element (or, with `parent`, its parent) is at least `px` wide, measured before the first paint and on every resize.
 * With `hysteresis`, once wide it stays wide until the width drops that many px below `px`.
 */
export function useWidthAtLeast(ref: RefObject<HTMLElement | null>, px: number, { hysteresis = 0, parent = false } = {}) {
  const [wide, setWide] = useState(false);
  useLayoutEffect(() => {
    const el = parent ? ref.current?.parentElement : ref.current;
    if (!el) return;
    // Narrowing the content (a standard side sheet opening) can add a scrollbar that tips the row back under the threshold.
    const measure = () => setWide((w) => el.clientWidth >= (w ? px - hysteresis : px));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref, px, hysteresis, parent]);
  return wide;
}
