import { useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import type { SiteTheme } from '../App';
import { colorScheme, contrastRatio, cssVarName, kebab, type ColorRole } from '../../lib/tokens/color';
import { breakpointFor, breakpoints, elevationLevels, shapeScale, spacingScale, stateLayer, typeScale, type Breakpoint } from '../../lib/tokens/static';
import { motionSchemes, springTokens, springVarBase, type SpringToken } from '../../lib/motion/tokens';
import { springAt, springToCss } from '../../lib/motion/spring';
import { materialShapeNames, materialShapes, Morph, morphToSvgPath, polygonToSvgPath, type MaterialShapeName } from '../../lib/shapes';
import { useRipple } from '../../lib/internal/interaction';
import { ButtonGroup } from '../../lib/components/button-group/ButtonGroup';
import { Button } from '../../lib/components/button/Button';
import { animateSpring, type SpringAnimation } from '../../lib/motion/animate';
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

function ShapePage() {
  const [pair, setPair] = useState<[MaterialShapeName, MaterialShapeName]>(['cookie9Sided', 'cookie9Sided']);
  const morph = useMemo(() => new Morph(materialShapes[pair[0]], materialShapes[pair[1]]), [pair]);
  const path = useRef<SVGPathElement>(null);
  const anim = useRef<SpringAnimation | null>(null);

  useEffect(() => {
    anim.current?.stop();
    anim.current = animateSpring(motionSchemes.expressive.defaultSpatial, {
      from: 0,
      to: 1,
      onUpdate: (v) => path.current?.setAttribute('d', morphToSvgPath(morph, Math.min(1.05, Math.max(-0.05, v)), 100)),
    });
    return () => anim.current?.stop();
  }, [morph]);

  return (
    <>
      <p className="lead">The corner scale, and the 35 shapes of the Expressive library, ported from Android's graphics-shapes. Tap a shape to morph into it.</p>
      <h2>Corner scale</h2>
      <div className="corners">
        {Object.entries(shapeScale).map(([name, px]) => (
          <div key={name} className="corner">
            <div style={{ borderRadius: `var(--md-sys-shape-corner-${kebab(name)})` }} />
            <span>
              {roleLabel(name)} <code>{px === 9999 ? 'full' : `${px}px`}</code>
            </span>
          </div>
        ))}
      </div>
      <h2>Library</h2>
      <div className="shape-stage">
        <svg viewBox="0 0 100 100" className="shape-preview" role="img" aria-label={`Morphing into ${pair[1]}`}>
          <path ref={path} d={polygonToSvgPath(materialShapes[pair[1]], 100)} />
        </svg>
        <div className="shapes" role="radiogroup" aria-label="Shape">
          {materialShapeNames.map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={pair[1] === n}
              className="shape-tile ydw-state ydw-focus"
              onClick={() => setPair(([, to]) => [to, n])}
            >
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <path d={polygonToSvgPath(materialShapes[n], 100)} />
              </svg>
              <span>{n}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

function ElevationPage() {
  return (
    <>
      <p className="lead">Six levels. Shadows use the shadow role; tonal surfaces carry most of the hierarchy.</p>
      <div className="elevations">
        {elevationLevels.map((dp, i) => (
          <div key={i} style={{ boxShadow: `var(--md-sys-elevation-level${i})` }}>
            Level {i}
            <code>{dp}dp</code>
          </div>
        ))}
      </div>
    </>
  );
}

const PLOT_W = 200;
const PLOT_H = 100;
const plotY = (v: number) => PLOT_H - 15 - v * (PLOT_H - 35);

function SpringPlot({ token, scheme }: { token: SpringToken; scheme: 'standard' | 'expressive' }) {
  const spec = motionSchemes[scheme][token];
  const { duration } = springToCss(spec);
  const pts = Array.from({ length: 101 }, (_, i) => `${(i / 100) * PLOT_W},${plotY(springAt(spec, i / 100).value)}`).join(' ');
  return (
    <svg viewBox={`0 0 ${PLOT_W} ${PLOT_H}`} className="plot" aria-hidden="true">
      <line x1="0" x2={PLOT_W} y1={plotY(1)} y2={plotY(1)} />
      <polyline points={pts} />
      <text x="4" y={PLOT_H - 2}>
        {spec.dampingRatio} damping · {spec.stiffness} stiffness · {duration}ms · 1s shown
      </text>
    </svg>
  );
}

function MotionPage({ theme }: { theme: SiteTheme }) {
  const [on, setOn] = useState(false);
  return (
    <>
      <p className="lead">
        Motion follows interaction. Springs move what the user pressed, dragged or changed; hover only lightens a state layer. Each spring is exported as a CSS <code>linear()</code> easing with its duration, and as a JS spring for gestures.
      </p>
      <button className="motion-go ydw-state ydw-focus" onClick={() => setOn((o) => !o)} aria-pressed={on}>
        Run every spring
      </button>
      {springTokens.map((token) => (
        <section key={token} className="spring">
          <h3>
            {roleLabel(token)} <code>{springVarBase(token)}</code>
          </h3>
          <div className="spring-row">
            {(['standard', 'expressive'] as const).map((scheme) => {
              const { easing, duration } = springToCss(motionSchemes[scheme][token]);
              const effects = token.endsWith('Effects');
              return (
                <div key={scheme} className={scheme === theme.motion ? 'spring-cell current' : 'spring-cell'}>
                  <span className="stage-label">{scheme}</span>
                  <SpringPlot token={token} scheme={scheme} />
                  <div className="track">
                    <div
                      className="ball"
                      data-on={on || undefined}
                      style={{
                        transition: `${effects ? 'opacity' : 'translate'} ${duration}ms ${easing}`,
                        ...(effects ? { opacity: on ? 1 : 0.15, translate: 'none' } : null),
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </>
  );
}

function InteractionPage() {
  const ripple = useRipple<HTMLButtonElement>();
  return (
    <>
      <p className="lead">State layers overlay the content colour at a fixed opacity. Focus rings show only for keyboard focus. Every target is at least 48px.</p>
      <div className="states">
        {Object.entries(stateLayer).map(([state, opacity]) => (
          <div key={state} className="state-sample">
            <div style={{ ['--o' as string]: opacity }} />
            {state} <code>{opacity * 100}%</code>
          </div>
        ))}
      </div>
      <h2>Try it</h2>
      <div className="stage stage-row">
        <button className="state-try ydw-state ydw-focus" {...ripple.handlers}>
          {ripple.ripples}
          Hover, focus, press
        </button>
      </div>
    </>
  );
}

const breakpointUse: Record<Breakpoint, string> = {
  compact: 'One pane. Navigation bar, or a modal rail from the app bar.',
  medium: 'One pane, sometimes two. Collapsed navigation rail.',
  expanded: 'Two panes. Navigation rail.',
  large: 'Two panes, wider. Expanded navigation rail.',
  extraLarge: 'Up to three panes. Expanded navigation rail.',
};

function useWidth() {
  const [w, setW] = useState(() => innerWidth);
  useEffect(() => {
    const on = () => setW(innerWidth);
    addEventListener('resize', on);
    return () => removeEventListener('resize', on);
  }, []);
  return w;
}

const scaffoldShape: Record<Breakpoint, { rail: 'bar' | 'collapsed' | 'expanded'; panes: number; aspect: string }> = {
  compact: { rail: 'bar', panes: 1, aspect: '9 / 16' },
  medium: { rail: 'collapsed', panes: 1, aspect: '3 / 4' },
  expanded: { rail: 'collapsed', panes: 2, aspect: '4 / 3' },
  large: { rail: 'expanded', panes: 2, aspect: '16 / 10' },
  extraLarge: { rail: 'expanded', panes: 3, aspect: '16 / 9' },
};

function ScaffoldPreview({ current }: { current: Breakpoint }) {
  const [shown, setShown] = useState<Breakpoint>(current);
  const names = Object.keys(breakpoints) as Breakpoint[];
  const shape = scaffoldShape[shown];
  return (
    <div className="scaffold-stage">
      <ButtonGroup connected aria-label="Breakpoint">
        {names.map((n) => (
          <Button key={n} size="xs" variant="tonal" selected={shown === n} onClick={() => setShown(n)}>
            {roleLabel(n)}
          </Button>
        ))}
      </ButtonGroup>
      <div className={`scaffold scaffold-is-${shape.rail}`} style={{ aspectRatio: shape.aspect }} role="img" aria-label={`${roleLabel(shown)} layout: ${shape.rail === 'bar' ? 'navigation bar' : `${shape.rail} navigation rail`} and ${shape.panes} pane${shape.panes > 1 ? 's' : ''}`}>
        {shape.rail !== 'bar' && (
          <div className="scaffold-rail" aria-hidden="true">
            {Array.from({ length: 4 }, (_, i) => <span key={i} data-active={i === 0 || undefined} />)}
          </div>
        )}
        <div className="scaffold-body" aria-hidden="true">
          {Array.from({ length: shape.panes }, (_, i) => (
            <div key={i} className="scaffold-pane">
              <span className="scaffold-bar" />
              {Array.from({ length: i === 0 ? 4 : 3 }, (_, j) => <span key={j} className="scaffold-line" style={{ width: `${90 - j * 15}%` }} />)}
            </div>
          ))}
        </div>
        {shape.rail === 'bar' && (
          <div className="scaffold-navbar" aria-hidden="true">
            {Array.from({ length: 4 }, (_, i) => <span key={i} data-active={i === 0 || undefined} />)}
          </div>
        )}
      </div>
    </div>
  );
}

function LayoutPage() {
  const width = useWidth();
  const current = breakpointFor(width);
  const names = Object.keys(breakpoints) as Breakpoint[];
  return (
    <>
      <p className="lead">The Expressive layout system: five breakpoints, a scaffold of bars, rails and panes, and an 8dp spacing scale. This site follows it; resize the window to watch it change.</p>
      <h2>Breakpoints</h2>
      <p>Your window is {width}px wide, which is <strong>{roleLabel(current)}</strong>.</p>
      <table className="props">
        <thead>
          <tr><th>Breakpoint</th><th>Width</th><th>Typical layout</th></tr>
        </thead>
        <tbody>
          {names.map((n, i) => (
            <tr key={n} className={n === current ? 'layout-current' : undefined}>
              <td>{roleLabel(n)}</td>
              <td>{names[i + 1] ? `${breakpoints[n]}–${breakpoints[names[i + 1]] - 1}px` : `${breakpoints[n]}px and up`}</td>
              <td>{breakpointUse[n]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>Scaffold</h2>
      <ScaffoldPreview current={current} />
      <p>Bars frame the page, rails hold navigation and toolbars along the edge, and panes carry the content. Wider windows add panes rather than stretching one.</p>
      <h2>Spacing</h2>
      <p>Padding, gaps and margins come from one scale built on 8px (<code>space100</code>). Use padding and gaps on the parent before reaching for margins.</p>
      <div className="spacing-scale">
        {Object.entries(spacingScale).map(([name, px]) => (
          <div key={name} className="spacing-row">
            <code>--md-sys-measurement-{name}</code>
            <span className="spacing-bar" style={{ width: px }} />
            <span>{px}px</span>
          </div>
        ))}
      </div>
    </>
  );
}

export const foundationPages: Record<string, Page> = {
  layout: LayoutPage,
  color: ColorPage,
  typography: TypographyPage,
  shape: ShapePage,
  elevation: ElevationPage,
  motion: MotionPage,
  interaction: InteractionPage,
};
