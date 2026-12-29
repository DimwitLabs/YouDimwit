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
  /** Sits the shape on a primary-container circle, for use over content and in pull-to-refresh. */
  contained?: boolean;
  /** Diameter in px: 48 by default, 24 to 240 in M3; 16 to 20 also reads, for inside a row or a field. The shape keeps its 38/48 ratio. */
  size?: number;
  'aria-label': string;
  className?: string;
}

/**
 * The Expressive loading indicator: for indeterminate waits of about 200ms to 5s, in place of an
 * indeterminate circular progress indicator. Never turn it into a determinate indicator.
 */
export function LoadingIndicator({ contained, size = 48, className, ...rest }: LoadingIndicatorProps) {
  const path = useRef<SVGPathElement>(null);
  const morphs = useMemo(
    () => SEQUENCE.map((name, i) => new Morph(materialShapes[name], materialShapes[SEQUENCE[(i + 1) % SEQUENCE.length]])),
    [],
  );
  // Scales every shape so it stays inside the indicator's circle at any rotation.
  const fit = useMemo(
    () =>
      SEQUENCE.map((name) => {
        const [left, , right] = materialShapes[name].calculateMaxBounds();
        return 1 / (right - left);
      }),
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
      const elapsed = Math.max(0, now - start);
      const step = Math.floor(elapsed / STEP_MS);
      const t = (elapsed % STEP_MS) / 1000;
      const progress = Math.min(1, Math.max(0, springAt(spring, t).value));
      const i = step % morphs.length;
      const spin = still ? 0 : (step + progress) * SPIN_DEG_PER_STEP + elapsed * 0.05;
      el.setAttribute('d', morphToSvgPath(morphs[i], progress, 100));
      el.style.rotate = `${spin}deg`;
      el.style.scale = String(fit[i] + (fit[(i + 1) % fit.length] - fit[i]) * progress);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [morphs, fit]);

  return (
    <span role="progressbar" aria-label={rest['aria-label']} className={cx('ydw-loading', contained && 'ydw-loading-contained', className)} style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path ref={path} d={morphToSvgPath(morphs[0], 0, 100)} style={{ scale: String(fit[0]) }} />
      </svg>
    </span>
  );
}
