import { useEffect, useState } from 'react';

/** How far a region (the window when omitted) has scrolled, and whether it last moved down. */
export function useScroll(target: HTMLElement | null | undefined): { y: number; down: boolean } {
  const [state, setState] = useState({ y: 0, down: false });
  useEffect(() => {
    const el: HTMLElement | Window = target ?? window;
    const read = () => {
      const y = target ? target.scrollTop : window.scrollY;
      setState((s) => (y === s.y ? s : { y, down: y > s.y }));
    };
    read();
    el.addEventListener('scroll', read, { passive: true });
    return () => el.removeEventListener('scroll', read);
  }, [target]);
  return state;
}
