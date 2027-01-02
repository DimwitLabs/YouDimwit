import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import { ThemeProvider, type ThemeMode } from '../lib/theme/ThemeProvider';
import { schemeVariants, type ContrastLevel, type SchemeVariant } from '../lib/tokens/color';
import { animateSpring, type SpringAnimation } from '../lib/motion/animate';
import { motionSchemes, type MotionSchemeName } from '../lib/motion/tokens';
import { Icon } from '../lib/components/icon/Icon';
import { IconButton } from '../lib/components/icon-button/IconButton';
import { NavigationRail, NavigationRailItem } from '../lib/components/navigation-rail/NavigationRail';
import { TopAppBar } from '../lib/components/app-bar/TopAppBar';
import { components, extras, fixedPages, foundations, m3Url, type Entry } from './registry';
import { href, useRoute } from './router';
import { demos } from './demos';
import { foundationPages } from './pages/foundations';
import { Coverage } from './pages/Coverage';
import { Fitted } from './demos/Fitted';
import { GetStarted } from './pages/GetStarted';
import { MoveAnApp } from './pages/MoveAnApp';
import { Agents } from './pages/Agents';
import { Credits } from './pages/Credits';
import { Releases } from './pages/Releases';
import { Home } from './pages/Home';
import { ComponentIndex, EntryIndex, groupOf } from './pages/EntryIndex';
import { ShapeBadge } from '../lib/components/shape-badge/ShapeBadge';
import { Logo } from './Logo';
import { ThemeSheet } from './ThemeSheet';
import { SiteSearch } from './SiteSearch';
import { breakpointFor } from '../lib/tokens/static';
import { SnackbarHost } from '../lib/components/snackbar/Snackbar';
import { Card } from '../lib/components/card/Card';
import { Chip } from '../lib/components/chip/Chip';
import { examples } from './examples';
import { BeyondIndex } from './pages/Beyond';
import { usage } from './usage';
import { Usage } from './CodeBlocks';
import { version } from '../../package.json';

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
  { route: 'get-started', label: 'Get started', icon: 'rocket_launch' },
  { route: 'agents', label: 'Agents', icon: 'robot_2' },
  { route: 'foundations', label: 'Foundations', icon: 'palette' },
  { route: 'components', label: 'Components', icon: 'widgets' },
  { route: 'examples', label: 'Examples', icon: 'auto_awesome_mosaic' },
  { route: 'coverage', label: 'Coverage', icon: 'checklist' },
];

function destinationOf(route: string): string {
  if (foundations.some((f) => f.id === route)) return 'foundations';
  if (components.some((c) => c.id === route)) return 'components';
  if (examples.some((x) => x.id === route)) return 'examples';
  if (route === 'beyond' || extras.some((x) => x.id === route)) return 'components';
  return route;
}

const repo = 'https://github.com/DimwitLabs/YouDimwit';
const githubMark = (
  <svg viewBox="0 0 16 16" width="22" height="22" fill="currentColor" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
  </svg>
);

const footerLinks: [heading: string, links: [label: string, to: string][]][] = [
  ['Docs', [['Get started', href('get-started')], ['Move an app', href('move-an-app')], ['Agents', href('agents')], ['Foundations', href('foundations')], ['Components', href('components')]]],
  ['Project', [['GitHub', repo], ['npm', 'https://www.npmjs.com/package/@dimwitlabs/youdimwit'], ['Releases', href('releases')], ['Credits', href('credits')]]],
  ['Elsewhere', [['Dimwit Labs', 'https://dimwit.me'], ['Dimwittery', 'https://dimwit.me/dimwittery'], ['Ebenezer', 'https://github.com/DimwitLabs/Ebenezer'], ['Parcourse', 'https://parcourse.study']]],
];

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-brand">
        <Logo className="site-footer-logo" />
        <div>
          <p className="site-footer-name">
            You<strong>Dimwit</strong>
          </p>
          <p>Material 3 Expressive in React</p>
        </div>
      </div>
      <nav className="site-footer-links" aria-label="Site">
        {footerLinks.map(([heading, links]) => (
          <div key={heading}>
            <h2>{heading}</h2>
            <ul>
              {links.map(([label, to]) => (
                <li key={label}>
                  <a className="ydw-focus" href={to}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <p className="site-footer-pledge">
        Made with love and labour, and backed by the{' '}
        <a className="ydw-focus" href="https://dimwit.me/pledge">
          Dimwit Pledge
        </a>
      </p>
    </footer>
  );
}

const siteTitle = 'YouDimwit | Material 3 Expressive in React';
const THEME_KEY = 'ydw-site-theme';
const THEME_TRIED_KEY = 'ydw-theme-tried';
// A step brighter than Dimwit's navy ink; fidelity keeps it as the primary container, where tonal spot would grey it to slate.
export const defaultTheme: SiteTheme = { seed: '#2456b8', mode: 'system', variant: 'fidelity', contrast: 'standard', motion: 'expressive' };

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
  // The theme button nudges until the sheet has been opened once, on this browser.
  const [themeTried, setThemeTried] = useState(() => {
    try {
      return localStorage.getItem(THEME_TRIED_KEY) === '1';
    } catch {
      return true;
    }
  });
  const openTheme = () => {
    setThemeOpen(true);
    setThemeTried(true);
    try {
      localStorage.setItem(THEME_TRIED_KEY, '1');
    } catch {
      return;
    }
  };
  const themeButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const icon = themeButton.current?.querySelector<HTMLElement>('.ydw-icon');
    if (themeTried || !icon) return;
    let anim: SpringAnimation | undefined;
    const timers: number[] = [];
    // Three flicks, left, right, left: each starts the spring with a velocity and lets it settle, so the wiggle follows the motion scheme.
    const flick = (velocity: number) => {
      const from = anim?.value ?? 0;
      anim?.stop();
      anim = animateSpring(motionSchemes[theme.motion].defaultSpatial, { from, to: 0, velocity, onUpdate: (v) => (icon.style.rotate = `${v}deg`) });
    };
    const wiggle = () => {
      timers.length = 0;
      flick(-1400);
      timers.push(window.setTimeout(() => flick(1800), 170), window.setTimeout(() => flick(-1200), 340));
    };
    const interval = setInterval(wiggle, 2600);
    return () => {
      clearInterval(interval);
      timers.forEach(clearTimeout);
      anim?.stop();
      icon.style.rotate = '';
    };
  }, [themeTried, theme.motion]);
  const [pane, setPane] = useState<HTMLDivElement | null>(null);
  const scroller = windowClass === 'compact' ? null : pane;
  // Keys the page, so the version tag opens its release again from the Releases page itself.
  const [tagPresses, setTagPresses] = useState(0);

  useEffect(() => {
    setModalOpen(false);
    (scroller ?? window).scrollTo(0, 0);
  }, [route, tagPresses]);

  const page = resolve(route);
  useEffect(() => {
    document.title = route === 'home' ? siteTitle : `${page.title} | YouDimwit`;
  }, [route, page.title]);
  const current = destinationOf(route);
  const [header, setHeader] = useState<HTMLElement | null>(null);
  const [titleInBar, setTitleInBar] = useState(false);
  useEffect(() => {
    if (!header) return;
    const io = new IntersectionObserver(([e]) => setTitleInBar(!e.isIntersecting), { root: scroller, rootMargin: '-64px 0px 0px 0px' });
    io.observe(header);
    return () => io.disconnect();
  }, [header, scroller]);
  const standardExpanded = windowClass === 'expanded' && railExpanded;

  const sections = [
    { label: 'Foundations', items: foundations },
    { label: 'Components', items: builtComponents },
    { label: 'Beyond M3', items: [{ id: 'beyond', icon: 'explore', name: 'What and why' }, ...extras] },
    { label: 'Examples', items: examples },
  ];
  const routeSection = sections.find((sec) => sec.items.some((e) => e.id === route))?.label;
  // One group open at a time; it follows the page, and stays where the reader left it on pages outside every group.
  const [openSection, setOpenSection] = useState(routeSection);
  useEffect(() => {
    if (routeSection) setOpenSection(routeSection);
  }, [routeSection]);

  const fullList = (
    <>
      <NavigationRailItem href={href('home')} icon={<Icon name="home" />} label="Overview" active={route === 'home'} />
      <NavigationRailItem href={href('get-started')} icon={<Icon name="rocket_launch" />} label="Get started" active={route === 'get-started'} />
      <NavigationRailItem href={href('move-an-app')} icon={<Icon name="move_up" />} label="Move an app" active={route === 'move-an-app'} />
      <NavigationRailItem href={href('agents')} icon={<Icon name="robot_2" />} label="Agents" active={route === 'agents'} />
      <NavigationRailItem href={href('coverage')} icon={<Icon name="checklist" />} label="Coverage" active={route === 'coverage'} />
      {sections.map((sec) => (
        <details
          key={sec.label}
          className="site-rail-group"
          open={openSection === sec.label}
          onToggle={(e) => {
            const open = e.currentTarget.open;
            setOpenSection((cur) => (open ? sec.label : cur === sec.label ? undefined : cur));
          }}
        >
          <summary className="ydw-rail-section-label site-rail-summary ydw-state ydw-focus" data-current={sec.label === routeSection || undefined}>
            {sec.label}
            <Icon name="expand_more" />
          </summary>
          {sec.items.map((e) => (
            <NavigationRailItem key={e.id} href={href(e.id)} icon={<Icon name={e.icon} />} label={e.name} active={route === e.id} />
          ))}
        </details>
      ))}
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
            className={titleInBar ? 'site-bar site-bar-titled' : 'site-bar'}
            title={page.title}
            scrollTarget={scroller}
            leading={windowClass === 'compact' ? menuButton(false, () => setModalOpen(true)) : undefined}
            trailing={
              <>
                <SiteSearch compact={windowClass === 'compact'} />
                {windowClass !== 'compact' && (
                  <Chip className="site-version" icon={<Icon name="sell" />} title="Release notes" href={href('releases')} onClick={() => route === 'releases' && setTagPresses((n) => n + 1)}>
                    v{version}
                  </Chip>
                )}
                <IconButton href={repo} icon={githubMark} aria-label="YouDimwit on GitHub" title="GitHub" />
                <IconButton ref={themeButton} icon={<Icon name="format_paint" />} aria-label="Theme" title="Theme" onClick={openTheme} />
              </>
            }
          />
          <main className="site-main">
            <header className="page-header" ref={setHeader}>
              <span className="page-overline">{page.overline}</span>
              <p className="page-title" aria-hidden="true">
                {route === 'home' ? (
                  <>
                    <Logo className="page-logo" />
                    <span>
                      You<strong>Dimwit</strong>
                    </span>
                  </>
                ) : (
                  page.title
                )}
              </p>
            </header>
            {page.entry && <PageFacts entry={page.entry} onTheme={openTheme} />}
            <div className="page-content ydw-prose">
              <Fragment key={tagPresses}>{page.render(theme)}</Fragment>
              {usage[route] && <Usage snippets={usage[route]} />}
            </div>
            {page.entry && <Neighbours entry={page.entry} />}
          </main>
          <SiteFooter />
        </div>
        <ThemeSheet open={themeOpen} onClose={() => setThemeOpen(false)} theme={theme} onChange={setTheme} />
      </div>
      </SnackbarHost>
    </ThemeProvider>
  );
}

function PageFacts({ entry, onTheme }: { entry: Entry; onTheme(): void }) {
  const foundation = foundations.includes(entry);
  const group = groupOf(entry.id);
  const replacement = entry.replacedBy && components.find((c) => c.id === entry.replacedBy);
  return (
    <aside className="page-facts" aria-label="About this page">
      <div className="page-facts-id">
        <ShapeBadge shape={group.shape} icon={entry.icon} size={56} tone="strong" className="page-facts-badge" />
        <p className="page-facts-name">{entry.name}</p>
      </div>
      <ul className="page-facts-list">
        <li>
          <Icon name={group.icon} />
          <span>
            <span className="page-facts-key">{foundation ? 'Kind' : 'Category'}</span>
            {foundation ? 'Foundation' : group.name}
          </span>
        </li>
        <li>
          <Icon name={replacement ? 'swap_horiz' : 'check_circle'} />
          <span>
            <span className="page-facts-key">Status</span>
            {replacement ? (
              <>
                Replaced by <a href={href(replacement.id)}>{replacement.name}</a>
              </>
            ) : foundation ? (
              'Built'
            ) : (
              'Built, every variant'
            )}
          </span>
        </li>
        {!foundation && (
          <li>
            <Icon name="data_object" />
            <span>
              <span className="page-facts-key">Values from</span>
              Compose Material 3 tokens
            </span>
          </li>
        )}
      </ul>
      <div className="page-facts-actions">
        <a className="action-row ydw-state ydw-focus" href={m3Url(entry)} target="_blank" rel="noreferrer">
          <Icon name="menu_book" />
          <span>Spec on m3.material.io</span>
          <Icon name="open_in_new" />
        </a>
        <button type="button" className="action-row page-facts-theme ydw-state ydw-focus" onClick={onTheme}>
          <Icon name="format_paint" />
          <span>Try another theme</span>
          <Icon name="arrow_forward" />
        </button>
      </div>
    </aside>
  );
}

function Neighbours({ entry }: { entry: Entry }) {
  const list = foundations.includes(entry) ? foundations : builtComponents;
  const i = list.indexOf(entry);
  const prev = list[i - 1];
  const next = list[i + 1];
  return (
    <nav className="neighbours" aria-label="Neighbouring pages">
      {prev && (
        <a className="neighbour ydw-state ydw-focus" href={href(prev.id)}>
          <Icon name="arrow_back" />
          <span>
            <span className="neighbour-label">Previous</span>
            {prev.name}
          </span>
        </a>
      )}
      {next && (
        <a className="neighbour neighbour-next ydw-state ydw-focus" href={href(next.id)}>
          <span>
            <span className="neighbour-label">Next</span>
            {next.name}
          </span>
          <Icon name="arrow_forward" />
        </a>
      )}
    </nav>
  );
}

const fixedTitle: Record<string, string> = Object.fromEntries(fixedPages);

interface ResolvedPage {
  title: string;
  overline: string;
  entry?: Entry;
  render: (theme: SiteTheme) => ReactNode;
}

function resolve(route: string): ResolvedPage {
  if (route === 'home') return { title: 'YouDimwit', overline: 'Material 3 Expressive in React', render: () => <Home /> };
  if (route === 'move-an-app') return { title: fixedTitle[route], overline: 'From your own styles', render: () => <MoveAnApp /> };
  if (route === 'get-started') return { title: fixedTitle[route], overline: 'Install and set up', render: () => <GetStarted /> };
  if (route === 'agents') return { title: fixedTitle[route], overline: 'The you-dimwit skill', render: () => <Agents /> };
  if (route === 'releases') return { title: fixedTitle[route], overline: `Now at ${version}`, render: () => <Releases /> };
  if (route === 'credits') return { title: fixedTitle[route], overline: 'With thanks', render: () => <Credits /> };
  if (route === 'coverage') return { title: fixedTitle[route], overline: 'Against the spec', render: () => <Coverage /> };
  if (route === 'foundations') {
    return {
      title: fixedTitle[route],
      overline: `${foundations.length} foundations`,
      render: () => (
        <>
          <p className="lead">The system under every component: colour roles, type, shape, elevation, motion springs, layout and interaction states.</p>
          <EntryIndex entries={foundations} shape="cookie12Sided" />
        </>
      ),
    };
  }
  if (route === 'components') {
    return {
      title: fixedTitle[route],
      overline: `${builtComponents.length} components`,
      render: () => (
        <>
          <p className="lead">Grouped as m3.material.io groups them. Each category grows its own scheme from your seed, turned round the colour wheel.</p>
          <ComponentIndex entries={builtComponents} />
          <p>
            Components M3 does not publish, adapted from two apps, are in <a href={href('beyond')}>Beyond M3</a>.
          </p>
        </>
      ),
    };
  }
  if (route === 'examples') {
    return {
      title: fixedTitle[route],
      overline: `${examples.length} patterns`,
      render: () => (
        <>
          <p className="lead">Reusable patterns built from the library, each live in a preview frame you can resize and switch to dark, with the steps and code to build it yourself.</p>
          <div className="entry-grid">
            {examples.map((x) => (
              <Card key={x.id} variant="filled" href={href(x.id)} className="entry-card">
                <ShapeBadge shape="flower" icon={x.icon} />
                <span className="entry-name">{x.name}</span>
                <span className="entry-note">{x.summary}</span>
              </Card>
            ))}
          </div>
        </>
      ),
    };
  }
  if (route === 'beyond') return { title: fixedTitle[route], overline: `${extras.length} components`, render: () => <BeyondIndex /> };
  const extra = extras.find((x) => x.id === route);
  if (extra && demos[extra.id]) {
    const D = demos[extra.id];
    return { title: extra.name, overline: 'Beyond M3', render: () => <><D /><Fitted id={route} /></> };
  }
  const example = examples.find((x) => x.id === route);
  if (example) {
    const P = example.Page;
    return { title: example.name, overline: 'Example', render: () => <P /> };
  }
  const foundation = foundations.find((f) => f.id === route);
  if (foundation) {
    const F = foundationPages[foundation.id];
    return { title: foundation.name, overline: 'Foundation', entry: foundation, render: (theme) => <><F theme={theme} /><Fitted id={route} /></> };
  }
  const entry = components.find((c) => c.id === route);
  if (entry && demos[entry.id]) {
    const D = demos[entry.id];
    return { title: entry.name, overline: groupOf(entry.id).name, entry, render: () => <><D /><Fitted id={route} /></> };
  }
  return {
    title: 'Not found',
    overline: 'Error',
    render: () => (
      <p>
        No page called <code>{route}</code>. <a href={href('coverage')}>See everything that exists.</a>
      </p>
    ),
  };
}
