import { useState } from 'react';
import { SegmentedButton } from '../../lib/components/segmented-button/SegmentedButton';
import { BottomAppBar } from '../../lib/components/bottom-app-bar/BottomAppBar';
import { NavigationDrawer, NavigationDrawerItem, NavigationDrawerSection } from '../../lib/components/navigation-drawer/NavigationDrawer';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Fab } from '../../lib/components/fab/Fab';
import { Icon } from '../../lib/components/icon/Icon';
import { NavigationRail, NavigationRailItem } from '../../lib/components/navigation-rail/NavigationRail';
import { Toolbar } from '../../lib/components/toolbar/Toolbar';
import { Divider } from '../../lib/components/divider/Divider';
import { Frame } from '../examples/Frame';
import { TopAppBar } from '../../lib/components/app-bar/TopAppBar';
import { List, ListItem } from '../../lib/components/list/List';
import { href } from '../router';
import { PhoneStatus } from './PhoneStatus';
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
  ['Flat viewing', 'Saturday at 11, ask about the heating'],
  ['Recipes to try', 'Shakshuka, miso aubergine, lemon drizzle'],
  ['Plants', 'Water the fern on Thursdays'],
];

const noteActions = [
  ['check_box', 'New list'],
  ['brush', 'New drawing'],
  ['mic', 'New voice note'],
  ['image', 'New photo note'],
];

function NotesWindow() {
  const [at, setAt] = useState('Notes');
  const actions = noteActions.map(([icon, label]) => <IconButton key={icon} icon={<Icon name={icon} />} aria-label={label} />);
  return (
    <Frame title="Rail with a vertical toolbar opposite" edge>
      <div className="ex-window">
        <NavigationRail
          aria-label="Notes"
          align="center"
          className="ex-window-rail"
          header={
            <>
              <IconButton icon={<Icon name="menu" />} aria-label="Menu" />
              <Fab icon={<Icon name="add" />} aria-label="New note" lowered color="tertiary-container" />
            </>
          }
        >
          {[['lightbulb', 'Notes'], ['notifications', 'Reminders'], ['archive', 'Archive'], ['delete', 'Bin']].map(([icon, label]) => (
            <NavigationRailItem key={label} icon={<Icon name={icon} />} label={label} active={at === label} onClick={() => setAt(label)} />
          ))}
        </NavigationRail>
        <div className="ex-window-pane">
          <div className="ex-window-scroll">
            <p className="dep-screen-title">{at}</p>
            <div className="dep-note-grid">
              {notes.map(([title, body]) => (
                <article key={title} className="dep-note">
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
          <Toolbar vertical aria-label="New note actions" className="dep-side-tools">
            {actions}
          </Toolbar>
          <Toolbar type="docked" aria-label="New note actions" className="dep-docked-tools">
            {actions}
          </Toolbar>
        </div>
      </div>
    </Frame>
  );
}

const editGroups = [
  [['undo', 'Undo'], ['redo', 'Redo']],
  [['format_bold', 'Bold'], ['format_italic', 'Italic'], ['format_underlined', 'Underline']],
  [['checklist', 'Checklist'], ['format_list_bulleted', 'Bulleted list'], ['format_list_numbered', 'Numbered list']],
  [['image', 'Insert image'], ['link', 'Insert link'], ['mic', 'Dictate']],
];

function EditorWindow() {
  return (
    <Frame title="Rounded docked toolbar with dividers" edge>
      <div className="ex-window">
        <div className="ex-window-pane dep-editor">
          <TopAppBar
            variant="small"
            title="Trip notes"
            subtitle="Edited just now"
            leading={<IconButton icon={<Icon name="arrow_back" />} aria-label="Back" />}
            trailing={
              <>
                <IconButton icon={<Icon name="person_add" />} aria-label="Share" />
                <IconButton icon={<Icon name="more_vert" />} aria-label="More" />
              </>
            }
          />
          <div className="ex-window-scroll dep-doc">
            <h3>Lofoten in June</h3>
            <p>Fly to Bodø, then the fast ferry to Svolvær: about three and a half hours, and worth booking a window seat on the starboard side.</p>
            <p>Stay two nights in Reine and two in Henningsvær. The Reinebringen steps take an hour up; go early, before the day boats arrive.</p>
            <p>Hire a car for the last two days to reach the beaches at Uttakleiv and Haukland, and keep an evening free for the midnight sun.</p>
          </div>
          <Toolbar type="docked" aria-label="Formatting" className="dep-round-tools">
            {editGroups.map((group, i) => (
              <div key={i} className="dep-tool-group">
                {i > 0 && <Divider vertical />}
                {group.map(([icon, label]) => (
                  <IconButton key={icon} icon={<Icon name={icon} />} aria-label={label} />
                ))}
              </div>
            ))}
          </Toolbar>
        </div>
      </div>
    </Frame>
  );
}

export function BottomAppBarDemo() {
  return (
    <>
      <Replaced by="toolbars" name="docked toolbar" />
      <p className="lead">Up to four actions along the bottom edge of a phone screen, with an optional FAB at the end. It was never meant for wide windows; start there to see what to use instead.</p>
      <h2>On wider windows, use toolbars</h2>
      <p>
        From 600px a navigation rail takes the bottom bar's place for navigation, and its actions move to a vertical floating toolbar on the opposite edge. With both on
        screen, centre the rail's items so the two line up. Switch the preview to phone and the actions drop back to a docked toolbar along the bottom.
      </p>
      <NotesWindow />
      <p>
        On the web and on large screens a docked toolbar can be rounded, and dividers sort a long run of actions into groups. More in <a href={href('toolbars')}>toolbars</a>.
      </p>
      <EditorWindow />
      <h2>On a phone</h2>
      <figure className="phone dep-phone">
        <div className="phone-screen">
          <PhoneStatus />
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
          <PhoneStatus />
          {content(true)}
        </div>
      </figure>
      <NavigationDrawer modal open={open} onClose={() => setOpen(false)} aria-label="Mail, modal" headline="Mail">{items}</NavigationDrawer>
    </>
  );
}
