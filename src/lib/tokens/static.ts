/** M3 type scale (baseline). Size and line height in px, tracking in px. */
export const typeScale = {
  displayLarge: { size: 57, line: 64, weight: 400, tracking: -0.25 },
  displayMedium: { size: 45, line: 52, weight: 400, tracking: 0 },
  displaySmall: { size: 36, line: 44, weight: 400, tracking: 0 },
  headlineLarge: { size: 32, line: 40, weight: 400, tracking: 0 },
  headlineMedium: { size: 28, line: 36, weight: 400, tracking: 0 },
  headlineSmall: { size: 24, line: 32, weight: 400, tracking: 0 },
  titleLarge: { size: 22, line: 28, weight: 400, tracking: 0 },
  titleMedium: { size: 16, line: 24, weight: 500, tracking: 0.15 },
  titleSmall: { size: 14, line: 20, weight: 500, tracking: 0.1 },
  bodyLarge: { size: 16, line: 24, weight: 400, tracking: 0.5 },
  bodyMedium: { size: 14, line: 20, weight: 400, tracking: 0.25 },
  bodySmall: { size: 12, line: 16, weight: 400, tracking: 0.4 },
  labelLarge: { size: 14, line: 20, weight: 500, tracking: 0.1 },
  labelMedium: { size: 12, line: 16, weight: 500, tracking: 0.5 },
  labelSmall: { size: 11, line: 16, weight: 500, tracking: 0.5 },
} as const;
export type TypeRole = keyof typeof typeScale;

/** Emphasized styles take a heavier weight. */
export const emphasizedWeight: Record<TypeRole, number> = Object.fromEntries(
  Object.entries(typeScale).map(([k, v]) => [k, v.weight === 500 ? 700 : 500]),
) as Record<TypeRole, number>;

/** M3 Expressive corner scale, in px. */
export const shapeScale = {
  none: 0,
  extraSmall: 4,
  small: 8,
  medium: 12,
  large: 16,
  largeIncreased: 20,
  extraLarge: 28,
  extraLargeIncreased: 32,
  extraExtraLarge: 48,
  full: 9999,
} as const;
export type ShapeToken = keyof typeof shapeScale;

/** Elevation levels in dp. */
export const elevationLevels = [0, 1, 3, 6, 8, 12] as const;

/** State-layer opacities. */
export const stateLayer = { hover: 0.08, focus: 0.1, pressed: 0.1, dragged: 0.16 } as const;
