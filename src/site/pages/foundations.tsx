import { useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import type { SiteTheme } from '../App';
import { colorScheme, contrastRatio, cssVarName, dynamicScheme, kebab, type ColorRole } from '../../lib/tokens/color';
import { hexFromArgb } from '@material/material-color-utilities';
import { breakpointFor, breakpoints, elevationLevels, shapeScale, spacingScale, stateLayer, typeScale, type Breakpoint } from '../../lib/tokens/static';
import { motionSchemes, springTokens, springVarBase, type SpringToken } from '../../lib/motion/tokens';
import { springAt, springToCss } from '../../lib/motion/spring';
import { materialShapeNames, materialShapes, Morph, morphToSvgPath, polygonToSvgPath, type MaterialShapeName } from '../../lib/shapes';
import { useRipple } from '../../lib/internal/interaction';
import { ButtonGroup } from '../../lib/components/button-group/ButtonGroup';
import { Button } from '../../lib/components/button/Button';
import { Slider } from '../../lib/components/slider/Slider';
import { Switch } from '../../lib/components/switch/Switch';
import { Icon } from '../../lib/components/icon/Icon';
import { DataTable, type Column } from '../../lib/components/data-table/DataTable';
import { animateSpring, type SpringAnimation } from '../../lib/motion/animate';
import { DesktopPage } from './Desktop';
import './foundations.css';

type Page = ComponentType<{ theme: SiteTheme }>;


const roleLabel = (r: string) => kebab(r).replace(/-/g, ' ');

const palettes: [string, 'primaryPalette' | 'secondaryPalette' | 'tertiaryPalette' | 'neutralPalette' | 'neutralVariantPalette' | 'errorPalette'][] = [
  ['Primary', 'primaryPalette'],
  ['Secondary', 'secondaryPalette'],
  ['Tertiary', 'tertiaryPalette'],
  ['Neutral', 'neutralPalette'],
  ['Neutral variant', 'neutralVariantPalette'],
  ['Error', 'errorPalette'],
];
const TONES = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 95, 99, 100];

const accents: { name: string; main: [ColorRole, ColorRole]; rest: [ColorRole, ColorRole][] }[] = [
  { name: 'Primary', main: ['primary', 'onPrimary'], rest: [['primaryContainer', 'onPrimaryContainer'], ['primaryFixed', 'onPrimaryFixed'], ['primaryFixedDim', 'onPrimaryFixedVariant']] },
  { name: 'Secondary', main: ['secondary', 'onSecondary'], rest: [['secondaryContainer', 'onSecondaryContainer'], ['secondaryFixed', 'onSecondaryFixed'], ['secondaryFixedDim', 'onSecondaryFixedVariant']] },
  { name: 'Tertiary', main: ['tertiary', 'onTertiary'], rest: [['tertiaryContainer', 'onTertiaryContainer'], ['tertiaryFixed', 'onTertiaryFixed'], ['tertiaryFixedDim', 'onTertiaryFixedVariant']] },
  { name: 'Error', main: ['error', 'onError'], rest: [['errorContainer', 'onErrorContainer']] },
];
const surfaceLadder: ColorRole[] = ['surfaceContainerLowest', 'surfaceContainerLow', 'surfaceContainer', 'surfaceContainerHigh', 'surfaceContainerHighest'];

function ColorPage({ theme }: { theme: SiteTheme }) {
  const dark = theme.mode === 'dark' || (theme.mode === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  const scheme = useMemo(() => colorScheme({ seed: theme.seed, variant: theme.variant, contrast: theme.contrast, dark }), [theme, dark]);
  const dyn = useMemo(() => dynamicScheme({ seed: theme.seed, variant: theme.variant, contrast: theme.contrast, dark }), [theme, dark]);
  const ratio = (bg: ColorRole, fg: ColorRole) => contrastRatio(scheme[fg], scheme[bg]).toFixed(1);
  return (
    <>
      <p className="lead">One seed colour grows six tonal palettes, and every role in the scheme is a tone picked from them. Change the seed, scheme or contrast in the theme sheet and everything here follows.</p>
      <h2>Tonal palettes</h2>
      <div className="palettes">
        {palettes.map(([label, key]) => (
          <div key={key} className="palette">
            <span className="palette-name">{label}</span>
            <div className="palette-tones">
              {TONES.map((t) => (
                <span key={t} style={{ background: hexFromArgb(dyn[key].tone(t)), color: t < 60 ? '#fff' : '#000' }}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <h2>Accent roles</h2>
      <div className="accents">
        {accents.map((a) => (
          <div key={a.name} className="accent">
            <div className="accent-main" style={{ background: `var(${cssVarName(a.main[0])})`, color: `var(${cssVarName(a.main[1])})` }}>
              <span className="accent-aa">Aa</span>
              <span className="accent-name">{roleLabel(a.main[0])}</span>
              <span className="contrast-badge">{ratio(...a.main)}:1</span>
            </div>
            {a.rest.map(([bg, fg]) => (
              <div key={bg} className="accent-sub" style={{ background: `var(${cssVarName(bg)})`, color: `var(${cssVarName(fg)})` }}>
                <span>{roleLabel(bg)}</span>
                <span className="contrast-badge">{ratio(bg, fg)}:1</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <h2>Surfaces</h2>
      <p>Containers step up in tone so hierarchy comes from colour rather than shadow. Each sits inside the one before it here.</p>
      <div className="ladder">
        {surfaceLadder.reduceRight<React.ReactNode>(
          (inner, role) => (
            <div className="ladder-step" style={{ background: `var(${cssVarName(role)})` }}>
              <span>{roleLabel(role)}</span>
              {inner}
            </div>
          ),
          null,
        )}
      </div>
      <div className="surface-row">
        {(['surfaceDim', 'surface', 'surfaceBright', 'inverseSurface', 'outline', 'outlineVariant'] as ColorRole[]).map((r) => (
          <div key={r} className="surface-chip" style={{ background: `var(${cssVarName(r)})`, color: r === 'inverseSurface' ? 'var(--md-sys-color-inverse-on-surface)' : r === 'outline' ? 'var(--md-sys-color-surface)' : 'var(--md-sys-color-on-surface)' }}>
            {roleLabel(r)}
          </div>
        ))}
      </div>
      <h2>Usage</h2>
      <pre className="code">{`<ThemeProvider seed="${theme.seed}" variant="${theme.variant}" contrast="${theme.contrast}" mode="${theme.mode}" global>
  <App />
</ThemeProvider>`}</pre>
    </>
  );
}

const typeGroups: { name: string; sample: string; roles: string[] }[] = [
  { name: 'Display', sample: 'Springs settle', roles: ['displayLarge', 'displayMedium', 'displaySmall'] },
  { name: 'Headline', sample: 'Shapes that answer a press', roles: ['headlineLarge', 'headlineMedium', 'headlineSmall'] },
  { name: 'Title', sample: 'Colour from a single seed', roles: ['titleLarge', 'titleMedium', 'titleSmall'] },
  { name: 'Body', sample: 'Every role in the scheme is a tone from one of six palettes, so contrast holds in light and dark.', roles: ['bodyLarge', 'bodyMedium', 'bodySmall'] },
  { name: 'Label', sample: 'Save changes', roles: ['labelLarge', 'labelMedium', 'labelSmall'] },
];

const webText: { element: string; role: string; note: string }[] = [
  { element: 'h1', role: 'displaySmall', note: 'The page title; display is for short, important text' },
  { element: 'h2', role: 'headlineMedium', note: 'Primary passages' },
  { element: 'h3', role: 'headlineSmall', note: 'Sections within them' },
  { element: 'h4', role: 'titleLarge', note: 'Secondary passages' },
  { element: 'h5', role: 'titleMedium', note: 'Small groups within a secondary passage' },
  { element: 'h6', role: 'titleSmall', note: 'Run-in labels, in on surface variant' },
  { element: 'p, li, dd', role: 'bodyLarge', note: 'Long reading' },
  { element: 'blockquote', role: 'titleLarge', note: 'With a primary rule' },
  { element: 'table', role: 'bodyMedium', note: 'th and dt in title small' },
  { element: 'small, figcaption, cite', role: 'bodySmall', note: 'In on surface variant' },
  { element: 'code, kbd, pre', role: 'bodyMedium', note: 'Roboto Mono on surface container high' },
  { element: 'strong, b', role: 'bodyLarge', note: 'The role’s emphasized weight' },
];

const webColumns: Column<(typeof webText)[number]>[] = [
  { key: 'element', header: 'Element', cell: (r) => <code>{r.element}</code> },
  { key: 'role', header: 'Role', cell: (r) => roleLabel(r.role) },
  {
    key: 'size',
    header: 'Size',
    numeric: true,
    cell: (r) => {
      const t = typeScale[r.role as keyof typeof typeScale];
      return `${t.size}/${t.line}`;
    },
  },
  { key: 'note', header: 'Why' },
];

function WebText() {
  return (
    <>
      <h2>Web text</h2>
      <p>
        M3 names roles, not HTML elements, so headings choose a role by what they introduce. Put <code>ydw-prose</code> on any container of plain HTML and every
        element below takes its role, colour and spacing from the theme. Anything with a class, and everything inside it, keeps its own styles, so components
        sit safely in prose; every page of this site is written that way. Outside it, the <code>ydw-type-*</code> classes set any role on any element, so a
        heading's level and its look stay independent.
      </p>
      <div className="web-text">
        <article className="ydw-prose web-text-sample">
          <h1>Bread at home</h1>
          <p>
            A loaf needs four things: flour, water, salt and <strong>time</strong>. Everything else, from the <a href="#typography">starter</a> to the oven,
            is about controlling the last one.
          </p>
          <h2>The dough</h2>
          <p>
            Mix 500 g flour with 350 g water and leave it for <abbr title="thirty minutes">30 min</abbr> before adding salt. Bakers call this the{' '}
            <em>autolyse</em>; it does half the kneading for you.
          </p>
          <h3>What you need</h3>
          <ul>
            <li>Strong white flour, or a mix with a little rye</li>
            <li>A bowl, a scraper and a tea towel</li>
            <li>A lidded pot that fits in your oven</li>
          </ul>
          <h4>Timing</h4>
          <ol>
            <li>Mix, rest, then add salt</li>
            <li>Fold every half hour, four times</li>
            <li>Shape, then prove overnight in the fridge</li>
          </ol>
          <blockquote>
            <p>Watch the dough, not the clock.</p>
            <cite>Every baker, eventually</cite>
          </blockquote>
          <h5>Oven</h5>
          <p>
            Preheat to <mark>250 °C</mark> with the pot inside. Press <kbd>Ctrl</kbd> + <kbd>T</kbd> to start a timer, or set <code>bake=45min</code> in
            the app.
          </p>
          <pre>
            <code>{'bake 20 min, lid on\nbake 25 min, lid off'}</code>
          </pre>
          <h6>Notes</h6>
          <dl>
            <dt>Hydration</dt>
            <dd>Water as a share of flour: 70% here.</dd>
            <dt>Crumb</dt>
            <dd>The open structure inside the loaf.</dd>
          </dl>
          <hr />
          <p>
            <small>Yields one 900 g loaf. H<sub>2</sub>O at room temperature, about 22 °C.</small>
          </p>
        </article>
        <DataTable className="web-text-map" label="HTML elements and their roles" rows={webText} columns={webColumns} rowKey={(r) => r.element} />
      </div>
    </>
  );
}

function TypographyPage() {
  const [emphasized, setEmphasized] = useState(false);
  const [weight, setWeight] = useState(400);
  const [width, setWidth] = useState(100);
  return (
    <>
      <p className="lead">Fifteen roles in five groups, each with an emphasized weight for moments that need more presence. Roboto is the baseline typeface; it is variable, so weight and width move freely.</p>
      <div className="specimen">
        <span className="specimen-aa" style={{ fontWeight: weight, fontVariationSettings: `'wdth' ${width}` }}>Aa</span>
        <div className="specimen-side">
          <p className="specimen-name">Roboto</p>
          <p className="specimen-line" style={{ fontWeight: weight, fontVariationSettings: `'wdth' ${width}` }}>The quick spring settles on the pressed shape.</p>
          <label className="specimen-control">
            <span>Weight {weight}</span>
            <Slider aria-label="Weight" value={weight} onChange={setWeight} min={100} max={900} step={10} />
          </label>
          <label className="specimen-control">
            <span>Width {width}</span>
            <Slider aria-label="Width" value={width} onChange={setWidth} min={75} max={100} />
          </label>
        </div>
      </div>
      <div className="type-head">
        <h2>Type scale</h2>
        <Switch label="Emphasized" checked={emphasized} onChange={(e) => setEmphasized(e.target.checked)} />
      </div>
      <div className="type-groups">
        {typeGroups.map((g) => (
          <section key={g.name} className="type-group" aria-label={g.name}>
            <span className="type-group-name">{g.name}</span>
            {g.roles.map((role) => {
              const t = typeScale[role as keyof typeof typeScale];
              return (
                <div key={role} className="type-sample">
                  <span className={`ydw-type-${kebab(role)}${emphasized ? '-emphasized' : ''}`}>{g.sample}</span>
                  <span className="type-meta">
                    {roleLabel(role)} · {t.size}/{t.line} · {emphasized ? (t.weight === 500 ? 700 : 500) : t.weight}
                  </span>
                </div>
              );
            })}
          </section>
        ))}
      </div>
      <WebText />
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
            <span className="corner-name">{roleLabel(name)}</span>
            <span className="corner-value">{px === 9999 ? 'Half the height' : `${px}px`}</span>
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
  const [lifted, setLifted] = useState(false);
  return (
    <>
      <p className="lead">Six levels, from flat to floating. Shadows use the shadow role, but most hierarchy comes from tonal surfaces; elevation is kept for things that sit above the page or are being moved.</p>
      <div className="lift-row">
        {elevationLevels.map((dp, i) => (
          <div key={i} className="lift" style={{ boxShadow: `var(--md-sys-elevation-level${i})` }}>
            <span className="lift-level">{i}</span>
            <span className="lift-dp">{dp}dp</span>
          </div>
        ))}
      </div>
      <h2>Lift on interaction</h2>
      <p>Press and hold the card: it rises from level 1 to level 3, as a dragged or picked-up item does.</p>
      <div className="lift-stage">
        <div
          className="lift-card"
          data-lifted={lifted || undefined}
          onPointerDown={() => setLifted(true)}
          onPointerUp={() => setLifted(false)}
          onPointerLeave={() => setLifted(false)}
        >
          <Icon name="pan_tool" />
          <span className="ydw-type-title-medium">Hold me</span>
          <span className="ydw-type-body-medium">Level {lifted ? 3 : 1}</span>
        </div>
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
    <>
      <svg viewBox={`0 0 ${PLOT_W} ${PLOT_H}`} preserveAspectRatio="none" className="plot" aria-hidden="true">
        <line x1="0" x2={PLOT_W} y1={plotY(1)} y2={plotY(1)} />
        <polyline points={pts} />
      </svg>
      <span className="plot-caption">
        {spec.dampingRatio} damping · {spec.stiffness} stiffness · {duration}ms
      </span>
    </>
  );
}

function MotionPage({ theme }: { theme: SiteTheme }) {
  const [running, setRunning] = useState<Partial<Record<SpringToken, boolean>>>({});
  const all = springTokens.every((t) => running[t]);
  const runAll = () => setRunning(Object.fromEntries(springTokens.map((t) => [t, !all])));
  return (
    <>
      <p className="lead">
        Motion follows interaction. Springs move what the user pressed, dragged or changed; hover only lightens a state layer. Each spring is exported as a CSS <code>linear()</code> easing with its duration, and as a JS spring for gestures.
      </p>
      <div className="motion-bar">
        <Button size="m" icon={<Icon name={all ? 'replay' : 'play_arrow'} />} onClick={runAll} aria-pressed={all}>
          {all ? 'Send them back' : 'Run every spring'}
        </Button>
        <span className="motion-bar-note">Plots show the first second. The outlined column is the scheme the site uses now.</span>
      </div>
      {springTokens.map((token) => {
        const on = !!running[token];
        return (
        <section key={token} className="spring" aria-label={roleLabel(token)}>
          <div className="spring-head">
            <span className="spring-name">{roleLabel(token)}</span>
            <code>{springVarBase(token)}</code>
            <Button
              variant="tonal"
              size="s"
              className="spring-run"
              icon={<Icon name={on ? 'replay' : 'play_arrow'} />}
              aria-pressed={on}
              onClick={() => setRunning((r) => ({ ...r, [token]: !on }))}
            >
              {on ? 'Back' : 'Run'}
            </Button>
          </div>
          <div className="spring-row">
            {(['standard', 'expressive'] as const).map((scheme) => {
              const { easing, duration } = springToCss(motionSchemes[scheme][token]);
              const effects = token.endsWith('Effects');
              return (
                <div key={scheme} className={scheme === theme.motion ? 'spring-cell current' : 'spring-cell'}>
                  <span className="spring-scheme">{scheme === theme.motion ? `${scheme}, in use` : scheme}</span>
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
        );
      })}
    </>
  );
}

function InteractionPage() {
  const press = useRipple<HTMLButtonElement>();
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const start = useRef({ x: 0, y: 0 });
  return (
    <>
      <p className="lead">A state layer tints a control with its own content colour at a fixed opacity, so feedback works on any colour. Focus rings appear only for the keyboard, and every target is at least 48px.</p>
      <div className="states-grid">
        <div className="state-tile ydw-state" tabIndex={-1}>
          <span className="state-pct">{stateLayer.hover * 100}%</span>
          <span className="state-name">Hover</span>
          <span className="state-hint">Point at this tile</span>
        </div>
        <button type="button" className="state-tile ydw-state ydw-focus">
          <span className="state-pct">{stateLayer.focus * 100}%</span>
          <span className="state-name">Focus</span>
          <span className="state-hint">Tab to this tile</span>
        </button>
        <button type="button" className="state-tile ydw-state ydw-focus" onPointerDown={press.handlers.onPointerDown}>
          {press.ripples}
          <span className="state-pct">{stateLayer.pressed * 100}%</span>
          <span className="state-name">Pressed</span>
          <span className="state-hint">Press this tile</span>
        </button>
        <div className="state-tile state-drag-area">
          <span className="state-pct">{stateLayer.dragged * 100}%</span>
          <span className="state-name">Dragged</span>
          <span className="state-hint">Drag the chip</span>
          <span
            className="drag-chip ydw-state"
            data-dragging={drag ? '' : undefined}
            style={{ translate: `${pos.x}px ${pos.y}px` }}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              start.current = { x: e.clientX - pos.x, y: e.clientY - pos.y };
              setDrag(pos);
            }}
            onPointerMove={(e) => drag && setPos({ x: e.clientX - start.current.x, y: e.clientY - start.current.y })}
            onPointerUp={() => {
              setDrag(null);
              setPos({ x: 0, y: 0 });
            }}
          >
            Drag me
          </span>
        </div>
      </div>
      <h2>On any colour</h2>
      <p>The layer takes the content colour of whatever it sits on, so one rule serves every role. Press each swatch.</p>
      <div className="swatch-row">
        {swatches.map(([bg, fg]) => (
          <Swatch key={bg} bg={bg} fg={fg} />
        ))}
      </div>
    </>
  );
}

const swatches: [ColorRole, ColorRole][] = [
  ['primary', 'onPrimary'],
  ['primaryContainer', 'onPrimaryContainer'],
  ['tertiary', 'onTertiary'],
  ['surfaceContainerHighest', 'onSurface'],
  ['inverseSurface', 'inverseOnSurface'],
];

function Swatch({ bg, fg }: { bg: ColorRole; fg: ColorRole }) {
  const press = useRipple<HTMLButtonElement>();
  return (
    <button
      type="button"
      className="swatch ydw-state ydw-focus"
      style={{ background: `var(${cssVarName(bg)})`, color: `var(${cssVarName(fg)})` }}
      onPointerDown={press.handlers.onPointerDown}
    >
      {press.ripples}
      <Icon name="touch_app" />
      <span>{roleLabel(bg)}</span>
    </button>
  );
}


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
      <div className="scaffold-picker">
        <ButtonGroup connected aria-label="Breakpoint">
          {names.map((n) => (
            <Button key={n} variant="tonal" selected={shown === n} onClick={() => setShown(n)}>
              {n === 'extraLarge' ? 'Extra-large' : n[0].toUpperCase() + n.slice(1)}
            </Button>
          ))}
        </ButtonGroup>
      </div>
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

const RULER_MAX = 1920;
const breakpointNav: Record<Breakpoint, [string, string]> = {
  compact: ['bottom_navigation', 'Navigation bar'],
  medium: ['side_navigation', 'Rail'],
  expanded: ['side_navigation', 'Rail'],
  large: ['menu_open', 'Expanded rail'],
  extraLarge: ['menu_open', 'Expanded rail'],
};

function BreakpointRuler({ width, current }: { width: number; current: Breakpoint }) {
  const names = Object.keys(breakpoints) as Breakpoint[];
  return (
    <div className="ruler">
      <div className="ruler-track">
        {names.map((n, i) => {
          const from = breakpoints[n];
          const to = names[i + 1] ? breakpoints[names[i + 1]] : RULER_MAX;
          const panes = n === 'compact' || n === 'medium' ? 1 : n === 'extraLarge' ? 3 : 2;
          return (
            <div key={n} className="ruler-seg" data-current={n === current || undefined} style={{ flexGrow: to - from }}>
              <span className="ruler-name">{roleLabel(n)}</span>
              <span className="ruler-range">{names[i + 1] ? `${from}–${to - 1}` : `${from}+`}</span>
              <span className="ruler-panes" aria-label={`${panes} pane${panes > 1 ? 's' : ''}`}>
                {Array.from({ length: panes }, (_, k) => <i key={k} />)}
              </span>
              <span className="ruler-nav">
                <Icon name={breakpointNav[n][0]} size={18} />
                {breakpointNav[n][1]}
              </span>
            </div>
          );
        })}
        <span className="ruler-marker" style={{ left: `${Math.min(width, RULER_MAX) / RULER_MAX * 100}%` }} aria-hidden="true">
          <span>You · {width}px</span>
        </span>
      </div>
    </div>
  );
}

function LayoutPage() {
  const width = useWidth();
  const current = breakpointFor(width);
  return (
    <>
      <p className="lead">The Expressive layout system: five breakpoints, a scaffold of bars, rails and panes, and an 8dp spacing scale. This site follows it; resize the window to watch it change.</p>
      <h2>Breakpoints</h2>
      <BreakpointRuler width={width} current={current} />
      <h2>Scaffold</h2>
      <ScaffoldPreview current={current} />
      <p>Bars frame the page, rails hold navigation and toolbars along the edge, and panes carry the content. Wider windows add panes rather than stretching one.</p>
      <h2>Spacing</h2>
      <p>Padding, gaps and margins come from one scale built on 8px (<code>space100</code>), each a <code>--md-sys-measurement-*</code> variable. Use padding and gaps on the parent before reaching for margins.</p>
      <div className="spacing-scale">
        {Object.entries(spacingScale).map(([name, px]) => (
          <div key={name} className="spacing-row" title={`--md-sys-measurement-${name}`}>
            <span className="spacing-name">{name}</span>
            <span className="spacing-track">
              <span className="spacing-bar" style={{ width: px }} />
            </span>
            <span className="spacing-px">{px}px</span>
          </div>
        ))}
      </div>
    </>
  );
}

export const foundationPages: Record<string, Page> = {
  layout: LayoutPage,
  desktop: DesktopPage,
  color: ColorPage,
  typography: TypographyPage,
  shape: ShapePage,
  elevation: ElevationPage,
  motion: MotionPage,
  interaction: InteractionPage,
};
