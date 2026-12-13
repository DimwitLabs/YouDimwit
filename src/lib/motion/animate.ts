import { springAt, type SpringSpec } from './spring';

export interface SpringAnimation {
  /** Retargets the running spring, keeping its current velocity. */
  retarget(to: number): void;
  stop(): void;
  readonly value: number;
  readonly velocity: number;
}

const reducedMotion = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Drives a value with a spring on animation frames, for gestures: a drag hands
 * its release velocity to the spring, and a new target keeps the momentum.
 */
export function animateSpring(
  spec: SpringSpec,
  opts: { from: number; to: number; velocity?: number; onUpdate(v: number): void; onDone?(): void },
): SpringAnimation {
  let from = opts.from;
  let to = opts.to;
  let v0 = opts.velocity ?? 0;
  let start = performance.now();
  let value = from;
  let velocity = v0;
  let raf = 0;

  if (reducedMotion()) {
    opts.onUpdate(to);
    opts.onDone?.();
    return { retarget: (t) => opts.onUpdate(t), stop() {}, value: to, velocity: 0 };
  }

  const tick = (now: number) => {
    const t = (now - start) / 1000;
    const s = springAt(spec, t, from, to, v0);
    value = s.value;
    velocity = s.velocity;
    const span = Math.max(Math.abs(to - from), 1e-3);
    if (Math.abs(value - to) / span < 0.001 && Math.abs(velocity) / span < 0.01 && t > 0.05) {
      value = to;
      opts.onUpdate(to);
      raf = 0;
      opts.onDone?.();
      return;
    }
    opts.onUpdate(value);
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);

  return {
    retarget(next) {
      from = value;
      v0 = velocity;
      to = next;
      start = performance.now();
      if (!raf) raf = requestAnimationFrame(tick);
    },
    stop() {
      cancelAnimationFrame(raf);
      raf = 0;
    },
    get value() {
      return value;
    },
    get velocity() {
      return velocity;
    },
  };
}
