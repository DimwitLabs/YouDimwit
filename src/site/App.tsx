import { useEffect, useState, type ReactNode } from 'react';
import { ThemeProvider, type ThemeMode } from '../lib/theme/ThemeProvider';
import { schemeVariants, type ContrastLevel, type SchemeVariant } from '../lib/tokens/color';
import type { MotionSchemeName } from '../lib/motion/tokens';
import { Icon } from '../lib/components/icon/Icon';
import { IconButton } from '../lib/components/icon-button/IconButton';
import { NavigationRail, NavigationRailItem, NavigationRailSection } from '../lib/components/navigation-rail/NavigationRail';
import { TopAppBar } from '../lib/components/app-bar/TopAppBar';
import { components, foundations, m3Url, type Entry } from './registry';
import { href, useRoute } from './router';
import { demos } from './demos';
import { foundationPages } from './pages/foundations';
import { Coverage } from './pages/Coverage';
import { Home } from './pages/Home';
import { EntryIndex } from './pages/EntryIndex';
import { ThemeSheet } from './ThemeSheet';
import { SiteSearch } from './SiteSearch';
import { breakpointFor } from '../lib/tokens/static';
import { SnackbarHost } from '../lib/components/snackbar/Snackbar';

export interface SiteTheme {
  seed: string;
  mode: ThemeMode;
  variant: SchemeVariant;
  contrast: ContrastLevel;
  motion: MotionSchemeName;
}

type WindowClass = 'compact' | 'medium' | 'expanded';

function useWindowClass(): WindowClass {
  const read = (): WindowClass => {
    const b = breakpointFor(innerWidth);
    return b === 'compact' ? 'compact' : b === 'medium' || b === 'expanded' ? 'medium' : 'expanded';
  };
  const [c, setC] = useState(read);
  useEffect(() => {
    const on = () => setC(read());
    addEventListener('resize', on);
    return () => removeEventListener('resize', on);
  }, []);
  return c;
}

const builtComponents = components.filter((c) => c.status === 'built').sort((a, b) => a.name.localeCompare(b.name));

const destinations = [
  { route: 'home', label: 'Overview', icon: 'home' },
  { route: 'foundations', label: 'Foundations', icon: 'palette' },
  { route: 'components', label: 'Components', icon: 'widgets' },
  { route: 'coverage', label: 'Coverage', icon: 'checklist' },
];

function destinationOf(route: string): string {
  if (foundations.some((f) => f.id === route)) return 'foundations';
  if (components.some((c) => c.id === route)) return 'components';
  return route;
}

const THEME_KEY = 'ydw-site-theme';
const defaultTheme: SiteTheme = { seed: '#6750a4', mode: 'system', variant: 'tonal-spot', contrast: 'standard', motion: 'expressive' };

/** Restores the viewer's last theme; storage can be missing or blocked in a sandboxed frame, so any failure falls back to the default. */
function loadTheme(): SiteTheme {
  try {
    const saved = JSON.parse(localStorage.getItem(THEME_KEY) ?? 'null') as Partial<SiteTheme> | null;
    if (!saved) return defaultTheme;
    return {
      seed: /^#[0-9a-f]{6}$/i.test(saved.seed ?? '') ? saved.seed! : defaultTheme.seed,
      mode: (['system', 'light', 'dark'] as const).find((m) => m === saved.mode) ?? defaultTheme.mode,
      variant: schemeVariants.find((v) => v === saved.variant) ?? defaultTheme.variant,
      contrast: (['standard', 'medium', 'high'] as const).find((c) => c === saved.contrast) ?? defaultTheme.contrast,
      motion: (['expressive', 'standard'] as const).find((m) => m === saved.motion) ?? defaultTheme.motion,
    };
  } catch {
    return defaultTheme;
  }
}

export function App() {
  const route = useRoute();
  const windowClass = useWindowClass();
  const [theme, setTheme] = useState<SiteTheme>(loadTheme);
  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, JSON.stringify(theme));
    } catch {
      return;
    }
  }, [theme]);
  const [railExpanded, setRailExpanded] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [pane, setPane] = useState<HTMLDivElement | null>(null);
  const scroller = windowClass === 'compact' ? null : pane;

  useEffect(() => {
    setModalOpen(false);
    (scroller ?? window).scrollTo(0, 0);
  }, [route]);

  const page = resolve(route);
  const current = destinationOf(route);
  const standardExpanded = windowClass === 'expanded' && railExpanded;

  const fullList = (
    <>
      <NavigationRailItem href={href('home')} icon={<Icon name="home" />} label="Overview" active={route === 'home'} />
      <NavigationRailItem href={href('coverage')} icon={<Icon name="checklist" />} label="Coverage" active={route === 'coverage'} />
      <NavigationRailSection label="Foundations">
        {foundations.map((e) => (
          <NavigationRailItem key={e.id} href={href(e.id)} icon={<Icon name={e.icon} />} label={e.name} active={route === e.id} />
        ))}
      </NavigationRailSection>
      <NavigationRailSection label="Components">
        {builtComponents.map((e) => (
          <NavigationRailItem key={e.id} href={href(e.id)} icon={<Icon name={e.icon} />} label={e.name} active={route === e.id} />
        ))}
      </NavigationRailSection>
    </>
  );

  const topLevel = destinations.map((d) => (
    <NavigationRailItem key={d.route} href={href(d.route)} icon={<Icon name={d.icon} />} label={d.label} active={current === d.route} />
  ));

  const menuButton = (expanded: boolean, onClick: () => void) => (
    <IconButton icon={<Icon name={expanded ? 'menu_open' : 'menu'} />} aria-label={expanded ? 'Collapse navigation' : 'Expand navigation'} aria-expanded={expanded} onClick={onClick} />
  );

  return (
    <ThemeProvider global {...theme}>
      <SnackbarHost>
      <div className="site" data-window={windowClass}>
        {windowClass !== 'compact' && (
          <NavigationRail
            aria-label="Pages"
            expanded={standardExpanded}
            className="site-rail"
            header={menuButton(standardExpanded, () => (windowClass === 'expanded' ? setRailExpanded((e) => !e) : setModalOpen(true)))}
          >
            {standardExpanded ? fullList : topLevel}
          </NavigationRail>
        )}
        <NavigationRail aria-label="Pages" modal open={modalOpen} onClose={() => setModalOpen(false)} header={menuButton(true, () => setModalOpen(false))}>
          {fullList}
        </NavigationRail>
        <div className="site-body" ref={setPane}>
          <TopAppBar
            variant="large"
            title={page.title}
            scrollTarget={scroller}
            leading={windowClass === 'compact' ? menuButton(false, () => setModalOpen(true)) : undefined}
            trailing={
              <>
                <SiteSearch compact={windowClass === 'compact'} />
                {page.entry && (
                  <IconButton icon={<Icon name="open_in_new" />} aria-label={`${page.entry.name} on m3.material.io`} title="M3 spec" href={m3Url(page.entry)} target="_blank" rel="noreferrer" />
                )}
                <IconButton icon={<Icon name="format_paint" />} aria-label="Theme" title="Theme" onClick={() => setThemeOpen(true)} />
              </>
            }
          />
          <main className="site-main">{page.render(theme)}</main>
        </div>
        <ThemeSheet open={themeOpen} onClose={() => setThemeOpen(false)} theme={theme} onChange={setTheme} />
      </div>
      </SnackbarHost>
    </ThemeProvider>
  );
}

interface ResolvedPage {
  title: string;
  entry?: Entry;
  render: (theme: SiteTheme) => ReactNode;
}

function resolve(route: string): ResolvedPage {
  if (route === 'home') return { title: 'YouDimwit', render: () => <Home /> };
  if (route === 'coverage') return { title: 'Coverage', render: () => <Coverage /> };
  if (route === 'foundations') return { title: 'Foundations', render: () => <EntryIndex entries={foundations} /> };
  if (route === 'components') return { title: 'Components', render: () => <EntryIndex entries={builtComponents} /> };
  const foundation = foundations.find((f) => f.id === route);
  if (foundation) {
    const F = foundationPages[foundation.id];
    return { title: foundation.name, entry: foundation, render: (theme) => <F theme={theme} /> };
  }
  const entry = components.find((c) => c.id === route);
  if (entry && demos[entry.id]) {
    const D = demos[entry.id];
    return { title: entry.name, entry, render: () => <D /> };
  }
  return {
    title: 'Not found',
    render: () => (
      <p>
        No page called <code>{route}</code>. <a href={href('coverage')}>See everything that exists.</a>
      </p>
    ),
  };
}
