import { describe, expect, it } from 'vitest';
import {
  colorRoles, colorScheme, contrastPairs, contrastRatio, cssVarName, schemeToCss, schemeVariants,
} from './color';

const hex = /^#[0-9a-f]{6}$/;

describe('colour scheme', () => {
  it('resolves every role to a hex colour for every variant, mode and contrast', () => {
    for (const variant of schemeVariants)
      for (const dark of [false, true])
        for (const contrast of ['standard', 'medium', 'high'] as const) {
          const s = colorScheme({ seed: '#6750a4', variant, dark, contrast });
          for (const r of colorRoles) expect(s[r], `${variant} ${dark} ${contrast} ${r}`).toMatch(hex);
        }
  });

  it('is deterministic for a seed', () => {
    expect(colorScheme({ seed: '#00897b' })).toEqual(colorScheme({ seed: '#00897b' }));
  });

  it('puts light surfaces in light mode and dark ones in dark mode', () => {
    const light = colorScheme({ seed: '#b3261e' });
    const dark = colorScheme({ seed: '#b3261e', dark: true });
    expect(contrastRatio(light.surface, '#000000')).toBeGreaterThan(contrastRatio(dark.surface, '#000000'));
  });

  it('meets 4.5:1 on text pairs at standard contrast and 7:1 at high', () => {
    for (const seed of ['#6750a4', '#ffde3f', '#00a86b', '#0061a4'])
      for (const dark of [false, true]) {
        const std = colorScheme({ seed, dark });
        const high = colorScheme({ seed, dark, contrast: 'high' });
        for (const [fg, bg] of contrastPairs) {
          expect(contrastRatio(std[fg], std[bg]), `${seed} ${dark} ${fg}`).toBeGreaterThanOrEqual(4.5);
          expect(contrastRatio(high[fg], high[bg]), `${seed} ${dark} ${fg} high`).toBeGreaterThanOrEqual(7);
        }
      }
  });

  it('names CSS variables in kebab case', () => {
    expect(cssVarName('onPrimaryContainer')).toBe('--md-sys-color-on-primary-container');
    expect(schemeToCss(colorScheme({ seed: '#6750a4' }))).toContain('--md-sys-color-surface-container-highest: #');
  });
});
