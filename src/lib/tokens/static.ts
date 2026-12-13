/** size, line and tracking in px; converted to rem in tokens.css. */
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

/** M3 emphasized styles: 500 becomes 700, everything else becomes 500. */
export const emphasizedWeight: Record<TypeRole, number> = Object.fromEntries(
  Object.entries(typeScale).map(([k, v]) => [k, v.weight === 500 ? 700 : 500]),
) as Record<TypeRole, number>;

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

/** In dp, indexed by level 0 to 5. */
export const elevationLevels = [0, 1, 3, 6, 8, 12] as const;

export const stateLayer = { hover: 0.08, focus: 0.1, pressed: 0.1, dragged: 0.16 } as const;

/** md.sys.measurement.space* in px; space100 is the 8dp base. Matches Compose MeasurementTokens. */
export const spacingScale = {
  space0: 0,
  space25: 2,
  space50: 4,
  space75: 6,
  space100: 8,
  space125: 10,
  space150: 12,
  space175: 14,
  space200: 16,
  space250: 20,
  space300: 24,
  space400: 32,
  space450: 36,
  space500: 40,
  space600: 48,
  space700: 56,
  space800: 64,
  space900: 72,
} as const;

/** Minimum window widths in px for M3's five breakpoints. CSS variables cannot drive media queries, so these stay in JS. */
export const breakpoints = { compact: 0, medium: 600, expanded: 840, large: 1200, extraLarge: 1600 } as const;
export type Breakpoint = keyof typeof breakpoints;

export function breakpointFor(width: number): Breakpoint {
  const names = Object.keys(breakpoints) as Breakpoint[];
  return names.filter((n) => width >= breakpoints[n]).pop()!;
}
