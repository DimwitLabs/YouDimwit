import { useMemo, type ReactNode } from 'react';
import { SideSheet } from '../lib/components/side-sheet/SideSheet';
import { Button } from '../lib/components/button/Button';
import { ButtonGroup } from '../lib/components/button-group/ButtonGroup';
import { Icon } from '../lib/components/icon/Icon';
import { ColourPicker } from '../lib/components/colour-picker/ColourPicker';
import { useSnackbar } from '../lib/components/snackbar/Snackbar';
import { colorScheme, schemeVariants, type SchemeVariant } from '../lib/tokens/color';
import { defaultTheme, type SiteTheme } from './App';

const seeds = [
  { value: '#2456b8', name: 'Navy' },
  { value: '#6750a4', name: 'Baseline purple' },
  { value: '#b3261e', name: 'Red' },
  { value: '#006a6a', name: 'Teal' },
  { value: '#386a20', name: 'Green' },
  { value: '#7d5260', name: 'Mauve' },
  { value: '#8b5000', name: 'Amber' },
  { value: '#5b5f71', name: 'Slate' },
];

const variantNotes: Record<SchemeVariant, string> = {
  'tonal-spot': 'Material\'s default: calm colour led by the seed',
  neutral: 'Nearly grey, with a hint of the seed',
  vibrant: 'Saturated, pushed past the seed',
  expressive: 'Hues turned away from the seed',
  fidelity: 'Primary stays true to the seed',
  content: 'Like fidelity, for colours taken from images',
  rainbow: 'Quiet surfaces, colourful accents',
  'fruit-salad': 'Hues spun far round the wheel',
  monochrome: 'Greys only',
};

const label = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, ' ');

const roles = ['primary', 'secondary', 'tertiary', 'error'] as const;

function Preview() {
  return (
    <div className="theme-preview" aria-hidden="true">
      {roles.map((r) => (
        <span key={r} className="theme-preview-role" style={{ background: `var(--md-sys-color-${r}-container)`, color: `var(--md-sys-color-on-${r}-container)` }}>
          <span className="theme-preview-dot" style={{ background: `var(--md-sys-color-${r})` }} />
          {label(r)}
        </span>
      ))}
      <span className="theme-preview-surfaces">
        {['lowest', 'low', '', 'high', 'highest'].map((s) => (
          <span key={s} style={{ background: `var(--md-sys-color-surface-container${s && '-' + s})` }} />
        ))}
      </span>
    </div>
  );
}

function SchemePicker({ theme, onChange }: { theme: SiteTheme; onChange(t: SiteTheme): void }) {
  const { seed, contrast } = theme;
  const tiles = useMemo(
    () =>
      schemeVariants.map((variant) => {
        const light = colorScheme({ seed, variant, contrast });
        const dark = colorScheme({ seed, variant, contrast, dark: true });
        const pair = (role: keyof typeof light) => `light-dark(${light[role]}, ${dark[role]})`;
        return { variant, dots: [pair('primary'), pair('secondary'), pair('tertiary')], surface: pair('surfaceContainerHighest') };
      }),
    [seed, contrast],
  );
  return (
    <Section title="Scheme">
      <div className="theme-schemes" role="radiogroup" aria-label="Scheme">
        {tiles.map((t) => (
          <label key={t.variant} className="theme-scheme ydw-state ydw-focus-within" data-selected={theme.variant === t.variant || undefined}>
            <input type="radio" name="theme-scheme" checked={theme.variant === t.variant} onChange={() => onChange({ ...theme, variant: t.variant })} />
            <span className="theme-scheme-dots" style={{ background: t.surface }} aria-hidden="true">
              {t.dots.map((c, i) => (
                <span key={i} style={{ background: c }} />
              ))}
            </span>
            {label(t.variant)}
          </label>
        ))}
      </div>
      <p className="theme-note">{variantNotes[theme.variant]}</p>
    </Section>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="theme-section">
      <h3>{title}</h3>
      {children}
    </section>
  );
}

function Segments<K extends 'mode' | 'contrast' | 'motion'>({
  title, field, options, theme, onChange, icons,
}: {
  title: string;
  field: K;
  options: readonly SiteTheme[K][];
  theme: SiteTheme;
  onChange(t: SiteTheme): void;
  icons?: Record<string, string>;
}) {
  return (
    <Section title={title}>
      <ButtonGroup connected aria-label={title}>
        {options.map((o) => (
          <Button
            key={o}
            variant="tonal"
            size="s"
            selected={theme[field] === o}
            icon={icons ? <Icon name={icons[o]} /> : undefined}
            onClick={() => onChange({ ...theme, [field]: o })}
          >
            {label(o)}
          </Button>
        ))}
      </ButtonGroup>
    </Section>
  );
}

export function ThemeSheet({ open, onClose, theme, onChange }: { open: boolean; onClose(): void; theme: SiteTheme; onChange(t: SiteTheme): void }) {
  const show = useSnackbar();
  const copy = async () => {
    const code = `<ThemeProvider seed="${theme.seed}" variant="${theme.variant}" contrast="${theme.contrast}" motion="${theme.motion}" mode="${theme.mode}">`;
    try {
      await navigator.clipboard.writeText(code);
      show('Theme copied as ThemeProvider props');
    } catch {
      show('Copying is blocked here', { duration: 0 });
    }
  };
  return (
    <SideSheet
      open={open}
      onClose={onClose}
      title="Theme"
      modal="auto"
      actions={
        <>
          <Button icon={<Icon name="content_copy" />} onClick={copy}>
            Copy code
          </Button>
          <Button variant="outlined" onClick={() => onChange(defaultTheme)}>
            Reset
          </Button>
        </>
      }
    >
      <Preview />
      <Section title="Seed colour">
        <ColourPicker label="Seed colour" colours={seeds} custom value={theme.seed} onChange={(seed) => onChange({ ...theme, seed })} />
      </Section>
      <SchemePicker theme={theme} onChange={onChange} />
      <Segments title="Mode" field="mode" options={['system', 'light', 'dark'] as const} theme={theme} onChange={onChange} icons={{ system: 'brightness_auto', light: 'light_mode', dark: 'dark_mode' }} />
      <Segments title="Contrast" field="contrast" options={['standard', 'medium', 'high'] as const} theme={theme} onChange={onChange} />
      <Segments title="Motion" field="motion" options={['expressive', 'standard'] as const} theme={theme} onChange={onChange} icons={{ expressive: 'animation', standard: 'motion_photos_paused' }} />
    </SideSheet>
  );
}
