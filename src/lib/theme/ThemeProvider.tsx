import { createContext, useContext, useLayoutEffect, useMemo, type CSSProperties, type ReactNode } from 'react';
import {
  colorRoles, colorScheme, contrastPairs, contrastRatio, cssVarName, defaultSeed, kebab,
  type ColorRole, type ContrastLevel, type SchemeVariant,
} from '../tokens/color';
import { motionSchemes, springTokens, springVarBase, type MotionSchemeName } from '../motion/tokens';
import { springToCss } from '../motion/spring';
import { typeScale } from '../tokens/static';
import { typefaceOf } from '../tokens/staticCss';
import { IconContext } from '../internal/icons';
import { LinkContext, type LinkComponent } from '../internal/link';
import '../styles/tokens.css';
import '../styles/base.css';
import '../styles/prose.css';

/** `inherit` sets no color-scheme, so the theme follows the one the app's own CSS sets. */
export type ThemeMode = 'light' | 'dark' | 'system' | 'inherit';

export type Density = 0 | -1 | -2 | -3;

/** A six-digit hex (#rrggbb) for both modes, or one each for light and dark. */
export type PaletteColor = string | [light: string, dark: string];
type PaletteRole = ColorRole | 'warningContainer' | 'onWarningContainer' | 'faint';
/** The generated roles, plus the kit's own: the warning pair and `faint` text, which M3 does not have. */
export type Palette = Partial<Record<PaletteRole, PaletteColor>>;

export interface ThemeOptions {
  seed?: string;
  mode?: ThemeMode;
  variant?: SchemeVariant;
  contrast?: ContrastLevel;
  motion?: MotionSchemeName;
  /** M3's density scale: each step below 0 takes 4px off the height of buttons, chips, fields, list items, tabs and table rows; menus, dialogs and snackbars keep their size. Buttons, icon buttons and chips keep a 48px touch target; items, tabs and rows get smaller. A nested provider starts again at 0. */
  density?: Density;
  /** CSS font-family lists for M3's two reference typefaces; Roboto when unset. Load the fonts yourself. */
  typeface?: { brand?: string; plain?: string };
  /** Hand-picked colours that replace generated ones, set once here; roles left out stay generated. Check them with paletteContrast. */
  palette?: Palette;
  /** The colour spec the roles are generated with: `2025` is Expressive, `2021` is the earlier Material You, for an app that already has its colours. */
  spec?: '2021' | '2025';
  /** Icon buttons and FABs draw filled icons, as M3 asks, or outlined ones. Icons that show a state, such as the current page or a toggle that is on, stay filled either way. */
  icons?: 'filled' | 'outlined';
}

type ResolvedTheme = Required<Omit<ThemeOptions, 'typeface' | 'palette'>> & Pick<ThemeOptions, 'typeface' | 'palette'>;

const pair = (c: PaletteColor) => (typeof c === 'string' ? [c, c] : c);

/** The values base.css sets, [light, dark]; a test keeps the two the same. */
export const warningDefaults = { warningContainer: ['#ffdf9e', '#5b4300'], onWarningContainer: ['#261a00', '#ffdf9e'] };
const palettePairs: [Exclude<PaletteRole, 'faint'>, Exclude<PaletteRole, 'faint'>][] = [...contrastPairs, ['onWarningContainer', 'warningContainer']];

const ThemeContext = createContext<ResolvedTheme>({
  seed: defaultSeed,
  mode: 'system',
  variant: 'tonal-spot',
  contrast: 'standard',
  motion: 'expressive',
  density: 0,
  spec: '2025',
  icons: 'filled',
});

export const useTheme = () => useContext(ThemeContext);

const motionCache = new Map<MotionSchemeName, Record<string, string>>();
function motionVars(name: MotionSchemeName): Record<string, string> {
  let vars = motionCache.get(name);
  if (!vars) {
    vars = {};
    for (const token of springTokens) {
      const { easing, duration } = springToCss(motionSchemes[name][token]);
      vars[springVarBase(token)] = easing;
      vars[springVarBase(token) + '-duration'] = `${duration}ms`;
    }
    motionCache.set(name, vars);
  }
  return vars;
}

/**
 * A theme's CSS variables by name, for a stylesheet made at build time: a docs site, an email.
 * Colours are light-dark() pairs, so color-scheme picks the mode and `system`
 * follows the OS with no script or re-render.
 */
export function themeVars({
  seed = defaultSeed,
  mode = 'system',
  variant = 'tonal-spot',
  contrast = 'standard',
  motion = 'expressive',
  density = 0,
  spec = '2025',
  icons = 'filled',
  typeface,
  palette,
}: ThemeOptions): Record<string, string> {
  const light = colorScheme({ seed, variant, contrast, spec, dark: false });
  const dark = colorScheme({ seed, variant, contrast, spec, dark: true });
  const vars: Record<string, string> = {
    ...(mode !== 'inherit' && { 'color-scheme': mode === 'system' ? 'light dark' : mode }),
    '--ydw-dense': `${density * 4}px`,
    '--ydw-icon-resting': icons === 'outlined' ? '0' : '1',
  };
  for (const role of colorRoles) vars[cssVarName(role)] = `light-dark(${light[role]}, ${dark[role]})`;
  for (const [role, c] of Object.entries(palette ?? {})) {
    const name = role in light ? cssVarName(role as ColorRole) : `--ydw-color-${kebab(role)}`;
    vars[name] = `light-dark(${pair(c).join(', ')})`;
  }
  if (typeface) {
    for (const face of ['brand', 'plain'] as const) if (typeface[face]) vars[`--md-ref-typeface-${face}`] = typeface[face];
    // The role fonts are resolved where they are declared, so a nested theme has to declare them again.
    for (const role of Object.keys(typeScale)) {
      const family = typeface[typefaceOf(role)];
      if (family) vars[`--md-sys-typescale-${kebab(role)}-font`] = family;
    }
  }
  return { ...vars, ...motionVars(motion) };
}

/** The text-on-background pairs a palette touches that fall under 4.5:1, for a test or a console check. Throws on a colour that is not #rrggbb, which it could not measure. */
export function paletteContrast({ palette = {}, seed = defaultSeed, variant, contrast, spec }: ThemeOptions) {
  const issues: { text: PaletteRole; on: PaletteRole; mode: 'light' | 'dark'; ratio: number }[] = [];
  for (const c of Object.values(palette).flatMap(pair)) if (!/^#[0-9a-f]{6}$/i.test(c)) throw new Error(`paletteContrast needs #rrggbb colours, got ${c}`);
  (['light', 'dark'] as const).forEach((mode, i) => {
    const { warningContainer, onWarningContainer } = warningDefaults;
    const scheme = { ...colorScheme({ seed, variant, contrast, spec, dark: mode === 'dark' }), warningContainer: warningContainer[i], onWarningContainer: onWarningContainer[i] };
    const at = (role: Exclude<PaletteRole, 'faint'>) => (palette[role] ? pair(palette[role])[i] : scheme[role]);
    for (const [text, on] of palettePairs) {
      if (!palette[text] && !palette[on]) continue;
      const ratio = contrastRatio(at(text), at(on));
      if (ratio < 4.5) issues.push({ text, on, mode, ratio });
    }
    if (palette.faint) {
      const ratio = contrastRatio(pair(palette.faint)[i], at('surface'));
      if (ratio < 4.5) issues.push({ text: 'faint', on: 'surface', mode, ratio });
    }
  });
  return issues;
}

// Roles that show side by side, so a hand-picked one next to a generated one can clash.
const families: ColorRole[][] = [
  ['primary', 'onPrimary', 'primaryContainer', 'onPrimaryContainer'],
  ['secondary', 'onSecondary', 'secondaryContainer', 'onSecondaryContainer'],
  ['tertiary', 'onTertiary', 'tertiaryContainer', 'onTertiaryContainer'],
  ['error', 'onError', 'errorContainer', 'onErrorContainer'],
  ['surface', 'onSurface', 'onSurfaceVariant', 'surfaceContainerLowest', 'surfaceContainerLow', 'surfaceContainer', 'surfaceContainerHigh', 'surfaceContainerHighest', 'outline', 'outlineVariant'],
];

/** The roles a palette leaves to the seed in families it has started: a page colour with no `surfaceContainer` gives soft fields the seed's tint. */
export function paletteGaps(palette: Palette): ColorRole[] {
  return families.filter((f) => f.some((r) => palette[r])).flatMap((f) => f.filter((r) => !palette[r]));
}

export interface ThemeProviderProps extends ThemeOptions {
  children?: ReactNode;
  /** Your router's link, so every `href` in the kit changes page without a reload. It gets an anchor's props. Nested providers share it. */
  link?: LinkComponent;
  /** Your own drawings for Material Symbols names. With one for each name in `kitIcons`, the kit needs no icon font. Nested providers share it. */
  iconSet?: Record<string, ReactNode>;
  /** Themes <html> instead of rendering a wrapper, so page background and top-layer UI match. */
  global?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function ThemeProvider({ children, link, iconSet, global, className, style, ...options }: ThemeProviderProps) {
  const inheritedLink = useContext(LinkContext);
  const inheritedIcons = useContext(IconContext);
  const value = useMemo(
    () => ({
      seed: options.seed ?? defaultSeed,
      mode: options.mode ?? 'system',
      variant: options.variant ?? 'tonal-spot',
      contrast: options.contrast ?? 'standard',
      motion: options.motion ?? 'expressive',
      density: options.density ?? 0,
      spec: options.spec ?? ('2025' as const),
      icons: options.icons ?? 'filled',
      typeface: options.typeface,
      palette: options.palette,
    }),
    // The palette is compared by content: callers pass a fresh object each render.
    [options.seed, options.mode, options.variant, options.contrast, options.motion, options.density, options.spec, options.icons, options.typeface?.brand, options.typeface?.plain, JSON.stringify(options.palette)],
  );
  const vars = useMemo(() => themeVars(value), [value]);
  const inline = useMemo(() => {
    const { 'color-scheme': colorScheme, ...rest } = vars;
    return { ...rest, colorScheme } as CSSProperties;
  }, [vars]);

  useLayoutEffect(() => {
    if (!global) return;
    const root = document.documentElement;
    root.classList.add('ydw-theme');
    for (const [k, v] of Object.entries(vars)) root.style.setProperty(k, v);
    return () => {
      root.classList.remove('ydw-theme');
      for (const k of Object.keys(vars)) root.style.removeProperty(k);
    };
  }, [global, vars]);

  return (
    <ThemeContext.Provider value={value}>
      <LinkContext.Provider value={link ?? inheritedLink}>
        <IconContext.Provider value={iconSet ?? inheritedIcons}>
          {global ? (
            children
          ) : (
            <div className={['ydw-theme', className].filter(Boolean).join(' ')} style={{ ...inline, ...style }}>
              {children}
            </div>
          )}
        </IconContext.Provider>
      </LinkContext.Provider>
    </ThemeContext.Provider>
  );
}
