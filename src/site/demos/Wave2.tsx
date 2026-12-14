import { DotGrid } from '../../lib/components/dot-grid/DotGrid';
import { useMemo, useState, type ReactNode } from 'react';
import { NavigationBar, NavigationBarItem } from '../../lib/components/navigation-bar/NavigationBar';
import { NavigationRail, NavigationRailItem } from '../../lib/components/navigation-rail/NavigationRail';
import { Frame } from '../examples/Frame';
import { Tabs, TabPanel, type TabItem } from '../../lib/components/tabs/Tabs';
import { ButtonGroup } from '../../lib/components/button-group/ButtonGroup';
import { Button, type ButtonSize } from '../../lib/components/button/Button';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { SplitButton } from '../../lib/components/split-button/SplitButton';
import { Menu, MenuItem } from '../../lib/components/menu/Menu';
import { Toolbar } from '../../lib/components/toolbar/Toolbar';
import { Fab, type FabColor, type FabSize } from '../../lib/components/fab/Fab';
import { FabMenu } from '../../lib/components/fab-menu/FabMenu';
import { BottomSheet } from '../../lib/components/bottom-sheet/BottomSheet';
import { Search, type SearchResult } from '../../lib/components/search/Search';
import { List, ListItem } from '../../lib/components/list/List';
import { Badge } from '../../lib/components/badge/Badge';
import { Icon } from '../../lib/components/icon/Icon';
import { Switch } from '../../lib/components/switch/Switch';
import { atLeast, useBreakpoint } from '../../lib/internal/breakpoint';
import { useSnackbar } from '../../lib/components/snackbar/Snackbar';
import { TopAppBar, type TopAppBarProps } from '../../lib/components/app-bar/TopAppBar';
import { Chip, ChipSet } from '../../lib/components/chip/Chip';
import { PhoneStatus } from './PhoneStatus';
import { href } from '../router';
import './wave2.css';

const sizes: ButtonSize[] = ['xs', 's', 'm', 'l', 'xl'];
const sizeNames: Record<ButtonSize, string> = { xs: 'Extra small', s: 'Small', m: 'Medium', l: 'Large', xl: 'Extra large' };
const article = [
  'The ferry leaves the harbour at first light, when the water is still flat and the gulls have the quay to themselves.',
  'Most passengers stay below with coffee, but the best seats are on the upper deck, facing back towards the old town as it wakes up.',
  'Twenty minutes out, the island appears: first the lighthouse, then the white houses stacked up the hill behind the port.',
  'There is one road around the island and one bus that follows it, every hour, stopping wherever someone waves.',
  'Walk instead. The coastal path takes about four hours, with a long lunch at the fish restaurant on the far side.',
  'By late afternoon the light turns gold and the last ferry back fills up quickly, so be at the pier early.',
  'On the way home, the town is lit up along the waterfront, and the crossing feels shorter than it did that morning.',
  'Next time, stay the night. The island is quieter after the day visitors leave, and the sunrise is worth the early alarm.',
];
const filler = (n: number) =>
  Array.from({ length: n }, (_, i) => (
    <p key={i} className="w2-para">
      {article[i % article.length]}
    </p>
  ));

function Phone({ label, height, children }: { label?: string; height?: number; children: ReactNode }) {
  return (
    <figure className="phone">
      {label && <figcaption className="stage-label">{label}</figcaption>}
      <div className="phone-screen w2-screen" style={height ? { height } : undefined}>
        <PhoneStatus />
        {children}
      </div>
    </figure>
  );
}

function PhoneBar(props: Omit<TopAppBarProps, 'scrollTarget' | 'variant'>) {
  const [el, setEl] = useState<HTMLElement | null>(null);
  return (
    <>
      <span hidden ref={(n) => setEl(n?.closest('.w2-screen')?.querySelector<HTMLElement>('.phone-scroll') ?? null)} />
      <TopAppBar variant="small" {...props} scrollTarget={el} />
    </>
  );
}

function Rows({ rows }: { rows: [string, string, string?][] }) {
  return (
    <List>
      {rows.map(([icon, headline, supporting]) => (
        <ListItem key={headline} headline={headline} supporting={supporting} leading={<Icon name={icon} />} />
      ))}
    </List>
  );
}

const dests: [string, string, ReactNode?][] = [
  ['home', 'Home'],
  ['explore', 'Explore'],
  ['bookmarks', 'Saved', <Badge key="b" value={4} label="4 new saved items" />],
  ['chat', 'Chat', <Badge key="d" label="Unread chats" />],
  ['person', 'Profile'],
];

const feeds: Record<string, [string, string, string?][]> = {
  Home: [
    ['wb_sunny', 'Good morning', 'Sunny and 18°, three things on today'],
    ['event', 'Design review', '10:30, Room 4B'],
    ['restaurant', 'Lunch with Sam', '12:45, Café Lumen'],
    ['directions_run', 'Evening run', '18:00, 5 km along the river'],
    ['shopping_basket', 'Groceries', 'Six items left on the list'],
    ['local_florist', 'Water the plants', 'Every Thursday'],
  ],
  Explore: [
    ['park', 'Botanical gardens', '1.2 km, open until 19:00'],
    ['museum', 'City museum', '2.4 km, free on Sundays'],
    ['local_cafe', 'Roastery on Quay Street', '600 m, 4.7 stars'],
    ['hiking', 'Ridge trail', '8 km loop, moderate'],
    ['theaters', 'Open-air cinema', 'Tonight at 21:00'],
    ['kayaking', 'Harbour kayaks', 'Hire by the hour'],
  ],
  Saved: [
    ['photo_library', 'Weekend in Porto', '12 places'],
    ['umbrella', 'Rainy-day ideas', '8 places'],
    ['coffee', 'Coffee', '23 places'],
    ['cake', 'Birthday dinner', '4 places'],
    ['forest', 'Day hikes', '9 places'],
    ['menu_book', 'Bookshops', '6 places'],
  ],
  Chat: [
    ['person', 'Ana Silva', 'Sounds good, see you at 7'],
    ['group', 'Climbing crew', 'Leo: who has the rope?'],
    ['person', 'Sam Okafor', 'Sent a photo'],
    ['person', 'Mira Chen', 'Thanks for yesterday!'],
    ['group', 'Flat 3', 'Bins go out tonight'],
    ['person', 'Jonas Berg', 'Call you after work'],
  ],
  Profile: [
    ['manage_accounts', 'Account', 'ana@example.com'],
    ['notifications', 'Notifications', 'Mentions and reminders'],
    ['lock', 'Privacy', 'Location shared with 2 people'],
    ['palette', 'Appearance', 'Follows the system'],
    ['language', 'Language', 'English (UK)'],
    ['help', 'Help and feedback'],
  ],
};

function NavPhone({ count, label }: { count: number; label: string }) {
  const [active, setActive] = useState('Home');
  const [el, setEl] = useState<HTMLDivElement | null>(null);
  return (
    <Phone label={label} height={520}>
      <div ref={setEl} className="phone-scroll">
        <TopAppBar variant="small" title={active} scrollTarget={el} trailing={<IconButton icon={<Icon name="search" />} aria-label="Search" />} />
        <Rows rows={feeds[active]} />
      </div>
      <NavigationBar aria-label={`Main, ${count} destinations`}>
        {dests.slice(0, count).map(([icon, label, badge]) => (
          <NavigationBarItem key={label} icon={<Icon name={icon} />} label={label} active={active === label} onClick={() => setActive(label)} badge={badge} />
        ))}
      </NavigationBar>
    </Phone>
  );
}

function DeskRail({ items, active, onPick, fab, className }: { items: [string, string, ReactNode?][]; active: string; onPick: (label: string) => void; fab: ReactNode; className?: string }) {
  return (
    <NavigationRail
      aria-label="Main"
      className={className ? `ex-window-rail ${className}` : 'ex-window-rail'}
      header={
        <>
          <IconButton icon={<Icon name="menu" />} aria-label="Menu" />
          {fab}
        </>
      }
    >
      {items.map(([icon, label, badge]) => (
        <NavigationRailItem key={label} icon={<Icon name={icon} />} label={label} badge={badge} active={active === label} onClick={() => onPick(label)} />
      ))}
    </NavigationRail>
  );
}

function AdaptiveNav() {
  const [active, setActive] = useState('Home');
  const [el, setEl] = useState<HTMLDivElement | null>(null);
  return (
    <Frame title="Bar, then rail, as the window grows" edge>
      <div className="ex-window nb-window">
        <DeskRail className="nb-rail" items={dests} active={active} onPick={setActive} fab={<Fab icon={<Icon name="edit" />} aria-label="New post" lowered color="tertiary-container" />} />
        <div className="ex-window-pane">
          <div ref={setEl} className="ex-window-scroll">
            <TopAppBar variant="small" title={active} scrollTarget={el} trailing={<IconButton icon={<Icon name="search" />} aria-label="Search" />} />
            <Rows rows={feeds[active]} />
          </div>
          <NavigationBar aria-label="Main, adapts to its width" horizontal="auto" className="nb-bar">
            {dests.map(([icon, label, badge]) => (
              <NavigationBarItem key={label} icon={<Icon name={icon} />} label={label} active={active === label} onClick={() => setActive(label)} badge={badge} />
            ))}
          </NavigationBar>
        </div>
      </div>
    </Frame>
  );
}

export function NavigationBarDemo() {
  const [active, setActive] = useState('Home');
  const [wide, setWide] = useState<HTMLDivElement | null>(null);
  const [scroller, setScroller] = useState<HTMLDivElement | null>(null);
  return (
    <>
      <p className="lead">
        The flexible navigation bar holds three to five top-level destinations along the bottom of compact and medium windows. From the expanded size up, a navigation rail
        takes over.
      </p>
      <h2>Across window sizes</h2>
      <p>
        Below 600px the bar stacks each label under its icon. From 600px it puts the label beside the icon and centres the items; a rail works here too.
        From 840px, use a <a href={href('navigation-rail')}>navigation rail</a> instead. Set <code>horizontal="auto"</code> and the bar picks its item layout from its own width,
        so it also adapts inside a pane. Switch the preview between phone, tablet and full width.
      </p>
      <AdaptiveNav />
      <h2>Vertical items</h2>
      <p>Saved carries a large badge with a count; Chat carries a small dot. Both overlap the icon's top corner, in either item layout.</p>
      <div className="w2-phones">
        <NavPhone count={3} label="3 destinations" />
        <NavPhone count={4} label="4 destinations" />
        <NavPhone count={5} label="5 destinations" />
      </div>
      <h2>Horizontal items</h2>
      <div className="w2-window" style={{ height: 380 }}>
        <div ref={setWide} className="phone-scroll">
          <TopAppBar variant="small" title={active} scrollTarget={wide} trailing={<IconButton icon={<Icon name="search" />} aria-label="Search" />} />
          <Rows rows={feeds[active]} />
        </div>
        <NavigationBar aria-label="Main, horizontal items" horizontal>
          {dests.slice(0, 4).map(([icon, label, badge]) => (
            <NavigationBarItem key={label} icon={<Icon name={icon} />} label={label} active={active === label} onClick={() => setActive(label)} badge={badge} />
          ))}
        </NavigationBar>
      </div>
      <h2>Hide on scroll</h2>
      <div className="w2-phones">
        <Phone label="Scroll down to send the bar away, up to bring it back" height={520}>
          <div ref={setScroller} className="phone-scroll w2-article">
            <h3 className="ydw-type-headline-small">A day on the island</h3>
            {filler(16)}
          </div>
          <div className="w2-dock">
            <NavigationBar aria-label="Main, hides on scroll" hideOnScroll scrollTarget={scroller}>
              {dests.slice(0, 4).map(([icon, label]) => (
                <NavigationBarItem key={label} icon={<Icon name={icon} />} label={label} active={label === 'Explore'} />
              ))}
            </NavigationBar>
          </div>
        </Phone>
      </div>
    </>
  );
}

const tabSet: TabItem[] = [
  { id: 'flights', label: 'Flights', icon: <Icon name="flight" /> },
  { id: 'trips', label: 'Trips', icon: <Icon name="luggage" />, badge: <Badge value={2} label="2 trip updates" /> },
  { id: 'explore', label: 'Explore', icon: <Icon name="explore" /> },
];

const tabRows: Record<string, [string, string, string?][]> = {
  flights: [['flight_takeoff', 'Lisbon to Kyoto', 'Tue 14 May, 1 stop, 17 h 40'], ['flight_takeoff', 'Kyoto to Hanoi', 'Sun 26 May, direct, 5 h 10'], ['flight_land', 'Hanoi to Lisbon', 'Fri 7 Jun, 1 stop, 16 h 05']],
  trips: [['update', 'Gate change', 'Your Kyoto flight now leaves from gate 12'], ['luggage', 'Japan and Vietnam', '14 May to 7 Jun, 3 flights'], ['ac_unit', 'Iceland in winter', 'Planning, 2 ideas saved']],
  explore: [['local_florist', 'Cherry blossom forecast', 'Kyoto peaks in early April'], ['hotel', 'Ryokan stays', 'Traditional inns from ¥18,000'], ['ramen_dining', 'Food tours', 'Nishiki market at dawn']],
  all: [['mail', 'Ana Silva', 'Dinner on Friday?'], ['mail', 'Harbour Bank', 'Your statement is ready'], ['mail', 'Climbing crew', 'New route on the north wall']],
  unread: [['mark_email_unread', 'Ana Silva', 'Dinner on Friday?'], ['mark_email_unread', 'Sam Okafor', 'Photos from the weekend'], ['mark_email_unread', 'Library', 'Your hold is ready']],
  starred: [['star', 'Mira Chen', 'Flat viewing on Saturday'], ['star', 'Airline', 'Your booking is confirmed']],
  music: [['album', 'Low Tide', 'The Harbour Lights'], ['album', 'Signal Fires', 'The Harbour Lights'], ['album', 'Paper Moons', 'Ada Reyes']],
  video: [['movie', 'Making the album', '12 min, new'], ['movie', 'Live at the Pier', '48 min'], ['movie', 'Tour diary', '9 min']],
  radio: [['radio', 'Harbour FM', 'Live now: the morning show'], ['radio', 'Late-night jazz', 'From 22:00'], ['radio', 'Coastal weather', 'Every hour']],
  overview: [['schedule', 'Departs 09:40', 'Terminal 1, boarding from 09:00'], ['airline_seat_recline_normal', 'Seat 14A', 'Window, extra legroom'], ['luggage', '1 checked bag', 'Up to 23 kg']],
  seats: [['event_seat', '14A', 'Window, extra legroom, €24'], ['event_seat', '22C', 'Aisle, €12'], ['event_seat', '31F', 'Window, included']],
  bags: [['work', 'Cabin bag', 'Included, up to 8 kg'], ['luggage', 'Checked bag', '1 included, up to 23 kg'], ['add_circle', 'Add a bag', '€35 each way']],
  prices: [['payments', 'Economy', '€612 return'], ['payments', 'Premium economy', '€1,140 return'], ['payments', 'Business', '€2,980 return']],
  rules: [['sync_alt', 'Changes', 'Free up to 24 hours before'], ['money_off', 'Refunds', 'As travel credit'], ['how_to_reg', 'Check-in', 'Opens 30 hours before']],
};
const cityRows = (city: string): [string, string, string?][] => [['attractions', `Things to do in ${city}`, '24 ideas'], ['hotel', 'Where to stay', 'Neighbourhood guide'], ['directions_transit', 'Getting around', 'Passes and routes']];
const deskCityRows = (city: string): [string, string, string?][] => [
  ...cityRows(city),
  ['restaurant', `Where to eat in ${city}`, 'Markets, cafés and late-night food'],
  ['event', 'This month', 'Festivals, concerts and openings'],
  ['wb_sunny', 'When to go', 'Weather and crowds by month'],
];

function TabsPhone({ idBase, tabs, label, title, ...props }: { idBase: string; tabs: TabItem[]; label: string; title: string; variant?: 'primary' | 'secondary'; scrollable?: boolean; iconOnly?: boolean }) {
  const [value, setValue] = useState(tabs[0].id);
  return (
    <Phone label={label} height={400}>
      <PhoneBar title={title} leading={<IconButton icon={<Icon name="arrow_back" />} aria-label="Back" />} />
      <Tabs idBase={idBase} aria-label={title} tabs={tabs} value={value} onChange={setValue} {...props} />
      <div className="phone-scroll">
        {tabs.map((t) => (
          <TabPanel key={t.id} idBase={idBase} id={t.id} active={value === t.id}>
            <Rows rows={tabRows[t.id] ?? cityRows(t.label)} />
          </TabPanel>
        ))}
      </div>
    </Phone>
  );
}

const cities = ['Lisbon', 'Kyoto', 'Montréal', 'Cape Town', 'Reykjavík', 'Buenos Aires', 'Hanoi', 'Tbilisi'];

const guideCities = [...cities, 'Marrakesh', 'Oaxaca', 'Ljubljana', 'Hobart'];
const travelDests: [string, string][] = [['explore', 'Explore'], ['luggage', 'Trips'], ['bookmarks', 'Saved'], ['account_circle', 'Account']];
const deskTabRows: Record<string, [string, string, string?][]> = {
  general: [['language', 'Language', 'English (UK)'], ['payments', 'Currency', 'Euro, prices rounded'], ['straighten', 'Units', 'Metric, 24-hour clock'], ['flight_takeoff', 'Home airport', 'Lisbon (LIS)'], ['dark_mode', 'Appearance', 'Follows the system']],
  alerts: [['notifications_active', 'Price drops', 'For saved trips, at most once a day'], ['update', 'Gate and time changes', 'Always, as soon as they happen'], ['mail', 'Weekly ideas', 'Sundays at 09:00'], ['do_not_disturb_on', 'Quiet hours', '22:00 to 07:00']],
  privacy: [['location_on', 'Location', 'While using the app'], ['history', 'Search history', 'Kept for 90 days'], ['group', 'Trip sharing', 'Ana and Sam can see Japan and Vietnam'], ['download', 'Your data', 'Download a copy']],
  payment: [['credit_card', 'Visa ending 4821', 'Default, expires 08/28'], ['account_balance_wallet', 'Travel credit', '€120, expires in March'], ['receipt_long', 'Receipts', '14 this year']],
  itinerary: [['flight_takeoff', 'Tue 14 May', 'Lisbon to Kyoto, 1 stop, lands Wed 08:20'], ['temple_buddhist', 'Wed 15 May', 'Fushimi Inari at dawn, Nishiki market for lunch'], ['train', 'Sat 18 May', 'Shinkansen to Tokyo, 2 h 15'], ['flight', 'Sun 26 May', 'Tokyo to Hanoi, direct, 5 h 10'], ['sailing', 'Tue 28 May', 'Overnight boat in Ha Long Bay']],
  bookings: [['hotel', 'Ryokan Yachiyo', 'Kyoto, 3 nights, confirmed'], ['hotel', 'Hotel Gracery', 'Tokyo, 4 nights, pay on arrival'], ['directions_boat', 'Ha Long cruise', '1 night, cabin 12'], ['confirmation_number', 'JR Pass', '7 days, collect at Kyoto station']],
  notes: [['restaurant', 'Eat', 'Okonomiyaki in Nishiki, pho at Bat Dan'], ['checklist', 'Pack', 'Adapter type A, light rain jacket'], ['translate', 'Phrases', 'Arigatō, cảm ơn, sumimasen']],
  budget: [['flight', 'Flights', '€1,840 of €2,000'], ['hotel', 'Stays', '€1,120 of €1,400'], ['restaurant', 'Food', '€310 so far'], ['savings', 'Left to spend', '€730']],
};

function TabsWindow({ title, idBase, rail, bar, tabs, ...props }: { title: string; idBase: string; rail: string; bar: string; tabs: TabItem[]; align?: 'center' | 'start'; scrollable?: boolean }) {
  const [value, setValue] = useState(tabs[0].id);
  const [active, setActive] = useState(rail);
  return (
    <Frame title={title} edge>
      <div className="ex-window">
        <DeskRail items={travelDests} active={active} onPick={setActive} fab={<Fab icon={<Icon name="add" />} aria-label="New trip" lowered color="tertiary-container" />} />
        <div className="ex-window-pane">
          <TopAppBar variant="small" title={bar} trailing={<IconButton icon={<Icon name="more_vert" />} aria-label="More" />} />
          <Tabs idBase={idBase} aria-label={bar} tabs={tabs} value={value} onChange={setValue} {...props} />
          <div className="ex-window-scroll">
            {tabs.map((t) => (
              <TabPanel key={t.id} idBase={idBase} id={t.id} active={value === t.id} className={props.align === 'center' ? 'tb-body tb-body-center' : 'tb-body'}>
                <Rows rows={deskTabRows[t.id] ?? deskCityRows(t.label)} />
              </TabPanel>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function TabsDemo() {
  const [primary, setPrimary] = useState('flights');
  const [secondary, setSecondary] = useState('overview');
  return (
    <>
      <p className="lead">Primary tabs switch between the main views under an app bar; secondary tabs split one view further. The indicator slides on a spatial spring. Arrow keys, Home and End move between tabs.</p>
      <h2>On wider windows</h2>
      <p>
        Fixed tabs that share a wide window equally grow too wide to read as a set. Give them <code>align="center"</code> or <code>align="start"</code>: each tab then
        takes the widest tab's width, and the group sits in the middle of the body region or at its leading edge. Switch the preview to phone and they share the width again.
      </p>
      <TabsWindow
        title="Fixed tabs, centred"
        idBase="tabs-d-center"
        rail="Account"
        bar="Account"
        align="center"
        tabs={[{ id: 'general', label: 'General' }, { id: 'alerts', label: 'Alerts', badge: <Badge value={2} label="2 new alerts" /> }, { id: 'privacy', label: 'Privacy' }, { id: 'payment', label: 'Billing' }]}
      />
      <TabsWindow
        title="Fixed tabs, at the leading edge"
        idBase="tabs-d-start"
        rail="Trips"
        bar="Japan and Vietnam"
        align="start"
        tabs={[{ id: 'itinerary', label: 'Itinerary', icon: <Icon name="route" /> }, { id: 'bookings', label: 'Bookings', icon: <Icon name="confirmation_number" /> }, { id: 'notes', label: 'Notes', icon: <Icon name="sticky_note_2" /> }, { id: 'budget', label: 'Budget', icon: <Icon name="savings" /> }]}
      />
      <p>Scrollable tabs keep their own widths at any size; the first one starts 52px in from the leading edge, on the web as on phones.</p>
      <TabsWindow title="Scrollable tabs" idBase="tabs-d-scroll" rail="Explore" bar="City guides" scrollable tabs={guideCities.map((c) => ({ id: c, label: c }))} />
      <h2>Primary</h2>
      <div className="w2-phones">
        <TabsPhone idBase="tabs-p-icon" label="Icon and label" title="Travel" tabs={tabSet} />
        <TabsPhone idBase="tabs-p-label" label="Label only" title="Inbox" tabs={[{ id: 'all', label: 'All' }, { id: 'unread', label: 'Unread', badge: <Badge value={12} label="12 unread" /> }, { id: 'starred', label: 'Starred' }]} />
        <TabsPhone idBase="tabs-p-icons" label="Icon only" title="Player" iconOnly tabs={[{ id: 'music', label: 'Music', icon: <Icon name="music_note" /> }, { id: 'video', label: 'Video', icon: <Icon name="movie" />, badge: <Badge label="New videos" /> }, { id: 'radio', label: 'Radio', icon: <Icon name="radio" /> }]} />
      </div>
      <h2>Secondary</h2>
      <div className="w2-phones">
        <TabsPhone idBase="tabs-s" variant="secondary" label="Label only" title="Flight details" tabs={[{ id: 'overview', label: 'Overview' }, { id: 'seats', label: 'Seats', badge: <Badge value={3} label="3 seats left" /> }, { id: 'bags', label: 'Bags' }]} />
        <TabsPhone idBase="tabs-s-icon" variant="secondary" label="Icon and label" title="Flight details" tabs={[{ id: 'overview', label: 'Info', icon: <Icon name="info" /> }, { id: 'seats', label: 'Seats', icon: <Icon name="airline_seat_recline_normal" /> }, { id: 'bags', label: 'Bags', icon: <Icon name="luggage" /> }]} />
      </div>
      <h2>Scrollable and nested</h2>
      <p>When the set does not fit, tabs size to their labels and scroll sideways; the first tab starts 52px in, hinting there is more. Secondary tabs can sit under primary ones.</p>
      <div className="w2-phones">
        <TabsPhone idBase="tabs-scroll" scrollable label="Scrollable" title="Cities" tabs={cities.map((c) => ({ id: c, label: c }))} />
        <Phone label="Primary with secondary" height={400}>
          <PhoneBar title="Travel" leading={<IconButton icon={<Icon name="arrow_back" />} aria-label="Back" />} />
          <Tabs idBase="tabs-n-p" aria-label="Travel" tabs={tabSet} value={primary} onChange={setPrimary} />
          {tabSet.map((t) => (
            <TabPanel key={t.id} idBase="tabs-n-p" id={t.id} active={primary === t.id} className="w2-panel">
              <Tabs idBase={`tabs-n-s-${t.id}`} variant="secondary" aria-label={`${t.label} sections`} tabs={[{ id: 'overview', label: 'Overview' }, { id: 'prices', label: 'Prices' }, { id: 'rules', label: 'Rules' }]} value={secondary} onChange={setSecondary} />
              <div className="phone-scroll">
                {['overview', 'prices', 'rules'].map((id) => (
                  <TabPanel key={id} idBase={`tabs-n-s-${t.id}`} id={id} active={secondary === id}>
                    <Rows rows={tabRows[id]} />
                  </TabPanel>
                ))}
              </div>
            </TabPanel>
          ))}
        </Phone>
      </div>
    </>
  );
}

const formatting: [string, string][] = [['bold', 'format_bold'], ['italic', 'format_italic'], ['underline', 'format_underlined'], ['strike', 'strikethrough_s']];

export function ButtonGroupsDemo() {
  const [format, setFormat] = useState<Record<string, boolean>>({ bold: true });
  const [range, setRange] = useState<string | null>('Week');
  const [days, setDays] = useState<string[]>(['Mon', 'Wed']);
  const [view, setView] = useState('List');
  const toggleFormat = (f: string) => setFormat((s) => ({ ...s, [f]: !s[f] }));
  return (
    <>
      <p className="lead">Standard groups keep buttons apart; press one and it widens while its neighbours make room. Connected groups replace segmented buttons: they fill their container and only the pressed button changes shape.</p>
      <h2>Standard sizes</h2>
      <div className="stage stage-col" style={{ alignItems: 'flex-start', overflowX: 'auto' }}>
        {sizes.map((size) => (
          <div key={size}>
            <span className="stage-label">{sizeNames[size]}</span>
            <ButtonGroup aria-label={`Formatting, ${sizeNames[size]}`}>
              {formatting.slice(0, size === 'xl' ? 3 : 4).map(([f, icon]) => (
                <IconButton key={f} size={size} variant="tonal" icon={<Icon name={icon} />} aria-label={f} selected={!!format[f]} onClick={() => toggleFormat(f)} />
              ))}
            </ButtonGroup>
          </div>
        ))}
      </div>
      <h2>Common layouts</h2>
      <div className="stage stage-col" style={{ alignItems: 'flex-start' }}>
        <span className="stage-label">Label buttons</span>
        <ButtonGroup aria-label="Playback">
          <Button variant="tonal" icon={<Icon name="skip_previous" />}>Back</Button>
          <Button icon={<Icon name="play_arrow" />}>Play</Button>
          <Button variant="tonal" icon={<Icon name="skip_next" />}>Next</Button>
        </ButtonGroup>
        <span className="stage-label">Label and icon buttons, square shape</span>
        <ButtonGroup aria-label="Draft">
          <Button shape="square" variant="outlined">Discard</Button>
          <Button shape="square">Save</Button>
          <IconButton shape="square" variant="outlined" icon={<Icon name="share" />} aria-label="Share" />
        </ButtonGroup>
        <span className="stage-label">Overflow menu at the trailing end</span>
        <ButtonGroup aria-label="Message">
          <IconButton variant="filled" icon={<Icon name="reply" />} aria-label="Reply" />
          <IconButton variant="tonal" icon={<Icon name="forward" />} aria-label="Forward" />
          <IconButton variant="tonal" icon={<Icon name="archive" />} aria-label="Archive" />
          <Menu aria-label="More message actions" trigger={(p) => <IconButton {...p} variant="tonal" icon={<Icon name="more_vert" />} aria-label="More" />}>
            <MenuItem label="Mark unread" icon={<Icon name="mark_email_unread" />} />
            <MenuItem label="Snooze" icon={<Icon name="snooze" />} />
          </Menu>
        </ButtonGroup>
        <span className="stage-label">Disabled</span>
        <ButtonGroup aria-label="Unavailable actions">
          <Button variant="tonal" disabled>Undo</Button>
          <Button variant="tonal" disabled>Redo</Button>
        </ButtonGroup>
      </div>
      <h2>Connected: single-select</h2>
      <p>Pressing the selected option again clears it.</p>
      <div className="stage w2-stage-lowest" style={{ maxWidth: 480 }}>
        <ButtonGroup connected aria-label="Range">
          {['Day', 'Week', 'Month', 'Year'].map((r) => (
            <Button key={r} variant="tonal" selected={range === r} onClick={() => setRange(range === r ? null : r)}>{r}</Button>
          ))}
        </ButtonGroup>
      </div>
      <h2>Connected: selection required</h2>
      <p>One option always stays selected.</p>
      <div className="stage w2-stage-lowest" style={{ maxWidth: 480 }}>
        <ButtonGroup connected aria-label="View">
          {[['List', 'view_list'], ['Grid', 'grid_view'], ['Map', 'map']].map(([v, icon]) => (
            <Button key={v} icon={<Icon name={icon} />} selected={view === v} onClick={() => setView(v)}>{v}</Button>
          ))}
        </ButtonGroup>
      </div>
      <h2>Connected: multi-select</h2>
      <div className="stage w2-stage-lowest" style={{ maxWidth: 480 }}>
        <ButtonGroup connected aria-label="Repeat on">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d) => (
            <Button key={d} variant="outlined" selected={days.includes(d)} onClick={() => setDays(days.includes(d) ? days.filter((x) => x !== d) : [...days, d])}>{d}</Button>
          ))}
        </ButtonGroup>
      </div>
      <h2>Connected sizes, round and square</h2>
      <div className="stage stage-col w2-stage-lowest">
        {sizes.map((size) => (
          <div key={size} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 16 }}>
            {(['round', 'square'] as const).map((shape) => (
              <ButtonGroup key={shape} connected shape={shape} aria-label={`Text alignment, ${sizeNames[size]}, ${shape}`}>
                {[['left', 'format_align_left'], ['center', 'format_align_center'], ['right', 'format_align_right']].map(([a, icon]) => (
                  <IconButton key={a} size={size} variant="filled" icon={<Icon name={icon} />} aria-label={`Align ${a}`} selected={format[`align-${size}`] ? a === 'center' : a === 'left'} onClick={() => setFormat((s) => ({ ...s, [`align-${size}`]: a === 'center' }))} />
                ))}
              </ButtonGroup>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}

export function SplitButtonDemo() {
  const show = useSnackbar();
  const menu = (
    <>
      <MenuItem label="Schedule send" icon={<Icon name="schedule_send" />} onSelect={() => show('Scheduled for tomorrow, 09:00')} />
      <MenuItem label="Save draft" icon={<Icon name="drafts" />} onSelect={() => show('Draft saved')} />
    </>
  );
  return (
    <>
      <p className="lead">A primary action with a menu of related ones beside it. Opening the menu rounds off the trailing button and turns its chevron inwards.</p>
      <h2>Colours</h2>
      <div className="stage stage-row">
        {(['elevated', 'filled', 'tonal', 'outlined'] as const).map((v) => (
          <SplitButton key={v} variant={v} label="Send" icon={<Icon name="send" />} onClick={() => show('Sent')} menu={menu} />
        ))}
      </div>
      <h2>Sizes</h2>
      <div className="stage stage-col" style={{ alignItems: 'flex-start', overflowX: 'auto' }}>
        {sizes.map((size) => (
          <div key={size}>
            <span className="stage-label">{sizeNames[size]}</span>
            <SplitButton size={size} variant="tonal" label="Export" icon={<Icon name="download" />} onClick={() => show('Exported')} menu={<><MenuItem label="As PDF" /><MenuItem label="As image" /></>} />
          </div>
        ))}
      </div>
      <h2>Leading button content</h2>
      <div className="stage stage-row">
        <SplitButton label="Reply" icon={<Icon name="reply" />} onClick={() => show('Replying')} menu={<><MenuItem label="Reply all" /><MenuItem label="Forward" /></>} />
        <SplitButton label="Reply" onClick={() => show('Replying')} menu={<><MenuItem label="Reply all" /><MenuItem label="Forward" /></>} />
        <SplitButton label="Reply" iconOnly icon={<Icon name="reply" />} onClick={() => show('Replying')} menu={<><MenuItem label="Reply all" /><MenuItem label="Forward" /></>} />
      </div>
      <h2>Disabled</h2>
      <div className="stage stage-row">
        <SplitButton disabled label="Send" icon={<Icon name="send" />} menu={menu} />
        <SplitButton disabled variant="outlined" label="Send" icon={<Icon name="send" />} menu={menu} />
      </div>
    </>
  );
}

const tools: [string, string][] = [['draw', 'Pen'], ['ink_highlighter', 'Highlighter'], ['ink_eraser', 'Eraser'], ['shapes', 'Shapes']];

function DrawingTools({ mode, setMode, vertical }: { mode: string; setMode: (m: string) => void; vertical?: boolean }) {
  return (
    <>
      {tools.map(([icon, label]) => (
        <IconButton key={icon} width={vertical ? 'default' : 'wide'} icon={<Icon name={icon} />} aria-label={label} selected={mode === icon} onClick={() => setMode(icon)} />
      ))}
    </>
  );
}

export function ToolbarsDemo() {
  const [mode, setMode] = useState('draw');
  const [hideScroller, setHideScroller] = useState<HTMLDivElement | null>(null);
  const [expanded, setExpanded] = useState(true);
  const [lastY, setLastY] = useState(0);
  const more = (
    <Menu aria-label="More drawing options" trigger={(p) => <IconButton {...p} icon={<Icon name="more_vert" />} aria-label="More" />}>
      <MenuItem label="Ruler" icon={<Icon name="straighten" />} />
      <MenuItem label="Lasso" icon={<Icon name="gesture_select" />} />
    </Menu>
  );
  return (
    <>
      <p className="lead">Floating toolbars hold actions for the page and sit over its content. Docked toolbars span the bottom edge in place of the bottom app bar. Each is one tab stop: arrow keys move between its controls.</p>
      <h2>Floating, standard and vibrant</h2>
      <div className="w2-canvas-grid">
        <figure className="w2-figure">
          <figcaption className="stage-label">Standard</figcaption>
          <DotGrid spacing={16} className="w2-canvas">
            <Sketch />
            <Toolbar aria-label="Drawing tools">
              <DrawingTools mode={mode} setMode={setMode} />
              {more}
            </Toolbar>
          </DotGrid>
        </figure>
        <figure className="w2-figure">
          <figcaption className="stage-label">Vibrant</figcaption>
          <DotGrid spacing={16} className="w2-canvas">
            <Sketch />
            <Toolbar aria-label="Editing tools" vibrant>
              <DrawingTools mode={mode} setMode={setMode} />
              <IconButton variant="filled" icon={<Icon name="check" />} aria-label="Done" />
            </Toolbar>
          </DotGrid>
        </figure>
      </div>
      <h2>Floating with FAB</h2>
      <div className="w2-canvas-grid">
        <figure className="w2-figure">
          <figcaption className="stage-label">Standard, secondary FAB</figcaption>
          <DotGrid spacing={16} className="w2-canvas">
            <Sketch />
            <Toolbar aria-label="Drawing tools, with page FAB" fab={<Fab toolbar color="secondary-container" icon={<Icon name="add" />} aria-label="New page" />}>
              <DrawingTools mode={mode} setMode={setMode} />
            </Toolbar>
          </DotGrid>
        </figure>
        <figure className="w2-figure">
          <figcaption className="stage-label">Vibrant, tertiary FAB</figcaption>
          <DotGrid spacing={16} className="w2-canvas">
            <Sketch />
            <Toolbar vibrant aria-label="Drawing tools, vibrant, with page FAB" fab={<Fab toolbar color="tertiary-container" icon={<Icon name="add" />} aria-label="New page" />}>
              <DrawingTools mode={mode} setMode={setMode} />
            </Toolbar>
          </DotGrid>
        </figure>
      </div>
      <h2>Vertical</h2>
      <p>For medium windows and up, at least 24px from the edge, and opposite a navigation rail.</p>
      <div className="w2-canvas-grid">
        <figure className="w2-figure">
          <figcaption className="stage-label">Standard</figcaption>
          <DotGrid spacing={16} className="w2-canvas w2-canvas-tall">
            <Sketch />
            <Toolbar vertical aria-label="Drawing tools, vertical">
              <DrawingTools vertical mode={mode} setMode={setMode} />
            </Toolbar>
          </DotGrid>
        </figure>
        <figure className="w2-figure">
          <figcaption className="stage-label">Vibrant, with FAB</figcaption>
          <DotGrid spacing={16} className="w2-canvas w2-canvas-tall">
            <Sketch />
            <Toolbar vertical vibrant aria-label="Drawing tools, vertical, with FAB" fab={<Fab toolbar color="tertiary-container" icon={<Icon name="add" />} aria-label="New page" />}>
              <DrawingTools vertical mode={mode} setMode={setMode} />
            </Toolbar>
          </DotGrid>
        </figure>
      </div>
      <h2>Docked</h2>
      <div className="w2-phones">
        <Phone label="Evenly spaced, standard" height={480}>
          <PhoneBar title="Inbox" leading={<IconButton icon={<Icon name="arrow_back" />} aria-label="Back" />} />
          <div className="phone-scroll w2-article">
            <h3 className="ydw-type-title-large">Flat viewing on Saturday</h3>
            <p className="w2-meta">Mira Chen, 08:14</p>
            <p className="w2-para">Hi! The agent can show us round at 11. It is the top floor, so lots of light, and the balcony faces the park.</p>
            <p className="w2-para">Shall we meet at the café on the corner at 10:30 and walk over together?</p>
          </div>
          <Toolbar type="docked" aria-label="Message actions">
            {[['archive', 'Archive'], ['delete', 'Delete'], ['mark_email_unread', 'Mark unread'], ['snooze', 'Snooze'], ['more_vert', 'More']].map(([icon, label]) => (
              <IconButton key={icon} icon={<Icon name={icon} />} aria-label={label} />
            ))}
          </Toolbar>
        </Phone>
        <Phone label="Key action in the middle, vibrant" height={480}>
          <div className="w2-viewfinder" aria-hidden="true">
            <Icon name="landscape" size={64} />
          </div>
          <Toolbar type="docked" vibrant aria-label="Camera controls">
            <IconButton icon={<Icon name="photo_library" />} aria-label="Gallery" />
            <IconButton icon={<Icon name="flash_off" />} aria-label="Flash" />
            <IconButton variant="filled" width="wide" icon={<Icon name="photo_camera" />} aria-label="Take photo" />
            <IconButton icon={<Icon name="timer" />} aria-label="Timer" />
            <IconButton icon={<Icon name="cameraswitch" />} aria-label="Switch camera" />
          </Toolbar>
        </Phone>
      </div>
      <h2>On scroll</h2>
      <div className="w2-phones">
        <Phone label="Docked, slides away" height={480}>
          <div ref={setHideScroller} className="phone-scroll w2-article w2-article-docked">
            <h3 className="ydw-type-headline-small">A day on the island</h3>
            {filler(16)}
          </div>
          <div className="w2-dock">
            <Toolbar type="docked" hideOnScroll scrollTarget={hideScroller} aria-label="Reader actions">
              {[['bookmark', 'Bookmark'], ['text_fields', 'Text size'], ['share', 'Share'], ['more_vert', 'More']].map(([icon, label]) => (
                <IconButton key={icon} icon={<Icon name={icon} />} aria-label={label} />
              ))}
            </Toolbar>
          </div>
        </Phone>
        <Phone label="Floating, collapses to its FAB" height={480}>
          <div
            className="phone-scroll w2-article w2-article-floating"
            onScroll={(e) => {
              const y = e.currentTarget.scrollTop;
              if (Math.abs(y - lastY) < 4) return;
              setExpanded(y < lastY || y <= 0);
              setLastY(y);
            }}
          >
            <h3 className="ydw-type-headline-small">A day on the island</h3>
            {filler(16)}
          </div>
          <div className="w2-float-end">
            <Toolbar expanded={expanded} aria-label="Drawing tools, collapsing" fab={<Fab toolbar color="secondary-container" icon={<Icon name="edit" />} aria-label="Draw" onClick={() => setExpanded(true)} />}>
              <DrawingTools vertical mode={mode} setMode={setMode} />
            </Toolbar>
          </div>
        </Phone>
      </div>
    </>
  );
}

function Sketch() {
  return (
    <svg className="w2-sketch" viewBox="0 0 240 120" aria-hidden="true">
      <path d="M20 90 C 50 20, 90 20, 110 70 S 170 120, 210 40" />
      <circle cx="190" cy="80" r="18" />
    </svg>
  );
}

const createItems = (show: (m: string) => void) => [
  { icon: <Icon name="description" />, label: 'Document', onClick: () => show('New document') },
  { icon: <Icon name="table" />, label: 'Spreadsheet', onClick: () => show('New spreadsheet') },
  { icon: <Icon name="slideshow" />, label: 'Presentation', onClick: () => show('New presentation') },
  { icon: <Icon name="folder" />, label: 'Folder', onClick: () => show('New folder') },
];

const files: [string, string, string][] = [
  ['description', 'Trip itinerary', 'Edited 2 hours ago'],
  ['table', 'Shared budget', 'Edited yesterday'],
  ['slideshow', 'Quarterly review', 'Edited Monday'],
  ['folder', 'Receipts', '48 files'],
  ['description', 'Reading list', 'Edited last week'],
  ['image', 'Harbour at dawn.jpg', '3.2 MB'],
  ['folder', 'Recipes', '12 files'],
];

export function FabMenuDemo() {
  const show = useSnackbar();
  const items = createItems(show);
  const colours: [FabColor, string][] = [['primary-container', 'Primary container'], ['secondary-container', 'Secondary container'], ['tertiary-container', 'Tertiary container'], ['primary', 'Primary'], ['secondary', 'Secondary'], ['tertiary', 'Tertiary']];
  const [colour, setColour] = useState<FabColor>('primary-container');
  const fabSizes: [FabSize, string][] = [['s', 'FAB'], ['m', 'Medium FAB'], ['l', 'Large FAB']];
  return (
    <>
      <p className="lead">A FAB that opens into two to six related actions. It turns into a round close button and the items spring out of its top corner. Arrow keys move through the items; Esc closes.</p>
      <h2>Colour sets</h2>
      <p>The menu takes the primary, secondary or tertiary set that matches its FAB, whether that FAB is a container colour or the solid one. Pick one, then open any of the menus below.</p>
      <div className="w2-chips">
        <ChipSet label="FAB colour">
          {colours.map(([c, name]) => (
            <Chip key={c} variant="filter" selected={colour === c} onClick={() => setColour(c)}>{name}</Chip>
          ))}
        </ChipSet>
      </div>
      <h2>From any FAB size</h2>
      <p>The close button is always 56px and shares the FAB's top trailing corner.</p>
      <div className="w2-phones">
        {fabSizes.map(([s, name]) => (
          <Phone key={s} label={name} height={560}>
            <PhoneBar title="Files" trailing={<IconButton icon={<Icon name="search" />} aria-label="Search files" />} />
            <div className="phone-scroll">
              <List aria-label="Files">
                {files.map(([icon, name, when]) => (
                  <ListItem key={name} headline={name} supporting={when} leading={<Icon name={icon} />} />
                ))}
              </List>
            </div>
            <div className="w2-fab-corner">
              <FabMenu size={s} color={colour} icon={<Icon name="add" />} aria-label={`Create, from ${name}`} items={items} />
            </div>
          </Phone>
        ))}
      </div>
    </>
  );
}

const shareTargets: [string, string][] = [['link', 'Copy link'], ['mail', 'Email'], ['print', 'Print'], ['qr_code', 'Show QR code']];
const longTargets: [string, string][] = [...shareTargets, ['sms', 'Message'], ['bluetooth', 'Nearby device'], ['cloud_upload', 'Save to cloud'], ['description', 'Export as PDF'], ['photo', 'Save as image'], ['contacts', 'Send to contact'], ['note_add', 'Add to notes'], ['calendar_add_on', 'Add to calendar'], ['translate', 'Translate'], ['open_in_new', 'Open in browser']];

function MapWindow() {
  const [active, setActive] = useState('Trips');
  return (
    <Frame title="Standard sheet over a map" edge>
      <div className="ex-window w2-map-window">
        <DeskRail items={travelDests} active={active} onPick={setActive} fab={<Fab icon={<Icon name="add" />} aria-label="New trip" lowered color="tertiary-container" />} />
        <div className="ex-window-pane">
          <TopAppBar variant="small" title="Lisbon, three days" trailing={<IconButton icon={<Icon name="layers" />} aria-label="Map layers" />} />
          <div className="w2-map" aria-hidden="true">
            {[[18, 30], [46, 52], [70, 26], [58, 70]].map(([x, y], i) => (
              <span key={i} className="w2-pin" style={{ left: `${x}%`, top: `${y}%` }}>
                <Icon name="location_on" filled />
              </span>
            ))}
          </div>
          <BottomSheet variant="standard" open peekHeight={112} aria-label="Itinerary" style={{ position: 'absolute' }}>
            <div className="w2-trip-head">
              <div>
                <div className="ydw-type-title-large">Itinerary</div>
                <div className="ydw-type-body-medium w2-muted">4 stops · 6.2 km on foot</div>
              </div>
              <Button variant="tonal" icon={<Icon name="directions_walk" />}>Start</Button>
            </div>
            <List aria-label="Stops">
              {[['Miradouro da Graça', 'Viewpoint, 9:00'], ['Alfama', 'Old quarter, 10:30'], ['Time Out Market', 'Lunch, 13:00'], ['Belém Tower', 'By tram, 15:30']].map(([t, s]) => (
                <ListItem key={t} headline={t} supporting={s} leading={<Icon name="place" />} />
              ))}
            </List>
          </BottomSheet>
        </div>
      </div>
    </Frame>
  );
}

export function BottomSheetDemo() {
  const [sheet, setSheet] = useState<'short' | 'long' | null>(null);
  const [standard, setStandard] = useState(true);
  const [keepBottom, setKeepBottom] = useState(false);
  const wide = atLeast(useBreakpoint(), 'expanded');
  const targets = sheet === 'long' ? longTargets : shareTargets;
  return (
    <>
      <p className="lead">
        Sheets of secondary content anchored to the bottom edge, shown first on a wide window and then on a phone. Drag the handle, or press it to step through the preset heights;
        a flick carries its speed into the spring.
      </p>
      <h2>Standard, on desktop</h2>
      <p>
        On a wide window the sheet stops growing at 640px and centres itself in its pane, leaving the content usable on both sides. When the content works as well
        beside the page, a <a href={href('side-sheets')}>side sheet</a> is the better fit at this size. Switch the preview to phone and the sheet spans the screen.
      </p>
      <MapWindow />
      <h2>Modal</h2>
      <p>
        On a window 840px or wider, M3 swaps a modal bottom sheet for a side sheet, since a sheet across the bottom would be a long thin strip.{' '}
        {wide
          ? 'Your window is that wide, so the buttons below open it from the side. Turn the switch on to keep it at the bottom anyway.'
          : 'Your window is narrower, so the buttons below open it from the bottom.'}
      </p>
      <p>Either way it blocks the page behind a scrim until dismissed with the scrim, Esc, a downward drag or an action. It opens at no more than half the window; a taller one can be pulled up to full height and scrolled.</p>
      <div className="stage stage-row">
        <Button onClick={() => setSheet('short')}>Short sheet</Button>
        <Button variant="tonal" onClick={() => setSheet('long')}>Tall sheet</Button>
        {wide && <Switch label="Keep at the bottom" checked={keepBottom} onChange={(e) => setKeepBottom(e.target.checked)} />}
      </div>
      <BottomSheet open={sheet !== null} onClose={() => setSheet(null)} aria-label="Share" adaptive={!keepBottom}>
        <List aria-label="Share options">
          {targets.map(([icon, label]) => (
            <ListItem key={label} headline={label} leading={<Icon name={icon} />} onClick={() => setSheet(null)} />
          ))}
        </List>
      </BottomSheet>
      <h2>Standard, on a phone</h2>
      <p>Sits beside the page, which stays usable. It rests at a peek height and expands from there instead of closing.</p>
      <div className="w2-phones">
        <Phone label="Now playing, peeking over the library" height={560}>
          <PhoneBar
            title="Library"
            trailing={<IconButton icon={<Icon name="queue_music" />} aria-label={standard ? 'Hide player' : 'Show player'} selected={standard} onClick={() => setStandard((s) => !s)} />}
          />
          <div className="phone-scroll w2-under-sheet">
            <List aria-label="Albums">
              {[['Low Tide', 'The Harbour Lights, 2024'], ['Paper Moons', 'Ada Reyes, 2023'], ['North Wall', 'Glass Animals of Leith, 2022'], ['Second Crossing', 'The Harbour Lights, 2021'], ['Quiet Hours', 'Ines Mar, 2020'], ['Lantern Street', 'The Harbour Lights, 2019']].map(([t, s]) => (
                <ListItem key={t} headline={t} supporting={s} leading={<span className="ydw-list-avatar w2-cover" aria-hidden="true" />} />
              ))}
            </List>
          </div>
          <BottomSheet variant="standard" open={standard} peekHeight={112} aria-label="Now playing" style={{ position: 'absolute' }}>
            <div className="w2-player">
              <div className="w2-cover w2-cover-large" aria-hidden="true" />
              <div className="w2-player-text">
                <div className="ydw-type-title-medium">Night Ferry</div>
                <div className="ydw-type-body-medium">The Harbour Lights</div>
              </div>
              <IconButton variant="filled" icon={<Icon name="pause" filled />} aria-label="Pause" />
            </div>
            <p className="stage-label w2-up-next">Up next</p>
            <List aria-label="Up next">
              {['Low Tide', 'Signal Fires', 'Lantern Street', 'Second Crossing'].map((t) => (
                <ListItem key={t} headline={t} supporting="The Harbour Lights" leading={<Icon name="music_note" />} />
              ))}
            </List>
          </BottomSheet>
        </Phone>
      </div>
    </>
  );
}

const places: SearchResult[] = ['Lisbon', 'Lima', 'Lille', 'Lyon', 'Ljubljana', 'Oslo', 'Osaka', 'Ottawa'].map((p) => ({ id: p, label: p, supporting: 'City', icon: <Icon name="location_on" />, group: 'Places' }));
const recent: SearchResult[] = ['Lisbon', 'Osaka'].map((p) => ({ id: `recent-${p}`, label: p, icon: <Icon name="history" />, group: 'Recent' }));
const suggested: SearchResult[] = ['Lyon', 'Ottawa'].map((p) => ({ id: `suggested-${p}`, label: p, icon: <Icon name="trending_up" />, group: 'Popular now' }));

function Avatar() {
  return (
    <button type="button" aria-label="Account" className="ydw-focus" style={{ width: 48, height: 48, display: 'grid', placeItems: 'center', border: 0, background: 'none', padding: 0, cursor: 'pointer', borderRadius: '50%' }}>
      <span aria-hidden="true" style={{ width: 30, height: 30, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'var(--md-sys-color-tertiary-container)', color: 'var(--md-sys-color-on-tertiary-container)', font: '500 14px/1 var(--md-ref-typeface-plain)' }}>
        R
      </span>
    </button>
  );
}

function CitySearch({ logo, ...props }: { variant?: 'contained' | 'divided'; layout?: 'auto' | 'docked' | 'full-screen'; trailing?: ReactNode; leading?: ReactNode; placeholder?: string; logo?: ReactNode }) {
  const [q, setQ] = useState('');
  const [picked, setPicked] = useState('');
  const results = useMemo(() => (q ? places.filter((p) => p.label.toLowerCase().startsWith(q.toLowerCase())) : [...recent, ...suggested]), [q]);
  const search = (
      <Search
        {...props}
        placeholder={props.placeholder ?? 'Search cities'}
        value={q}
        onChange={setQ}
        results={results}
        onSelect={(r) => {
          setPicked(r.label);
          setQ(r.label);
        }}
        onSubmit={(v) => setPicked(v)}
      />
  );
  return (
    <>
      {logo ? (
        <div className="w2-appbar-row">
          {logo}
          <div className="w2-appbar-search">{search}</div>
          <Avatar />
        </div>
      ) : (
        search
      )}
      <TripList picked={picked} />
    </>
  );
}

const trips: [string, string, string][] = [
  ['flight', 'Lisbon', '14 to 18 May, 2 travellers'],
  ['hotel', 'Kyoto', '19 to 26 May, ryokan booked'],
  ['train', 'Osaka', 'Day trip, 22 May'],
  ['flight', 'Hanoi', '26 May to 7 June'],
];

function TripList({ picked }: { picked: string }) {
  return (
    <>
      <p className="stage-label w2-list-label">{picked ? `Trips to ${picked}` : 'Upcoming trips'}</p>
      <List aria-label={picked ? `Trips to ${picked}` : 'Upcoming trips'}>
        {(picked ? [['travel_explore', `Plan a trip to ${picked}`, 'Flights, stays and things to do'] as [string, string, string]] : trips).map(([icon, city, when]) => (
          <ListItem key={city} headline={city} supporting={when} leading={<Icon name={icon} />} />
        ))}
      </List>
    </>
  );
}

export function SearchDemo() {
  const mic = <IconButton icon={<Icon name="mic" />} aria-label="Voice search" />;
  return (
    <>
      <p className="lead">A search bar that opens into focused search: suggestions before typing, results as you type. It is a combobox: arrow keys move through results, Enter picks one or searches, Esc clears and then closes, and the back arrow lets go of focus.</p>
      <h2>Contained, docked</h2>
      <p>The Expressive style. The bar stays a filled pill and grows wider when focused; results open in their own container just below, over a scrim. Groups are set apart by a gap and a label.</p>
      <div className="w2-window w2-search-window">
        <CitySearch layout="docked" trailing={<>{mic}<Avatar /></>} />
      </div>
      <h2>Contained, full screen</h2>
      <p>The default in compact windows: focused search takes over the screen. Focus the bar to try it.</p>
      <div className="w2-phones">
        <Phone label="Menu button in place of the search icon" height={480}>
          <div className="phone-scroll w2-search-phone">
            <CitySearch layout="full-screen" leading={<IconButton icon={<Icon name="menu" />} aria-label="Open menu" />} trailing={mic} />
          </div>
        </Phone>
        <Phone label="Divided, the baseline full-screen style" height={480}>
          <div className="phone-scroll w2-search-phone">
            <CitySearch variant="divided" layout="full-screen" trailing={mic} />
          </div>
        </Phone>
      </div>
      <h2>Divided</h2>
      <p>The baseline style, no longer recommended: bar and results share one container split by a divider.</p>
      <div className="w2-window w2-search-window">
        <CitySearch variant="divided" layout="docked" trailing={mic} />
      </div>
      <h2>In an app bar</h2>
      <p>Where search is the main way in, the bar takes the app bar's title slot, between a logo and an avatar.</p>
      <div className="w2-window w2-search-window w2-search-appbar">
        <CitySearch
          layout="docked"
          placeholder="Search trips"
          logo={
            <span className="w2-logo" aria-hidden="true">
              <Icon name="travel_explore" />
            </span>
          }
        />
      </div>
    </>
  );
}
