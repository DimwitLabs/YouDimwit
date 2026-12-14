import { useTheme } from '../lib/theme/ThemeProvider';

export type SiteFont = 'roboto' | 'plus-jakarta-sans';

const jakarta = "'Plus Jakarta Sans', Roboto, system-ui, sans-serif";

/** Roboto is the tokens' default, so only other faces need passing to the theme. */
export const siteFonts: Record<SiteFont, { name: string; typeface?: { brand: string; plain: string } }> = {
  roboto: { name: 'Roboto' },
  'plus-jakarta-sans': { name: 'Plus Jakarta Sans', typeface: { brand: jakarta, plain: jakarta } },
};

/** A brand is a seed plus a typeface; everything else still comes from the scheme. */
export const presets: { name: string; icon: string; seed: string; font: SiteFont }[] = [
  { name: 'Baseline', icon: 'deployed_code', seed: '#6750a4', font: 'roboto' },
  { name: 'Parcourse', icon: 'school', seed: '#4c6546', font: 'plus-jakarta-sans' },
];

/** True inside the Parcourse preset, which turns on its canvas spotlight wherever a DotGrid is drawn. */
export function useParcourse() {
  const t = useTheme();
  return t.seed.toLowerCase() === '#4c6546' && t.typeface?.brand === jakarta;
}
