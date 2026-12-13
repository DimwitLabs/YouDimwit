import { useEffect, useMemo, useRef } from 'react';
import { cx } from '../../internal/interaction';
import { materialShapes, Morph, morphToSvgPath, type MaterialShapeName } from '../../shapes';
import { springAt } from '../../motion/spring';
import { motionSchemes } from '../../motion/tokens';
import './loading-indicator.css';

const SEQUENCE: MaterialShapeName[] = ['softBurst', 'cookie9Sided', 'pentagon', 'pill', 'sunny', 'cookie4Sided', 'oval'];
const STEP_MS = 650;
const SPIN_DEG_PER_STEP = 90;

const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export interface LoadingIndicatorProps {
  /** Sits the shape on a primary-container circle, for use over content. */
  contained?: boolean;
  'aria-label': string;
  className?: string;
}

/** The Expressive loading indicator: for waits under about five seconds, where a progress bar would flash. */
export function LoadingIndicator({ contained, className, ...rest }: LoadingIndicatorProps) {
  const path = useRef<SVGPathElement>(null);
  const morphs = useMemo(
    () => SEQUENCE.map((name, i) => new Morph(materialShapes[name], materialShapes[SEQUENCE[(i + 1) % SEQUENCE.length]])),
    [],
  );

  useEffect(() => {
    const el = path.current;
    if (!el) return;
    const spring = motionSchemes.expressive.fastSpatial;
    const start = performance.now();
    const still = reduced();
    let raf = 0;
    const frame = (now: number) => {
      const elapsed = now - start;
      const step = Math.floor(elapsed / STEP_MS);
      const t = (elapsed % STEP_MS) / 1000;
      const progress = Math.min(1, Math.max(0, springAt(spring, t).value));
      const morph = morphs[step % morphs.length];
      const spin = still ? 0 : (step + progress) * SPIN_DEG_PER_STEP + elapsed * 0.05;
      el.setAttribute('d', morphToSvgPath(morph, progress, 100));
      el.style.rotate = `${spin}deg`;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [morphs]);

  return (
    <div role="progressbar" aria-label={rest['aria-label']} className={cx('ydw-loading', contained && 'ydw-loading-contained', className)}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path ref={path} d={morphToSvgPath(morphs[0], 0, 100)} />
      </svg>
    </div>
  );
}
