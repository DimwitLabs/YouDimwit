import type { ReactNode } from 'react';
import { SideSheet } from '../lib/components/side-sheet/SideSheet';
import { Chip, ChipSet } from '../lib/components/chip/Chip';
import { Icon } from '../lib/components/icon/Icon';
import { schemeVariants } from '../lib/tokens/color';
import { ColourPicker } from '../lib/components/colour-picker/ColourPicker';
import type { SiteTheme } from './App';
import { presets, siteFonts, type SiteFont } from './brand';

const seeds = [
  { value: '#6750a4', name: 'Baseline purple' },
  { value: '#b3261e', name: 'Red' },
  { value: '#006a6a', name: 'Teal' },
  { value: '#386a20', name: 'Green' },
  { value: '#7d5260', name: 'Mauve' },
  { value: '#0061a4', name: 'Blue' },
  { value: '#8b5000', name: 'Amber' },
  { value: '#5b5f71', name: 'Slate' },
  { value: '#4c6546', name: 'Parcourse sage' },
];

const label = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, ' ');

function Choice<K extends keyof SiteTheme>({
  title, field, options, theme, onChange, icons, names,
}: {
  title: string;
  field: K;
  options: readonly SiteTheme[K][];
  theme: SiteTheme;
  onChange(t: SiteTheme): void;
  icons?: Record<string, string>;
  names?: Record<string, string>;
}) {
  return (
    <Section title={title}>
      <ChipSet label={title}>
        {options.map((o) => (
          <Chip
            key={String(o)}
            variant="filter"
            selected={theme[field] === o}
            icon={icons ? <Icon name={icons[String(o)]} /> : undefined}
            onClick={() => onChange({ ...theme, [field]: o })}
          >
            {names?.[String(o)] ?? label(String(o))}
          </Chip>
        ))}
      </ChipSet>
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

export function ThemeSheet({ open, onClose, theme, onChange }: { open: boolean; onClose(): void; theme: SiteTheme; onChange(t: SiteTheme): void }) {
  return (
    <SideSheet open={open} onClose={onClose} title="Theme" modal="auto">
      <Section title="Brand preset">
        <ChipSet label="Brand preset">
          {presets.map((p) => (
            <Chip
              key={p.name}
              variant="filter"
              selected={theme.seed.toLowerCase() === p.seed && theme.font === p.font}
              icon={<Icon name={p.icon} />}
              onClick={() => onChange({ ...theme, seed: p.seed, font: p.font })}
            >
              {p.name}
            </Chip>
          ))}
        </ChipSet>
      </Section>
      <Section title="Seed colour">
        <ColourPicker label="Seed colour" colours={seeds} custom value={theme.seed} onChange={(seed) => onChange({ ...theme, seed })} />
      </Section>
      <Choice title="Typeface" field="font" options={Object.keys(siteFonts) as SiteFont[]} theme={theme} onChange={onChange} names={Object.fromEntries(Object.entries(siteFonts).map(([k, f]) => [k, f.name]))} />
      <Choice title="Mode" field="mode" options={['system', 'light', 'dark'] as const} theme={theme} onChange={onChange} icons={{ system: 'brightness_auto', light: 'light_mode', dark: 'dark_mode' }} />
      <Choice title="Contrast" field="contrast" options={['standard', 'medium', 'high'] as const} theme={theme} onChange={onChange} />
      <Choice title="Motion" field="motion" options={['expressive', 'standard'] as const} theme={theme} onChange={onChange} />
      <Choice title="Scheme" field="variant" options={schemeVariants} theme={theme} onChange={onChange} />
    </SideSheet>
  );
}
