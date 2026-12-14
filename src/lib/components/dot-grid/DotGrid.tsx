import { useEffect, useRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import './dot-grid.css';

export interface DotGridProps extends HTMLAttributes<HTMLDivElement> {
  /** Pixels between dots. */
  spacing?: number;
  /** `faint` behind text, `default` for a canvas, `strong` where the grid is something to snap to. */
  tone?: 'faint' | 'default' | 'strong';
  /**
   * Brand option: stronger dots in a circle around a fine pointer. Off on touch and under reduced motion.
   * The one pointer-following effect in the library, so keep it to brand surfaces.
   */
  spotlight?: boolean;
  children?: ReactNode;
}

const canSpotlight = () =>
  typeof matchMedia === 'function' && matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;

/** A dot-grid surface, like squared paper; the dots scroll with the content. */
export function DotGrid({ spacing = 24, tone = 'default', spotlight, className, style, children, ...rest }: DotGridProps) {
  const ref = useRef<HTMLDivElement>(null);

  // A deliberate brand exception to "hover only changes a state layer": Parcourse's canvas lights up under the pointer.
  useEffect(() => {
    const el = ref.current;
    if (!spotlight || !el || !canSpotlight()) return;
    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = el.getBoundingClientRect();
        el.style.setProperty('--ydw-spot-x', `${e.clientX - box.left + el.scrollLeft}px`);
        el.style.setProperty('--ydw-spot-y', `${e.clientY - box.top + el.scrollTop}px`);
      });
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      el.style.removeProperty('--ydw-spot-x');
      el.style.removeProperty('--ydw-spot-y');
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      leave();
    };
  }, [spotlight]);

  return (
    <div
      ref={ref}
      className={cx('ydw-dot-grid', `ydw-dot-grid-${tone}`, spotlight && 'ydw-dot-grid-spotlight', className)}
      style={{ ['--ydw-dot-spacing' as string]: `${spacing}px`, ...style }}
      {...rest}
    >
      {children}
    </div>
  );
}
