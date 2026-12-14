import { createContext, useContext, useLayoutEffect, useMemo, type CSSProperties, type ReactNode } from 'react';
import {
  colorRoles, colorScheme, cssVarName, defaultSeed,
  type ContrastLevel, type SchemeVariant,
} from '../tokens/color';
import { motionSchemes, springTokens, springVarBase, type MotionSchemeName } from '../motion/tokens';
import { springToCss } from '../motion/spring';
import '../styles/tokens.css';
import '../styles/base.css';

export type ThemeMode = 'light' | 'dark' | 'system';

export interface ThemeOptions {
  seed?: string;
  mode?: ThemeMode;
  variant?: SchemeVariant;
  contrast?: ContrastLevel;
  motion?: MotionSchemeName;
}

const ThemeContext = createContext<Required<ThemeOptions>>({
  seed: defaultSeed,
  mode: 'system',
  variant: 'tonal-spot',
  contrast: 'standard',
  motion: 'expressive',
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
 * Colours are light-dark() pairs, so color-scheme picks the mode and `system`
 * follows the OS with no script or re-render.
 */
export function themeVars({
  seed = defaultSeed,
  mode = 'system',
  variant = 'tonal-spot',
  contrast = 'standard',
  motion = 'expressive',
}: ThemeOptions): Record<string, string> {
  const light = colorScheme({ seed, variant, contrast, dark: false });
  const dark = colorScheme({ seed, variant, contrast, dark: true });
  const vars: Record<string, string> = {
    'color-scheme': mode === 'system' ? 'light dark' : mode,
  };
  for (const role of colorRoles) vars[cssVarName(role)] = `light-dark(${light[role]}, ${dark[role]})`;
  return { ...vars, ...motionVars(motion) };
}

export interface ThemeProviderProps extends ThemeOptions {
  children?: ReactNode;
  /** Themes <html> instead of rendering a wrapper, so page background and top-layer UI match. */
  global?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function ThemeProvider({ children, global, className, style, ...options }: ThemeProviderProps) {
  const value = useMemo(
    () => ({
      seed: options.seed ?? defaultSeed,
      mode: options.mode ?? 'system',
      variant: options.variant ?? 'tonal-spot',
      contrast: options.contrast ?? 'standard',
      motion: options.motion ?? 'expressive',
    }),
    [options.seed, options.mode, options.variant, options.contrast, options.motion],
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
      {global ? (
        children
      ) : (
        <div className={['ydw-theme', className].filter(Boolean).join(' ')} style={{ ...inline, ...style }}>
          {children}
        </div>
      )}
    </ThemeContext.Provider>
  );
}
