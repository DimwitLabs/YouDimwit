import { useState, type ReactNode } from 'react';
import { TopAppBar, type AppBarAction, type TopAppBarProps } from '../../lib/components/app-bar/TopAppBar';
import { NavigationRail, NavigationRailItem } from '../../lib/components/navigation-rail/NavigationRail';
import { Frame } from '../examples/Frame';
import './appbars.css';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Fab } from '../../lib/components/fab/Fab';
import { Icon } from '../../lib/components/icon/Icon';
import { useSnackbar } from '../../lib/components/snackbar/Snackbar';
import { List, ListItem } from '../../lib/components/list/List';
import { PhoneStatus } from './PhoneStatus';

const back = <IconButton icon={<Icon name="arrow_back" />} aria-label="Back" />;
const actions = (
  <>
    <IconButton icon={<Icon name="bookmark" filled />} aria-label="Save" />
    <IconButton icon={<Icon name="share" filled />} aria-label="Share" />
  </>
);
const avatar = (
  <span
    aria-label="Account"
    role="img"
    style={{ display: 'grid', placeItems: 'center', width: 32, height: 32, borderRadius: '50%', background: 'var(--md-sys-color-tertiary-container)', color: 'var(--md-sys-color-on-tertiary-container)' }}
    className="ydw-type-label-large"
  >
    A
  </span>
);

const rows: [string, string][] = [
  ['Plain flour', '250 g'],
  ['Caster sugar', '120 g'],
  ['Unsalted butter', '100 g, softened'],
  ['Eggs', '2, at room temperature'],
  ['Whole milk', '150 ml'],
  ['Baking powder', '2 tsp'],
  ['Lemon', 'Zest of one'],
  ['Salt', 'A pinch'],
  ['Blueberries', '200 g'],
  ['Demerara sugar', 'For the top'],
  ['Vanilla extract', '1 tsp'],
  ['Icing sugar', 'To dust'],
];

function Scroller({ label, children, ...bar }: Omit<TopAppBarProps, 'scrollTarget'> & { label: string; children?: ReactNode }) {
  const [el, setEl] = useState<HTMLDivElement | null>(null);
  return (
    <figure className="phone">
      <figcaption className="stage-label">{label}</figcaption>
      <div className="phone-screen">
        <PhoneStatus />
        <div ref={setEl} className="phone-scroll">
        <TopAppBar {...bar} scrollTarget={el} />
        {children && <p className="phone-note">{children}</p>}
        <List aria-label="Ingredients">
          {rows.map(([name, amount]) => (
            <ListItem key={name} headline={name} supporting={amount} leading={<Icon name="nutrition" />} />
          ))}
        </List>
        </div>
      </div>
    </figure>
  );
}

export function AppBarsDemo() {
  const show = useSnackbar();
  return (
    <>
      <p className="lead">
        Search, small, medium flexible and large flexible app bars, with optional subtitles and centred text, shown first on a wide window and then on phones. This page's own title bar is a large flexible one: scroll the page to see it collapse.
      </p>
      <h2>On wider windows</h2>
      <p>
        App bars always span the window or their pane. On wider windows a search bar grows to 312dp, then takes half the space left, and the bar fits up to
        four actions; as the window narrows, actions past the second fold into a More menu. Pass them as <code>actions</code> and the bar does the counting.
        Switch the preview between phone, tablet and full width to watch.
      </p>
      <DesktopSearch />
      <DesktopPane />
      <h2>Search app bar</h2>
      <div className="phone-grid">
      <Scroller
        label="Logo, search bar with an avatar inside, one action outside"
        variant="search"
        title="Search recipes"
        onSearch={() => show('This would open the search view')}
        leading={<IconButton icon={<Icon name="restaurant" filled />} aria-label="Home" />}
        searchTrailing={avatar}
        trailing={<IconButton icon={<Icon name="notifications" filled />} aria-label="Notifications" />}
      >
        Selecting the bar opens the search view. Its container turns a step darker on scroll.
      </Scroller>
      <Scroller label="Centred hint, two actions outside" variant="search" centered title="Search" onSearch={() => show('This would open the search view')} trailing={actions} />

      </div>
      <h2>Small</h2>
      <div className="phone-grid">
      <Scroller label="Leading-aligned" variant="small" title="Ingredients" leading={back} trailing={actions} />
      <Scroller label="Centred with subtitle" variant="small" centered title="Ingredients" subtitle="12 items" leading={back} trailing={actions} />
      <Scroller
        label="One filled action, hides while scrolling down"
        variant="small"
        title="Draft"
        hideOnScroll
        leading={<IconButton icon={<Icon name="close" />} aria-label="Close" />}
        trailing={<IconButton variant="filled" width="wide" icon={<Icon name="send" filled />} aria-label="Send" />}
      >
        Scroll down and the bar slides away; scroll back up and it returns.
      </Scroller>

      </div>
      <h2>Medium flexible</h2>
      <div className="phone-grid">
      <Scroller label="Leading-aligned" variant="medium" title="Ingredients" leading={back} trailing={actions}>
        Flexible bars collapse to the small bar, and the title narrows on its width axis on the way, landing at normal width at both ends.
      </Scroller>
      <Scroller label="With subtitle" variant="medium" title="Ingredients" subtitle="12 items" leading={back} trailing={actions} />
      <Scroller label="Centred, a long title wraps to two lines" variant="medium" centered title="Slow-roasted tomatoes with garlic, thyme and smoked paprika on toasted sourdough" subtitle="Serves four" leading={back} trailing={actions} />

      </div>
      <h2>Large flexible</h2>
      <div className="phone-grid">
      <Scroller label="Leading-aligned" variant="large" title="Ingredients" leading={back} trailing={actions} />
      <Scroller label="With subtitle" variant="large" title="Ingredients" subtitle="12 items, 3 missing" leading={back} trailing={actions} />
      <Scroller label="Centred" variant="large" centered title="Weekend" subtitle="Two recipes saved" leading={back} trailing={actions} />
      </div>
    </>
  );
}

function deskActions(show: (m: string) => void): AppBarAction[] {
  return [
    ['notifications', 'Notifications'],
    ['shopping_cart', 'Shopping list'],
    ['calendar_month', 'Meal plan'],
    ['settings', 'Settings'],
    ['help', 'Help'],
  ].map(([icon, label]) => ({ icon: <Icon name={icon} />, label, onClick: () => show(label) }));
}

const sections = [
  ['home', 'Home'],
  ['menu_book', 'Recipes'],
  ['bookmark', 'Saved'],
  ['person', 'Profile'],
] as const;

function DeskRail({ at, onPick }: { at: string; onPick: (s: string) => void }) {
  return (
    <NavigationRail
      aria-label="Sections"
      className="ex-window-rail"
      header={
        <>
          <IconButton icon={<Icon name="menu" />} aria-label="Menu" />
          <Fab icon={<Icon name="edit" />} aria-label="New recipe" lowered color="tertiary-container" />
        </>
      }
    >
      {sections.map(([icon, label]) => (
        <NavigationRailItem key={label} icon={<Icon name={icon} />} label={label} active={at === label} onClick={() => onPick(label)} />
      ))}
    </NavigationRail>
  );
}

const collections: [string, string, string][] = [
  ['Weeknight', '24 quick recipes', 'timer'],
  ['Baking', '18 recipes', 'bakery_dining'],
  ['Soups', '11 recipes', 'soup_kitchen'],
  ['Salads', '15 recipes', 'eco'],
  ['Breakfast', '9 recipes', 'egg_alt'],
  ['Desserts', '21 recipes', 'icecream'],
  ['Curries', '13 recipes', 'local_fire_department'],
  ['Picnics', '7 recipes', 'outdoor_grill'],
];
const recent: [string, string][] = [
  ['Lemon and blueberry loaf', 'Cooked on Sunday, 1 h 10'],
  ['Roast tomato soup', 'Cooked on Thursday, 45 min'],
  ['Chickpea and spinach curry', 'Cooked last week, 35 min'],
];

function DesktopSearch() {
  const show = useSnackbar();
  const [at, setAt] = useState('Home');
  const [pane, setPane] = useState<HTMLDivElement | null>(null);
  return (
    <Frame title="Search app bar beside a rail" edge>
      <div className="ex-window">
        <DeskRail at={at} onPick={setAt} />
        <div className="ex-window-pane">
          <div ref={setPane} className="ex-window-scroll">
            <TopAppBar
              variant="search"
              title="Search recipes"
              onSearch={() => show('This would open the search view')}
              leading={<Icon name="restaurant" filled className="ab-logo" />}
              searchTrailing={avatar}
              scrollTarget={pane}
              actions={deskActions(show)}
            />
            <h3 className="ab-heading">Collections</h3>
            <div className="ab-tiles">
              {collections.map(([t, s, icon], i) => (
                <div key={t} className={`ab-tile ab-tile-${i % 3}`}>
                  <Icon name={icon} />
                  <span className="ab-tile-title">{t}</span>
                  <span className="ab-tile-sub">{s}</span>
                </div>
              ))}
            </div>
            <h3 className="ab-heading">Cooked recently</h3>
            <List aria-label="Cooked recently">
              {recent.map(([name, when]) => (
                <ListItem key={name} headline={name} supporting={when} leading={<Icon name="history" />} />
              ))}
            </List>
          </div>
        </div>
      </div>
    </Frame>
  );
}

function DesktopPane() {
  const show = useSnackbar();
  const [pane, setPane] = useState<HTMLDivElement | null>(null);
  const [at, setAt] = useState('Recipes');
  return (
    <Frame title="Medium flexible app bar beside a rail" edge>
      <div className="ex-window ab-window-scrolls">
        <DeskRail at={at} onPick={setAt} />
        <div className="ex-window-pane">
          <div ref={setPane} className="ex-window-scroll">
            <TopAppBar variant="medium" title="Lemon and blueberry loaf" subtitle="12 ingredients, serves 8" leading={back} scrollTarget={pane} actions={deskActions(show)} />
            <List aria-label="Ingredients">
              {rows.map(([name, amount]) => (
                <ListItem key={name} headline={name} supporting={amount} leading={<Icon name="nutrition" />} />
              ))}
            </List>
          </div>
        </div>
      </div>
    </Frame>
  );
}
