import { useState } from 'react';
import { SegmentedButton } from '../../lib/components/segmented-button/SegmentedButton';
import { BottomAppBar } from '../../lib/components/bottom-app-bar/BottomAppBar';
import { NavigationDrawer, NavigationDrawerItem, NavigationDrawerSection } from '../../lib/components/navigation-drawer/NavigationDrawer';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Fab } from '../../lib/components/fab/Fab';
import { Icon } from '../../lib/components/icon/Icon';
import { List, ListItem } from '../../lib/components/list/List';
import { href } from '../router';
import './deprecated.css';

function Replaced({ by, name }: { by: string; name: string }) {
  return (
    <p className="replaced-note">
      <Icon name="info" />
      <span>
        Not recommended in M3 Expressive. Use the <a href={href(by)}>{name}</a> for new work; this one is here for apps still on the earlier Material 3.
      </span>
    </p>
  );
}

function StatusBar() {
  return (
    <div className="phone-status" aria-hidden="true">
      <span>9:41</span>
      <span className="phone-status-icons">
        <Icon name="signal_cellular_alt" size={16} />
        <Icon name="wifi" size={16} />
        <Icon name="battery_full" size={16} />
      </span>
    </div>
  );
}

const agenda: Record<string, [string, string][]> = {
  day: [['09:30', 'Stand-up'], ['13:00', 'Lunch with Priya'], ['16:00', 'Design review']],
  week: [['Mon', 'Stand-up, design review'], ['Wed', 'Dentist at 08:15'], ['Fri', 'Team offsite']],
  month: [['Dec 3', 'Quarterly planning'], ['Dec 12', 'Team offsite'], ['Dec 24', 'Office closed']],
};

export function SegmentedButtonsDemo() {
  const [view, setView] = useState('week');
  const [sizes, setSizes] = useState<string[]>(['m']);
  return (
    <>
      <Replaced by="button-groups" name="connected button group" />
      <p className="lead">Two to five options in one outlined row. A selected segment fills with secondary container and shows a check.</p>
      <h2>Single select</h2>
      <div className="stage dep-panel">
        <div className="dep-head">
          <div className="dep-head-text">
            <span className="dep-title">December 2026</span>
            <span className="dep-meta">{agenda[view].length} events</span>
          </div>
          <SegmentedButton
            aria-label="Calendar view"
            value={view}
            onChange={setView}
            segments={[
              { value: 'day', label: 'Day', icon: <Icon name="calendar_view_day" /> },
              { value: 'week', label: 'Week', icon: <Icon name="calendar_view_week" /> },
              { value: 'month', label: 'Month', icon: <Icon name="calendar_view_month" /> },
            ]}
          />
        </div>
        <List segmented className="dep-flush" aria-label="Agenda">
          {agenda[view].map(([when, what]) => (
            <ListItem key={when} leading={<span className="dep-when">{when}</span>} headline={what} />
          ))}
        </List>
      </div>
      <h2>Multi-select</h2>
      <div className="stage dep-panel">
        <div className="dep-head-text">
          <span className="dep-title">Running jacket</span>
          <span className="dep-meta">Pick every size you'd like to be told about. XS is sold out.</span>
        </div>
        <SegmentedButton
          aria-label="Sizes"
          multiple
          value={sizes}
          onChange={setSizes}
          segments={['xs', 's', 'm', 'l', 'xl'].map((v) => ({ value: v, label: v.toUpperCase(), disabled: v === 'xs' }))}
        />
      </div>
    </>
  );
}

const notes = [
  ['Groceries', 'Oat milk, lemons, basil, sourdough'],
  ['Trip ideas', 'Lofoten in June? Check ferry times'],
  ['Book club', 'Chapter 7 by Thursday'],
  ['Gift list', 'Scarf for Mum, puzzle for Leo'],
  ['Running plan', 'Tue 5k easy, Thu intervals, Sun long run'],
];

export function BottomAppBarDemo() {
  return (
    <>
      <Replaced by="toolbars" name="docked toolbar" />
      <p className="lead">Up to four actions along the bottom edge of a phone screen, with an optional FAB at the end.</p>
      <figure className="phone dep-phone">
        <div className="phone-screen">
          <StatusBar />
          <div className="phone-scroll">
            <p className="dep-screen-title">Notes</p>
            <List segmented className="dep-notes" aria-label="Notes">
              {notes.map(([title, body]) => (
                <ListItem key={title} headline={title} supporting={body} />
              ))}
            </List>
          </div>
          <BottomAppBar aria-label="Note actions" fab={<Fab lowered color="secondary-container" icon={<Icon name="add" />} aria-label="New note" />}>
            <IconButton icon={<Icon name="check_box" />} aria-label="New list" />
            <IconButton icon={<Icon name="brush" />} aria-label="New drawing" />
            <IconButton icon={<Icon name="mic" />} aria-label="New voice note" />
            <IconButton icon={<Icon name="image" />} aria-label="New photo note" />
          </BottomAppBar>
        </div>
      </figure>
    </>
  );
}

const folders = [
  ['inbox', 'Inbox', '24'],
  ['send', 'Outbox', ''],
  ['favorite', 'Favourites', ''],
  ['delete', 'Trash', ''],
];

const mail: Record<string, [string, string][]> = {
  Inbox: [
    ['Ana Ruiz', 'Weekend photos'],
    ['Kofi Mensah', 'Call moved to 3'],
    ['Mei Lin', 'Draft for review'],
    ['Sam Okafor', 'Tickets'],
  ],
  Family: [['Mum', 'Sunday lunch']],
  School: [['Ms Patel', 'Trip form']],
  Work: [['Jonas Berg', 'Release notes']],
};

export function NavigationDrawerDemo() {
  const [active, setActive] = useState('Inbox');
  const [open, setOpen] = useState(false);
  const pick = (label: string) => {
    setActive(label);
    setOpen(false);
  };
  const items = (
    <>
      {folders.map(([icon, label, badge]) => (
        <NavigationDrawerItem key={label} icon={<Icon name={icon} />} label={label} badge={badge || undefined} active={active === label} onClick={() => pick(label)} />
      ))}
      <NavigationDrawerSection label="Labels">
        {['Family', 'School', 'Work'].map((l) => (
          <NavigationDrawerItem key={l} icon={<Icon name="label" />} label={l} active={active === l} onClick={() => pick(l)} />
        ))}
      </NavigationDrawerSection>
    </>
  );
  const messages = mail[active] ?? [];
  const content = (menu: boolean) => (
    <div className="dep-mail">
      <div className="dep-mail-bar">
        {menu && <IconButton icon={<Icon name="menu" />} aria-label="Open navigation drawer" onClick={() => setOpen(true)} />}
        <span className="dep-mail-title">{active}</span>
      </div>
      {messages.length ? (
        <List className="dep-flush" aria-label={active}>
          {messages.map(([from, subject]) => (
            <ListItem key={subject} leading={<span className="ydw-list-avatar">{from[0]}</span>} headline={from} supporting={subject} />
          ))}
        </List>
      ) : (
        <p className="dep-empty">Nothing in {active}</p>
      )}
    </div>
  );
  return (
    <>
      <Replaced by="navigation-rail" name="expanded navigation rail" />
      <p className="lead">A 360px panel of destinations. Standard drawers sit beside the content; modal ones slide over it behind a scrim.</p>
      <h2>Standard</h2>
      <div className="dep-app">
        <NavigationDrawer aria-label="Mail" headline="Mail">{items}</NavigationDrawer>
        {content(false)}
      </div>
      <h2>Modal</h2>
      <p>On a phone the drawer opens from the menu button and closes when you pick a destination, press Escape or tap the scrim.</p>
      <figure className="phone dep-phone">
        <div className="phone-screen">
          <StatusBar />
          {content(true)}
        </div>
      </figure>
      <NavigationDrawer modal open={open} onClose={() => setOpen(false)} aria-label="Mail, modal" headline="Mail">{items}</NavigationDrawer>
    </>
  );
}
