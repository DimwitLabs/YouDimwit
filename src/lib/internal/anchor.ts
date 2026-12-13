import { useEffect, useId, type CSSProperties, type RefObject } from 'react';

const supportsAnchor = () => typeof CSS !== 'undefined' && CSS.supports('anchor-name: --a');

export type Placement = 'below' | 'above' | 'end';

/**
 * Tethers a popover to its trigger with CSS anchor positioning. Where that is
 * missing (Firefox before 145, Safari before 26), places it on toggle by
 * measuring, flipping above when there is no room below.
 */
export function useAnchor(trigger: RefObject<HTMLElement | null>, popover: RefObject<HTMLElement | null>, placement: Placement = 'below', gap = 4) {
  const name = `--ydw-anchor-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;

  useEffect(() => {
    const pop = popover.current;
    if (!pop || supportsAnchor()) return;
    const place = () => {
      const t = trigger.current?.getBoundingClientRect();
      if (!t || !pop.matches(':popover-open')) return;
      const p = pop.getBoundingClientRect();
      if (placement === 'end') {
        const fitsAfter = t.right + gap + p.width <= innerWidth - 8;
        pop.style.inset = 'auto';
        pop.style.left = `${fitsAfter ? t.right + gap : Math.max(8, t.left - p.width - gap)}px`;
        pop.style.top = `${Math.min(Math.max(8, t.top), innerHeight - p.height - 8)}px`;
        return;
      }
      const roomBelow = innerHeight - t.bottom;
      const below = placement === 'below' ? roomBelow >= p.height + gap || roomBelow > t.top : t.top < p.height + gap;
      const top = below ? t.bottom + gap : t.top - p.height - gap;
      const left = Math.min(Math.max(8, t.left), innerWidth - p.width - 8);
      pop.style.inset = 'auto';
      pop.style.top = `${Math.max(8, top)}px`;
      pop.style.left = `${left}px`;
    };
    pop.addEventListener('toggle', place);
    addEventListener('resize', place);
    addEventListener('scroll', place, true);
    return () => {
      pop.removeEventListener('toggle', place);
      removeEventListener('resize', place);
      removeEventListener('scroll', place, true);
    };
  }, [trigger, popover, placement, gap]);

  return {
    triggerStyle: { anchorName: name } as CSSProperties,
    popoverStyle: { positionAnchor: name, ['--ydw-gap' as string]: `${gap}px` } as CSSProperties,
  };
}
