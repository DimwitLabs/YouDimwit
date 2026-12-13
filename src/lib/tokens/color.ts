import {
  DynamicScheme,
  Hct,
  MaterialDynamicColors,
  Variant,
  argbFromHex,
  hexFromArgb,
} from '@material/material-color-utilities';

/** Scheme variants, named as M3 names them. */
export const schemeVariants = [
  'tonal-spot',
  'neutral',
  'vibrant',
  'expressive',
  'fidelity',
  'content',
  'rainbow',
  'fruit-salad',
  'monochrome',
] as const;
export type SchemeVariant = (typeof schemeVariants)[number];

const variantEnum: Record<SchemeVariant, Variant> = {
  'tonal-spot': Variant.TONAL_SPOT,
  neutral: Variant.NEUTRAL,
  vibrant: Variant.VIBRANT,
  expressive: Variant.EXPRESSIVE,
  fidelity: Variant.FIDELITY,
  content: Variant.CONTENT,
  rainbow: Variant.RAINBOW,
  'fruit-salad': Variant.FRUIT_SALAD,
  monochrome: Variant.MONOCHROME,
};

/** The contrast levels M3 offers: standard, medium and high. -1 is reduced. */
export const contrastLevels = { reduced: -1, standard: 0, medium: 0.5, high: 1 } as const;
export type ContrastLevel = keyof typeof contrastLevels;

/** Every colour role, as M3 names it in camelCase. */
export const colorRoles = [
  'primary', 'onPrimary', 'primaryContainer', 'onPrimaryContainer',
  'primaryFixed', 'primaryFixedDim', 'onPrimaryFixed', 'onPrimaryFixedVariant', 'inversePrimary',
  'secondary', 'onSecondary', 'secondaryContainer', 'onSecondaryContainer',
  'secondaryFixed', 'secondaryFixedDim', 'onSecondaryFixed', 'onSecondaryFixedVariant',
  'tertiary', 'onTertiary', 'tertiaryContainer', 'onTertiaryContainer',
  'tertiaryFixed', 'tertiaryFixedDim', 'onTertiaryFixed', 'onTertiaryFixedVariant',
  'error', 'onError', 'errorContainer', 'onErrorContainer',
  'background', 'onBackground',
  'surface', 'onSurface', 'surfaceVariant', 'onSurfaceVariant',
  'surfaceDim', 'surfaceBright',
  'surfaceContainerLowest', 'surfaceContainerLow', 'surfaceContainer',
  'surfaceContainerHigh', 'surfaceContainerHighest',
  'inverseSurface', 'inverseOnSurface',
  'outline', 'outlineVariant', 'shadow', 'scrim', 'surfaceTint',
] as const;
export type ColorRole = (typeof colorRoles)[number];
export type ColorScheme = Record<ColorRole, string>;

export interface SchemeOptions {
  /** Seed colour as #rrggbb. */
  seed: string;
  dark?: boolean;
  variant?: SchemeVariant;
  contrast?: ContrastLevel | number;
  /** M3 colour spec. 2025 is the Expressive spec; 2021 is the original. */
  spec?: '2021' | '2025';
}

export const defaultSeed = '#6750a4';

export function dynamicScheme({
  seed,
  dark = false,
  variant = 'tonal-spot',
  contrast = 'standard',
  spec = '2025',
}: SchemeOptions): DynamicScheme {
  return new DynamicScheme({
    sourceColorHct: Hct.fromInt(argbFromHex(seed)),
    variant: variantEnum[variant],
    contrastLevel: typeof contrast === 'number' ? contrast : contrastLevels[contrast],
    isDark: dark,
    specVersion: spec,
  });
}

/** Resolves every colour role for one seed, mode, variant and contrast. */
export function colorScheme(options: SchemeOptions): ColorScheme {
  const scheme = dynamicScheme(options);
  const out = {} as ColorScheme;
  for (const role of colorRoles) {
    const dc = (MaterialDynamicColors as unknown as Record<string, { getArgb(s: DynamicScheme): number }>)[role];
    out[role] = hexFromArgb(dc.getArgb(scheme));
  }
  return out;
}

/** onPrimaryContainer -> on-primary-container */
export function kebab(role: string): string {
  return role.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());
}

export function cssVarName(role: ColorRole): string {
  return `--md-sys-color-${kebab(role)}`;
}

/** The scheme as CSS custom-property declarations. */
export function schemeToCss(scheme: ColorScheme): string {
  return colorRoles.map((r) => `${cssVarName(r)}: ${scheme[r]};`).join('\n');
}

/** WCAG relative-luminance contrast ratio between two hex colours. */
export function contrastRatio(a: string, b: string): number {
  const lum = (hex: string) => {
    const n = parseInt(hex.slice(1), 16);
    const ch = [16, 8, 0].map((s) => {
      const c = ((n >> s) & 255) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Pairs of roles that must meet text contrast against each other. */
export const contrastPairs: [ColorRole, ColorRole][] = [
  ['onPrimary', 'primary'],
  ['onPrimaryContainer', 'primaryContainer'],
  ['onSecondary', 'secondary'],
  ['onSecondaryContainer', 'secondaryContainer'],
  ['onTertiary', 'tertiary'],
  ['onTertiaryContainer', 'tertiaryContainer'],
  ['onError', 'error'],
  ['onErrorContainer', 'errorContainer'],
  ['onSurface', 'surface'],
  ['onSurfaceVariant', 'surfaceContainerHighest'],
  ['inverseOnSurface', 'inverseSurface'],
];
