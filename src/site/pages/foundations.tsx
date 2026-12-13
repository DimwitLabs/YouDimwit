import { useMemo, useState, type ComponentType } from 'react';
import type { SiteTheme } from '../App';
import { colorScheme, contrastRatio, cssVarName, kebab, type ColorRole } from '../../lib/tokens/color';
import { typeScale } from '../../lib/tokens/static';
import './foundations.css';

type Page = ComponentType<{ theme: SiteTheme }>;

const families: { name: string; roles: [ColorRole, ColorRole][] }[] = [
  { name: 'Primary', roles: [['primary', 'onPrimary'], ['primaryContainer', 'onPrimaryContainer'], ['primaryFixed', 'onPrimaryFixed'], ['primaryFixedDim', 'onPrimaryFixedVariant']] },
  { name: 'Secondary', roles: [['secondary', 'onSecondary'], ['secondaryContainer', 'onSecondaryContainer'], ['secondaryFixed', 'onSecondaryFixed'], ['secondaryFixedDim', 'onSecondaryFixedVariant']] },
  { name: 'Tertiary', roles: [['tertiary', 'onTertiary'], ['tertiaryContainer', 'onTertiaryContainer'], ['tertiaryFixed', 'onTertiaryFixed'], ['tertiaryFixedDim', 'onTertiaryFixedVariant']] },
  { name: 'Error', roles: [['error', 'onError'], ['errorContainer', 'onErrorContainer']] },
  {
    name: 'Surface',
    roles: [
      ['surfaceDim', 'onSurface'], ['surface', 'onSurface'], ['surfaceBright', 'onSurface'],
      ['surfaceContainerLowest', 'onSurface'], ['surfaceContainerLow', 'onSurface'], ['surfaceContainer', 'onSurface'],
      ['surfaceContainerHigh', 'onSurface'], ['surfaceContainerHighest', 'onSurfaceVariant'],
      ['inverseSurface', 'inverseOnSurface'],
    ],
  },
  { name: 'Outline', roles: [['outline', 'surface'], ['outlineVariant', 'onSurface']] },
];

const roleLabel = (r: string) => kebab(r).replace(/-/g, ' ');

function ColorPage({ theme }: { theme: SiteTheme }) {
  const [light, dark] = useMemo(
    () => [false, true].map((d) => colorScheme({ seed: theme.seed, variant: theme.variant, contrast: theme.contrast, dark: d })),
    [theme.seed, theme.variant, theme.contrast],
  );
  return (
    <>
      <p className="lead">
        One seed makes every role, through <code>material-color-utilities</code> on the 2025 Expressive spec. Each swatch shows its pair's contrast ratio in light and dark.
      </p>
      {families.map((f) => (
        <section key={f.name}>
          <h2>{f.name}</h2>
          <div className="swatches">
            {f.roles.map(([bg, fg]) => (
              <div key={bg} className="swatch" style={{ background: `var(${cssVarName(bg)})`, color: `var(${cssVarName(fg)})` }}>
                <span className="swatch-name">{roleLabel(bg)}</span>
                <span className="swatch-meta">
                  on: {roleLabel(fg)}
                  <br />
                  {contrastRatio(light[fg], light[bg]).toFixed(1)} light · {contrastRatio(dark[fg], dark[bg]).toFixed(1)} dark
                </span>
              </div>
            ))}
          </div>
        </section>
      ))}
      <h2>Usage</h2>
      <pre className="code">{`<ThemeProvider seed="${theme.seed}" variant="${theme.variant}" contrast="${theme.contrast}" mode="${theme.mode}" global>
  <App />
</ThemeProvider>`}</pre>
    </>
  );
}

function TypographyPage() {
  const [emphasized, setEmphasized] = useState(false);
  return (
    <>
      <p className="lead">Fifteen baseline styles, each with an emphasized weight. Roboto Flex throughout.</p>
      <label className="check-row">
        <input type="checkbox" checked={emphasized} onChange={(e) => setEmphasized(e.target.checked)} /> Emphasized
      </label>
      <div className="type-list">
        {Object.entries(typeScale).map(([role, t]) => (
          <div key={role} className="type-row">
            <span className={`ydw-type-${kebab(role)}${emphasized ? '-emphasized' : ''}`}>{roleLabel(role)}</span>
            <code>
              {t.size}/{t.line} · {t.tracking}
            </code>
          </div>
        ))}
      </div>
    </>
  );
}

export const foundationPages: Record<string, Page> = {
  color: ColorPage,
  typography: TypographyPage,
};
