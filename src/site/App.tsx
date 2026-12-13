import { useState, type ReactNode } from 'react';
import { ThemeProvider, type ThemeMode } from '../lib/theme/ThemeProvider';
import { schemeVariants, type ContrastLevel, type SchemeVariant } from '../lib/tokens/color';
import type { MotionSchemeName } from '../lib/motion/tokens';
import { Icon } from '../lib/components/icon/Icon';
import { components, foundations, m3Url, type Entry } from './registry';
import { href, useRoute } from './router';
import { demos } from './demos';
import { foundationPages } from './pages/foundations';
import { Coverage } from './pages/Coverage';
import { Home } from './pages/Home';

const seeds = ['#6750a4', '#b3261e', '#006a6a', '#386a20', '#7d5260', '#0061a4', '#8b5000', '#5b5f71'];

export interface SiteTheme {
  seed: string;
  mode: ThemeMode;
  variant: SchemeVariant;
  contrast: ContrastLevel;
  motion: MotionSchemeName;
}

export function App() {
  const route = useRoute();
  const [theme, setTheme] = useState<SiteTheme>({
    seed: seeds[0],
    mode: 'system',
    variant: 'tonal-spot',
    contrast: 'standard',
    motion: 'expressive',
  });
  const set = <K extends keyof SiteTheme>(k: K) => (v: SiteTheme[K]) => setTheme((t) => ({ ...t, [k]: v }));
  const [navOpen, setNavOpen] = useState(false);

  return (
    <ThemeProvider global {...theme}>
      <div className="site">
        <header className="site-top">
          <button className="site-menu ydw-state ydw-focus" aria-label="Show navigation" aria-expanded={navOpen} onClick={() => setNavOpen((o) => !o)}>
            <Icon name="menu" />
          </button>
          <a className="site-brand ydw-focus" href={href('home')}>
            YouDimwit
          </a>
          <div className="site-controls">
            <div className="site-seeds" role="radiogroup" aria-label="Seed colour">
              {seeds.map((s) => (
                <button
                  key={s}
                  role="radio"
                  aria-checked={theme.seed === s}
                  aria-label={s}
                  className="site-seed ydw-focus"
                  style={{ background: s }}
                  onClick={() => set('seed')(s)}
                />
              ))}
              <label className="site-seed site-seed-custom ydw-focus-within" title="Custom seed">
                <input type="color" value={theme.seed} onChange={(e) => set('seed')(e.target.value)} aria-label="Custom seed colour" />
                <Icon name="colorize" size={18} />
              </label>
            </div>
            <Select label="Scheme" value={theme.variant} options={schemeVariants} onChange={set('variant')} />
            <Select label="Contrast" value={theme.contrast} options={['standard', 'medium', 'high'] as const} onChange={set('contrast')} />
            <Select label="Motion" value={theme.motion} options={['expressive', 'standard'] as const} onChange={set('motion')} />
            <Select label="Mode" value={theme.mode} options={['system', 'light', 'dark'] as const} onChange={set('mode')} />
          </div>
        </header>
        <nav className="site-nav" data-open={navOpen || undefined} aria-label="Pages" onClick={() => setNavOpen(false)}>
          <NavLink route="home" current={route}>Overview</NavLink>
          <NavLink route="coverage" current={route}>Coverage</NavLink>
          <h2>Foundations</h2>
          {foundations.map((e) => (
            <NavLink key={e.id} route={e.id} current={route}>{e.name}</NavLink>
          ))}
          <h2>Components</h2>
          {components
            .filter((e) => e.status === 'built')
            .sort((a, b) => a.name.localeCompare(b.name))
            .map((e) => (
              <NavLink key={e.id} route={e.id} current={route}>{e.name}</NavLink>
            ))}
        </nav>
        <main className="site-main" key={route}>
          <Page route={route} theme={theme} />
        </main>
      </div>
    </ThemeProvider>
  );
}

function NavLink({ route, current, children }: { route: string; current: string; children: ReactNode }) {
  return (
    <a href={href(route)} className="site-nav-link ydw-state ydw-focus" aria-current={route === current ? 'page' : undefined}>
      {children}
    </a>
  );
}

function Select<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: readonly T[]; onChange(v: T): void }) {
  return (
    <label className="site-select">
      <span>{label}</span>
      <select className="ydw-focus" value={value} onChange={(e) => onChange(e.target.value as T)}>
        {options.map((o) => (
          <option key={o} value={o}>{o.replace(/-/g, ' ')}</option>
        ))}
      </select>
    </label>
  );
}

function Page({ route, theme }: { route: string; theme: SiteTheme }) {
  if (route === 'home') return <Home />;
  if (route === 'coverage') return <Coverage />;
  const foundation = foundations.find((f) => f.id === route);
  if (foundation) {
    const F = foundationPages[foundation.id];
    return (
      <PageFrame entry={foundation}>
        <F theme={theme} />
      </PageFrame>
    );
  }
  const entry = components.find((c) => c.id === route);
  if (entry && demos[entry.id]) {
    const D = demos[entry.id];
    return (
      <PageFrame entry={entry}>
        <D />
      </PageFrame>
    );
  }
  return (
    <div className="page">
      <h1>Not found</h1>
      <p>
        No page called <code>{route}</code>. <a href={href('coverage')}>See everything that exists.</a>
      </p>
    </div>
  );
}

function PageFrame({ entry, children }: { entry: Entry; children: ReactNode }) {
  return (
    <article className="page">
      <header className="page-head">
        <h1>{entry.name}</h1>
        <a className="page-m3 ydw-state ydw-focus" href={m3Url(entry)} target="_blank" rel="noreferrer">
          M3 spec <Icon name="open_in_new" size={18} />
        </a>
      </header>
      {children}
    </article>
  );
}
