import { springToCss, type SpringSpec } from './spring';

/**
 * Spatial springs (position, size, shape) may overshoot; effects springs
 * (colour, opacity) never do. Values from Compose Material 3's MotionTokens.
 */
export const motionSchemes = {
  standard: {
    fastSpatial: { dampingRatio: 0.9, stiffness: 1400 },
    defaultSpatial: { dampingRatio: 0.9, stiffness: 700 },
    slowSpatial: { dampingRatio: 0.9, stiffness: 300 },
    fastEffects: { dampingRatio: 1, stiffness: 3800 },
    defaultEffects: { dampingRatio: 1, stiffness: 1600 },
    slowEffects: { dampingRatio: 1, stiffness: 800 },
  },
  expressive: {
    fastSpatial: { dampingRatio: 0.6, stiffness: 800 },
    defaultSpatial: { dampingRatio: 0.8, stiffness: 380 },
    slowSpatial: { dampingRatio: 0.8, stiffness: 200 },
    fastEffects: { dampingRatio: 1, stiffness: 3800 },
    defaultEffects: { dampingRatio: 1, stiffness: 1600 },
    slowEffects: { dampingRatio: 1, stiffness: 800 },
  },
} as const satisfies Record<string, Record<string, SpringSpec>>;

export type MotionSchemeName = keyof typeof motionSchemes;
export type SpringToken = keyof (typeof motionSchemes)['standard'];
export const springTokens = Object.keys(motionSchemes.standard) as SpringToken[];

export function springVarBase(token: SpringToken): string {
  return '--md-sys-motion-spring-' + token.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());
}

/** Pair each easing with its duration: `transition: scale var(--x-duration) var(--x)`. */
export function motionSchemeToCss(name: MotionSchemeName): string {
  return springTokens
    .map((token) => {
      const { easing, duration } = springToCss(motionSchemes[name][token]);
      const base = springVarBase(token);
      return `${base}: ${easing};\n${base}-duration: ${duration}ms;`;
    })
    .join('\n');
}

/** Pre-Expressive M3 easings, still right for fades that should not spring. */
export const easingTokens = {
  standard: 'cubic-bezier(0.2, 0, 0, 1)',
  standardAccelerate: 'cubic-bezier(0.3, 0, 1, 1)',
  standardDecelerate: 'cubic-bezier(0, 0, 0, 1)',
  emphasized: 'cubic-bezier(0.2, 0, 0, 1)',
  emphasizedAccelerate: 'cubic-bezier(0.3, 0, 0.8, 0.15)',
  emphasizedDecelerate: 'cubic-bezier(0.05, 0.7, 0.1, 1)',
  linear: 'cubic-bezier(0, 0, 1, 1)',
} as const;
