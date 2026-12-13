import { describe, expect, it } from 'vitest';
import { evalLinear, settleTime, springAt, springToCss } from './spring';
import { motionSchemes, motionSchemeToCss } from './tokens';

describe('spring solver', () => {
  it('starts at the origin and ends at the target', () => {
    for (const z of [0.5, 1, 1.4]) {
      const spec = { dampingRatio: z, stiffness: 500 };
      expect(springAt(spec, 0).value).toBeCloseTo(0, 10);
      expect(springAt(spec, 5).value).toBeCloseTo(1, 4);
    }
  });

  it('matches a numerical integration', () => {
    const spec = { dampingRatio: 0.6, stiffness: 800 };
    let x = 0, v = 3;
    const dt = 1e-5;
    for (let t = 0; t < 0.2; t += dt) {
      const a = -spec.stiffness * (x - 1) - 2 * spec.dampingRatio * Math.sqrt(spec.stiffness) * v;
      v += a * dt;
      x += v * dt;
    }
    const s = springAt(spec, 0.2, 0, 1, 3);
    expect(s.value).toBeCloseTo(x, 3);
    expect(s.velocity).toBeCloseTo(v, 1);
  });

  it('overshoots only when underdamped', () => {
    const max = (z: number) => {
      let m = 0;
      for (let t = 0; t < 1; t += 0.001) m = Math.max(m, springAt({ dampingRatio: z, stiffness: 800 }, t).value);
      return m;
    };
    expect(max(0.6)).toBeGreaterThan(1.05);
    expect(max(1)).toBeLessThanOrEqual(1);
  });

  it('settles faster when stiffer', () => {
    expect(settleTime({ dampingRatio: 0.9, stiffness: 1400 })).toBeLessThan(settleTime({ dampingRatio: 0.9, stiffness: 300 }));
  });
});

describe('CSS linear() easing', () => {
  it('follows the spring within 1% across its duration', () => {
    for (const scheme of Object.values(motionSchemes))
      for (const spec of Object.values(scheme)) {
        const { easing, duration } = springToCss(spec);
        expect(easing.startsWith('linear(0, ')).toBe(true);
        expect(easing.endsWith(', 1)')).toBe(true);
        for (let p = 0; p <= 1; p += 0.01) {
          expect(Math.abs(evalLinear(easing, p) - springAt(spec, (p * duration) / 1000).value)).toBeLessThan(0.01);
        }
      }
  });

  it('gives every token an easing and a duration', () => {
    const css = motionSchemeToCss('expressive');
    expect(css).toContain('--md-sys-motion-spring-fast-spatial: linear(');
    expect(css).toMatch(/--md-sys-motion-spring-slow-effects-duration: \d+ms;/);
  });
});
