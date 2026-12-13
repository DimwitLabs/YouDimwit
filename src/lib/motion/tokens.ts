import { springToCss, type SpringSpec } from './spring';

/**
 * M3 motion schemes. Spatial springs move things (position, size, shape) and
 * may overshoot; effects springs change colour and opacity and never do.
 * Values follow the Compose Material 3 motion tokens.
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

/**
 * CSS declarations for one motion scheme: an easing and a duration per spring.
 * Use them together: `transition: transform var(--…-duration) var(--…)`.
 */
export function motionSchemeToCss(name: MotionSchemeName): string {
  return springTokens
    .map((token) => {
      const { easing, duration } = springToCss(motionSchemes[name][token]);
      const base = springVarBase(token);
      return `${base}: ${easing};\n${base}-duration: ${duration}ms;`;
    })
    .join('\n');
}

/** Legacy M3 easing and duration tokens, still used for simple fades. */
export const easingTokens = {
  standard: 'cubic-bezier(0.2, 0, 0, 1)',
  standardAccelerate: 'cubic-bezier(0.3, 0, 1, 1)',
  standardDecelerate: 'cubic-bezier(0, 0, 0, 1)',
  emphasized: 'cubic-bezier(0.2, 0, 0, 1)',
  emphasizedAccelerate: 'cubic-bezier(0.3, 0, 0.8, 0.15)',
  emphasizedDecelerate: 'cubic-bezier(0.05, 0.7, 0.1, 1)',
  linear: 'cubic-bezier(0, 0, 1, 1)',
} as const;
