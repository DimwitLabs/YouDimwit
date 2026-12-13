import { useState, type ReactNode } from 'react';
import { TopAppBar, type TopAppBarProps } from '../../lib/components/app-bar/TopAppBar';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Icon } from '../../lib/components/icon/Icon';
import { useSnackbar } from '../../lib/components/snackbar/Snackbar';
import { List, ListItem } from '../../lib/components/list/List';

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
        <div className="phone-status" aria-hidden="true">
          <span>9:41</span>
          <span className="phone-status-icons">
            <Icon name="signal_cellular_alt" size={16} />
            <Icon name="wifi" size={16} />
            <Icon name="battery_full" size={16} />
          </span>
        </div>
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
        Search, small, medium flexible and large flexible app bars, with optional subtitles and centred text. This page's own title bar is a large flexible one: scroll the page to see it collapse.
      </p>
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
