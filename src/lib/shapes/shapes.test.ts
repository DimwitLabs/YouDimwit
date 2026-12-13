import { describe, expect, it } from 'vitest';
import { Cubic } from './graphics/cubic';
import { DoubleMapper } from './graphics/floatMapping';
import { circle, rectangle, star } from './graphics/shapes';
import { CornerRounding, materialShapeNames, materialShapes, Morph, morphToSvgPath, polygonToSvgPath, RoundedPolygon } from '.';

const anchors = (cubics: Cubic[]) => cubics.map((c) => [c.anchor0X, c.anchor0Y] as const);

function nearestDistance(p: readonly [number, number], points: (readonly [number, number])[]): number {
  return Math.min(...points.map((q) => Math.hypot(p[0] - q[0], p[1] - q[1])));
}

describe('material shapes', () => {
  it('defines the 35 shapes from MaterialShapes.kt', () => {
    expect(materialShapeNames).toHaveLength(35);
  });

  it.each(materialShapeNames)('%s builds inside the unit square', (name) => {
    const polygon = materialShapes[name];
    expect(polygon.cubics.length).toBeGreaterThan(2);
    const [left, top, right, bottom] = polygon.calculateBounds([0, 0, 0, 0], false);
    const eps = 1e-6;
    expect(left).toBeGreaterThanOrEqual(-eps);
    expect(top).toBeGreaterThanOrEqual(-eps);
    expect(right).toBeLessThanOrEqual(1 + eps);
    expect(bottom).toBeLessThanOrEqual(1 + eps);
    // normalized() fills the unit square along the longer side of the approximate bounds.
    const [al, at, ar, ab] = polygon.calculateBounds();
    expect(Math.max(ar - al, ab - at)).toBeCloseTo(1, 6);
    expect(polygonToSvgPath(polygon, 100)).toMatch(/^M[-\d. ]+(C[-\d. ]+)+Z$/);
  });

  it('circle is round', () => {
    const polygon = materialShapes.circle;
    // As upstream: normalized() uses control-point bounds, and arc controls stick out past the
    // circle on every side but the first (split) corner, so the circle is a hair under 0.5 and
    // about 0.004 right of the box centre.
    const radii = polygon.cubics.flatMap((c) =>
      [0, 0.25, 0.5, 0.75].map((t) => {
        const p = c.pointOnCurve(t);
        return Math.hypot(p.x - polygon.centerX, p.y - polygon.centerY);
      }),
    );
    for (const radius of radii) expect(Math.abs(radius - 0.5)).toBeLessThan(0.005);
    expect(Math.max(...radii) - Math.min(...radii)).toBeLessThan(1e-4);
    expect(Math.hypot(polygon.centerX - 0.5, polygon.centerY - 0.5)).toBeLessThan(0.005);
  });
});

describe('graphics port, checked by hand', () => {
  it('circularArc of a quarter circle uses the 4/3·(√2 − 1) handle', () => {
    const arc = Cubic.circularArc(0, 0, 1, 0, 0, 1);
    const k = (4 / 3) * (Math.SQRT2 - 1);
    expect(arc.points.map((v) => +v.toFixed(6))).toEqual([1, 0, 1, +k.toFixed(6), +k.toFixed(6), 1, 0, 1]);
  });

  it('straightLine puts the controls at thirds', () => {
    expect(Cubic.straightLine(0, 0, 3, 6).points).toEqual([0, 0, 1, 2, 2, 4, 3, 6]);
  });

  it('split meets at pointOnCurve', () => {
    const c = Cubic.of(0, 0, 1, 2, 3, 2, 4, 0);
    const [a, b] = c.split(0.3);
    const p = c.pointOnCurve(0.3);
    expect([a.anchor1X, a.anchor1Y]).toEqual([p.x, p.y]);
    expect([b.anchor0X, b.anchor0Y]).toEqual([p.x, p.y]);
  });

  it('square rounds 0.3 into each side of a 1×1 square', () => {
    // expectedRoundCut = r·(cos 90° + 1) / sin 90° = 0.3, so each side keeps 1 − 2·0.3 straight.
    const polygon = materialShapes.square;
    const points = anchors(polygon.cubics);
    expect(nearestDistance([1, 0.7], points)).toBeLessThan(1e-6);
    expect(nearestDistance([0.7, 1], points)).toBeLessThan(1e-6);
    expect(nearestDistance([0.3, 0], points)).toBeLessThan(1e-6);
  });

  it('an unrounded rectangle is four corners and four edges', () => {
    const polygon = rectangle({ width: 4, height: 2 });
    expect(polygon.features).toHaveLength(8);
    expect(polygon.calculateBounds()).toEqual([-2, -1, 2, 1]);
    expect(polygon.cubics).toHaveLength(4);
  });

  it('star alternates outer and inner vertices', () => {
    const polygon = star(4, { radius: 2, innerRadius: 1 });
    const points = anchors(polygon.cubics);
    expect(nearestDistance([2, 0], points)).toBeLessThan(1e-9);
    expect(nearestDistance([Math.SQRT1_2, Math.SQRT1_2], points)).toBeLessThan(1e-9);
  });

  it('a corner whose rounding does not fit shrinks to the side', () => {
    // Two 1.0 cuts on a side of length 1: each corner gets half.
    const polygon = rectangle({ width: 1, height: 1, rounding: new CornerRounding(1) });
    const [l, t, r, b] = polygon.calculateBounds([0, 0, 0, 0], false);
    expect([l, t, r, b].map((v) => +v.toFixed(6))).toEqual([-0.5, -0.5, 0.5, 0.5]);
    expect(nearestDistance([0.5, 0], anchors(polygon.cubics))).toBeLessThan(1e-6);
  });

  it('DoubleMapper interpolates and wraps', () => {
    const mapper = new DoubleMapper([0, 0], [0.5, 0.25]);
    expect(mapper.map(0.25)).toBeCloseTo(0.125, 6);
    expect(mapper.map(0.75)).toBeCloseTo(0.625, 6);
    expect(mapper.mapBack(0.625)).toBeCloseTo(0.75, 6);
  });

  it('circle(8) with the default radius touches the unit circle', () => {
    const [l, t, r, b] = circle().calculateBounds([0, 0, 0, 0], false);
    expect([l, t, r, b].map((v) => +v.toFixed(3))).toEqual([-1, -1, 1, 1]);
  });
});

describe('Morph', () => {
  const pairs: [string, RoundedPolygon, RoundedPolygon][] = [];
  for (const a of materialShapeNames) {
    for (const b of materialShapeNames) pairs.push([`${a} -> ${b}`, materialShapes[a], materialShapes[b]]);
  }

  it('builds between every pair of shapes', () => {
    for (const [, a, b] of pairs) expect(() => new Morph(a, b)).not.toThrow();
  });

  it.each([
    ['cookie9Sided', 'pill'],
    ['circle', 'square'],
    ['heart', 'pixelTriangle'],
    ['softBoom', 'triangle'],
    ['clover4Leaf', 'burst'],
  ] as const)('%s -> %s matches its ends at progress 0 and 1', (from, to) => {
    const start = materialShapes[from];
    const end = materialShapes[to];
    const morph = new Morph(start, end);
    // Morph works on the feature cubics (RoundedPolygon.cubics also splits the first corner).
    const featureCubics = (p: RoundedPolygon) => p.features.flatMap((f) => f.cubics).filter((c) => !c.zeroLength());
    const at0 = anchors(morph.asCubics(0));
    const at1 = anchors(morph.asCubics(1));
    for (const p of anchors(featureCubics(start))) expect(nearestDistance(p, at0)).toBeLessThan(1e-4);
    for (const p of anchors(featureCubics(end))) expect(nearestDistance(p, at1)).toBeLessThan(1e-4);
    // Cutting a cubic keeps it on the outline, so every morphed midpoint lies on the original.
    const outline = (cubics: Cubic[]) =>
      cubics.flatMap((c) => Array.from({ length: 200 }, (_, i) => c.pointOnCurve(i / 200))).map((p) => [p.x, p.y] as const);
    for (const [cubics, original] of [
      [morph.asCubics(0), outline(start.cubics)],
      [morph.asCubics(1), outline(end.cubics)],
    ] as const) {
      for (const c of cubics) {
        const m = c.pointOnCurve(0.5);
        expect(nearestDistance([m.x, m.y], original)).toBeLessThan(2e-3);
      }
    }
    expect(morphToSvgPath(morph, 0.5, 100)).toMatch(/^M.*Z$/);
  });

  it('asCubics closes the outline', () => {
    const cubics = new Morph(materialShapes.sunny, materialShapes.heart).asCubics(0.37);
    for (let i = 0; i < cubics.length; i++) {
      const next = cubics[(i + 1) % cubics.length];
      expect(Math.hypot(cubics[i].anchor1X - next.anchor0X, cubics[i].anchor1Y - next.anchor0Y)).toBeLessThan(1e-4);
    }
  });
});
