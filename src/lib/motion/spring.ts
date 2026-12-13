/**
 * A damped spring, as M3 specifies motion: a damping ratio and a stiffness,
 * with unit mass. Solved in closed form, so it can be sampled at any time and
 * started with any velocity (for gestures that hand off a flick).
 */
export interface SpringSpec {
  dampingRatio: number;
  stiffness: number;
}

export interface SpringState {
  /** Position at time t, where 0 is the start and 1 the target. */
  value: number;
  velocity: number;
}

/**
 * Returns position and velocity at time t (seconds) for a spring released at
 * `from` with `velocity`, settling at `to`.
 */
export function springAt(
  spec: SpringSpec,
  t: number,
  from = 0,
  to = 1,
  velocity = 0,
): SpringState {
  const { dampingRatio: z, stiffness: k } = spec;
  const w0 = Math.sqrt(k);
  const x0 = from - to; // displacement from rest
  const v0 = velocity;
  let x: number;
  let v: number;
  if (z < 1) {
    const wd = w0 * Math.sqrt(1 - z * z);
    const a = x0;
    const b = (v0 + z * w0 * x0) / wd;
    const e = Math.exp(-z * w0 * t);
    const cos = Math.cos(wd * t);
    const sin = Math.sin(wd * t);
    x = e * (a * cos + b * sin);
    v = e * ((b * wd - z * w0 * a) * cos - (a * wd + z * w0 * b) * sin);
  } else if (z === 1) {
    const a = x0;
    const b = v0 + w0 * x0;
    const e = Math.exp(-w0 * t);
    x = e * (a + b * t);
    v = e * (b - w0 * (a + b * t));
  } else {
    const s = w0 * Math.sqrt(z * z - 1);
    const r1 = -z * w0 + s;
    const r2 = -z * w0 - s;
    const c2 = (v0 - r1 * x0) / (r2 - r1);
    const c1 = x0 - c2;
    x = c1 * Math.exp(r1 * t) + c2 * Math.exp(r2 * t);
    v = c1 * r1 * Math.exp(r1 * t) + c2 * r2 * Math.exp(r2 * t);
  }
  return { value: to + x, velocity: v };
}

/**
 * Time in seconds until the spring stays within `threshold` of the target
 * (relative to the travel) and is nearly still.
 */
export function settleTime(spec: SpringSpec, threshold = 0.001, from = 0, to = 1, velocity = 0): number {
  const span = Math.abs(to - from) || 1;
  const dt = 1 / 600;
  let lastOutside = 0;
  for (let t = 0; t < 10; t += dt) {
    const s = springAt(spec, t, from, to, velocity);
    if (Math.abs(s.value - to) / span > threshold || Math.abs(s.velocity) / span > threshold * 10) {
      lastOutside = t;
    } else if (t - lastOutside > 0.1) {
      break;
    }
  }
  return lastOutside + dt;
}

/**
 * A CSS `linear()` easing that follows the spring, and the duration it needs.
 * Points are placed densely where the curve bends and sparsely where it is
 * nearly straight, so overshoot survives the sampling.
 */
export function springToCss(spec: SpringSpec, maxPoints = 48): { easing: string; duration: number } {
  const T = settleTime(spec);
  const n = 400;
  const raw: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const p = i / n;
    raw.push([p, springAt(spec, p * T).value]);
  }
  raw[n][1] = 1;
  // Ramer–Douglas–Peucker simplification down to roughly maxPoints.
  let eps = 0.0005;
  let pts = rdp(raw, eps);
  while (pts.length > maxPoints) {
    eps *= 1.5;
    pts = rdp(raw, eps);
  }
  const body = pts
    .map(([p, v], i) => {
      const val = round(v, 4);
      return i === 0 || i === pts.length - 1 ? `${val}` : `${val} ${round(p * 100, 2)}%`;
    })
    .join(', ');
  return { easing: `linear(${body})`, duration: Math.round(T * 1000) };
}

function round(n: number, d: number): number {
  const f = 10 ** d;
  const r = Math.round(n * f) / f;
  return Object.is(r, -0) ? 0 : r;
}

function rdp(points: [number, number][], eps: number): [number, number][] {
  if (points.length < 3) return points;
  const [x1, y1] = points[0];
  const [x2, y2] = points[points.length - 1];
  let max = 0;
  let idx = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const [x, y] = points[i];
    const d = Math.abs((y2 - y1) * x - (x2 - x1) * y + x2 * y1 - y2 * x1) / Math.hypot(y2 - y1, x2 - x1);
    if (d > max) {
      max = d;
      idx = i;
    }
  }
  if (max <= eps) return [points[0], points[points.length - 1]];
  const left = rdp(points.slice(0, idx + 1), eps);
  const right = rdp(points.slice(idx), eps);
  return [...left.slice(0, -1), ...right];
}

/** Evaluates a CSS linear() easing produced by springToCss, for tests. */
export function evalLinear(easing: string, p: number): number {
  const stops = easing
    .replace(/^linear\(|\)$/g, '')
    .split(',')
    .map((s) => s.trim().split(/\s+/));
  const pts: [number, number][] = stops.map(([v, pos], i) => [
    pos ? parseFloat(pos) / 100 : i === 0 ? 0 : 1,
    parseFloat(v),
  ]);
  for (let i = 1; i < pts.length; i++) {
    if (p <= pts[i][0]) {
      const [x0, y0] = pts[i - 1];
      const [x1, y1] = pts[i];
      return y0 + ((p - x0) / (x1 - x0 || 1)) * (y1 - y0);
    }
  }
  return 1;
}
