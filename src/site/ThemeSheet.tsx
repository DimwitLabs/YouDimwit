import type { ReactNode } from 'react';
import { SideSheet } from '../lib/components/side-sheet/SideSheet';
import { Chip, ChipSet } from '../lib/components/chip/Chip';
import { Icon } from '../lib/components/icon/Icon';
import { schemeVariants } from '../lib/tokens/color';
import type { SiteTheme } from './App';

const seeds = ['#6750a4', '#b3261e', '#006a6a', '#386a20', '#7d5260', '#0061a4', '#8b5000', '#5b5f71'];

const label = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, ' ');

function Choice<K extends keyof SiteTheme>({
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
      <ChipSet label={title}>
        {options.map((o) => (
          <Chip
            key={String(o)}
            variant="filter"
            selected={theme[field] === o}
            icon={icons ? <Icon name={icons[String(o)]} /> : undefined}
            onClick={() => onChange({ ...theme, [field]: o })}
          >
            {label(String(o))}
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
      <Section title="Seed colour">
        <div className="theme-seeds" role="radiogroup" aria-label="Seed colour">
          {seeds.map((s) => (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={theme.seed === s}
              aria-label={s}
              className="theme-seed ydw-state ydw-focus ydw-target"
              style={{ ['--seed' as string]: s }}
              onClick={() => onChange({ ...theme, seed: s })}
            >
              {theme.seed === s && <Icon name="check" />}
            </button>
          ))}
          <label className="theme-seed theme-seed-custom ydw-state ydw-focus-within ydw-target" title="Custom colour">
            <input type="color" value={theme.seed} onChange={(e) => onChange({ ...theme, seed: e.target.value })} aria-label="Custom seed colour" />
            <Icon name="colorize" />
          </label>
        </div>
      </Section>
      <Choice title="Mode" field="mode" options={['system', 'light', 'dark'] as const} theme={theme} onChange={onChange} icons={{ system: 'brightness_auto', light: 'light_mode', dark: 'dark_mode' }} />
      <Choice title="Contrast" field="contrast" options={['standard', 'medium', 'high'] as const} theme={theme} onChange={onChange} />
      <Choice title="Motion" field="motion" options={['expressive', 'standard'] as const} theme={theme} onChange={onChange} />
      <Choice title="Scheme" field="variant" options={schemeVariants} theme={theme} onChange={onChange} />
    </SideSheet>
  );
}
