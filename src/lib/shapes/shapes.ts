/**
 * Approximations of the M3 Expressive shape library as radius-per-angle
 * functions. Every shape samples at the same angles, so a morph is a blend of
 * radii and the outline stays smooth throughout. Only star-shaped outlines fit.
 */
export type RadialFn = (theta: number) => number;

const TAU = Math.PI * 2;

function roundedPolygon(sides: number, rounding: number, rotate = 0): RadialFn {
  return (t) => {
    const seg = TAU / sides;
    const local = ((((t - rotate) % seg) + seg) % seg) - seg / 2;
    const poly = Math.cos(Math.PI / sides) / Math.cos(local);
    const circle = Math.cos(Math.PI / sides) + (1 - Math.cos(Math.PI / sides)) * 0.55;
    return (1 - rounding) * poly + rounding * circle;
  };
}

function wavy(n: number, a: number, sharp = 1, rotate = 0): RadialFn {
  return (t) => {
    const c = Math.cos(n * (t - rotate));
    const s = Math.sign(c) * Math.abs(c) ** sharp;
    return 1 - a + a * s;
  };
}

function superellipse(w: number, h: number, p: number): RadialFn {
  return (t) => {
    const c = Math.abs(Math.cos(t)) / w;
    const s = Math.abs(Math.sin(t)) / h;
    return (c ** p + s ** p) ** (-1 / p);
  };
}

export const shapeLibrary = {
  circle: (() => 1) as RadialFn,
  square: superellipse(0.86, 0.86, 6),
  slanted: (t: number) => superellipse(0.86, 0.86, 5)(t) * (1 + 0.08 * Math.sin(2 * t + 0.6)),
  arch: (t: number) => (Math.sin(t) > 0 ? superellipse(0.9, 0.9, 6)(t) : 0.92),
  semicircle: (t: number) => (Math.sin(t) > 0 ? Math.min(1, 0.55 / Math.abs(Math.sin(t))) * 0.95 : 0.95),
  oval: superellipse(1, 0.68, 2),
  pill: superellipse(1, 0.55, 3.2),
  triangle: roundedPolygon(3, 0.35, -Math.PI / 2),
  diamond: (t: number) => superellipse(0.78, 1, 1.25)(t),
  clamshell: roundedPolygon(6, 0.45, Math.PI / 6),
  pentagon: roundedPolygon(5, 0.35, -Math.PI / 2),
  gem: roundedPolygon(6, 0.4, 0),
  sunny: wavy(8, 0.07),
  verySunny: wavy(8, 0.16, 0.6),
  cookie4: wavy(4, 0.1),
  cookie6: wavy(6, 0.08),
  cookie7: wavy(7, 0.08, 1, -Math.PI / 2),
  cookie9: wavy(9, 0.07),
  cookie12: wavy(12, 0.05),
  clover4: wavy(4, 0.22, 0.5, Math.PI / 4),
  clover8: wavy(8, 0.14, 0.5),
  burst: wavy(12, 0.16, 0.35),
  softBurst: wavy(10, 0.12, 0.8),
  boom: wavy(15, 0.2, 0.3),
  softBoom: wavy(16, 0.1, 0.9),
  flower: wavy(8, 0.18, 0.75),
  puffy: wavy(6, 0.1, 0.4),
  puffyDiamond: (t: number) => superellipse(0.86, 0.86, 1.4)(t) * (1 + 0.05 * Math.abs(Math.cos(4 * t))),
  ghostish: (t: number) => (Math.sin(t) > 0 ? 0.95 + 0.05 * Math.cos(6 * t) : superellipse(0.9, 0.9, 2.4)(t)),
  pixelCircle: (t: number) => Math.round(superellipse(1, 1, 2.6)(t) * 7) / 7,
  bun: (t: number) => superellipse(0.96, 0.82, 2.2)(t) * (1 - 0.08 * Math.max(0, Math.cos(2 * t))),
  heart: (t: number) => {
    const a = t + Math.PI / 2;
    return 0.62 + 0.38 * (1 - Math.abs(Math.sin(a / 2))) ** 0.8 + 0.1 * Math.cos(a);
  },
} satisfies Record<string, RadialFn>;

export type ShapeName = keyof typeof shapeLibrary;
export const shapeNames = Object.keys(shapeLibrary) as ShapeName[];

const SAMPLES = 180;

export function sampleShape(shape: ShapeName | RadialFn, samples = SAMPLES): number[] {
  const f = typeof shape === 'function' ? shape : shapeLibrary[shape];
  const r = Array.from({ length: samples }, (_, i) => f((i / samples) * TAU));
  const max = Math.max(...r);
  return r.map((v) => v / max);
}

export function morph(a: number[], b: number[], progress: number): number[] {
  return a.map((v, i) => v + (b[i] - v) * progress);
}

export function radiiToPath(radii: number[], size = 100, rotation = 0): string {
  const c = size / 2;
  const n = radii.length;
  const pts = radii.map((r, i) => {
    const t = (i / n) * TAU + rotation;
    return [c + r * c * Math.cos(t), c + r * c * Math.sin(t)];
  });
  // Catmull-Rom through the samples, emitted as cubic Béziers.
  let d = `M${pts[0][0].toFixed(2)} ${pts[0][1].toFixed(2)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(2)} ${c1[1].toFixed(2)} ${c2[0].toFixed(2)} ${c2[1].toFixed(2)} ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`;
  }
  return d + 'Z';
}

export function shapePath(shape: ShapeName, size = 100): string {
  return radiiToPath(sampleShape(shape, 96), size);
}
