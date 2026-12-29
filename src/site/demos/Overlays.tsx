import { DialogWithSteps, SoftAndSearchableSelects } from './MoreOptions';
import { useState } from 'react';
import './menus.css';
import { Dialog } from '../../lib/components/dialog/Dialog';
import { Button } from '../../lib/components/button/Button';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Icon } from '../../lib/components/icon/Icon';
import { Badge } from '../../lib/components/badge/Badge';
import { Radio } from '../../lib/components/radio/Radio';
import { TextField } from '../../lib/components/text-field/TextField';
import { ContextMenu, Menu, MenuDivider, MenuGroup, MenuItem, SubMenu } from '../../lib/components/menu/Menu';
import { Select, type SelectOption } from '../../lib/components/menu/Select';
import { TopAppBar } from '../../lib/components/app-bar/TopAppBar';
import { List, ListItem } from '../../lib/components/list/List';
import { Fab } from '../../lib/components/fab/Fab';
import { Frame } from '../examples/Frame';
import './dialogs.css';
import { WindowRail } from '../examples/WindowRail';

const countries: SelectOption[] = [
  { value: 'gb', label: 'United Kingdom', group: 'Europe' },
  { value: 'ie', label: 'Ireland', group: 'Europe' },
  { value: 'fr', label: 'France', group: 'Europe' },
  { value: 'de', label: 'Germany', group: 'Europe' },
  { value: 'nl', label: 'Netherlands', group: 'Europe' },
  { value: 'ch', label: 'Switzerland', group: 'Europe', supporting: 'Paused while customs rules change', disabled: true },
  { value: 'ca', label: 'Canada', group: 'North America' },
  { value: 'us', label: 'United States', group: 'North America' },
  { value: 'au', label: 'Australia', group: 'Asia Pacific' },
  { value: 'jp', label: 'Japan', group: 'Asia Pacific' },
  { value: 'nz', label: 'New Zealand', group: 'Asia Pacific' },
];

const speeds: SelectOption[] = [
  { value: 'standard', label: 'Standard', supporting: '3 to 5 working days, free', icon: <Icon name="local_shipping" /> },
  { value: 'express', label: 'Express', supporting: 'Next working day, £6.50', icon: <Icon name="rocket_launch" /> },
  { value: 'collect', label: 'Collect in store', supporting: 'Ready in 2 hours, free', icon: <Icon name="storefront" /> },
];

const wraps: SelectOption[] = ['No wrapping', 'Brown paper and string', 'Linen bag', 'Gift box'].map((w) => ({ value: w, label: w }));

function CheckoutForm() {
  const [country, setCountry] = useState<string | null>('gb');
  const [speed, setSpeed] = useState<string | null>(null);
  const [wrap, setWrap] = useState<string | null>('No wrapping');
  return (
    <div className="w2-window menus-checkout">
      <div className="menus-checkout-head">
        <span className="menus-checkout-title">Delivery</span>
        <span className="menus-checkout-step">Step 2 of 3</span>
      </div>
      <div className="menus-checkout-body">
        <TextField label="Full name" defaultValue="Priya Natarajan" />
        <Select label="Country or region" options={countries} value={country} onChange={setCountry} supporting="We ship to these for now" />
        <Select
          label="Delivery speed"
          options={speeds}
          value={speed}
          onChange={setSpeed}
          supporting={speed ? undefined : 'Choose one to see the total'}
        />
        <Select label="Gift wrap" variant="outlined" options={wraps} value={wrap} onChange={setWrap} />
        <Select label="Currency" variant="outlined" options={[{ value: 'gbp', label: 'Pounds sterling (£)' }]} value="gbp" onChange={() => undefined} disabled supporting="Follows the country" />
      </div>
      <div className="menus-checkout-foot">
        <Button variant="text">Back</Button>
        <Button disabled={!speed}>Continue to payment</Button>
      </div>
    </div>
  );
}

const week: [string, [string, string, string][]][] = [
  ['Monday 13', [['groups', 'Design review', '10:30 to 11:30, Room 4B'], ['restaurant', 'Lunch with Sam', '12:45, Café Lumen']]],
  ['Tuesday 14', [['flight_takeoff', 'Flight to Lisbon', '07:10, terminal 1'], ['hotel', 'Check in', 'From 15:00, Rua das Flores']]],
  ['Wednesday 15', [['directions_walk', 'Walking tour of Alfama', '09:00, meet at the cathedral'], ['call', 'Call with Mira', '18:00']]],
  ['Thursday 16', [['directions_run', 'Run by the river', '07:30, 5 km'], ['cake', 'Ana’s birthday dinner', '20:00, Taberna da Rua']]],
];

function CalendarWindow() {
  const [at, setAt] = useState('Schedule');
  const [creating, setCreating] = useState(false);
  const [removing, setRemoving] = useState<string | null>(null);
  const newEvent = () => setCreating(true);
  return (
    <Frame title="Calendar: full-screen dialog on a phone, floating above it" edge>
      <div className="ex-window">
        <WindowRail
          label="Calendar"
          items={[['view_agenda', 'Schedule'], ['calendar_view_month', 'Month'], ['task_alt', 'Tasks']]}
          at={at}
          onPick={setAt}
          fab={<Fab icon={<Icon name="add" />} aria-label="New event" lowered color="tertiary-container" onClick={newEvent} />}
        />
        <div className="ex-window-pane">
          <TopAppBar variant="small" title="May" subtitle="Week 20" trailing={<IconButton icon={<Icon name="today" />} aria-label="Today" />} />
          <div className="ex-window-scroll dlg-scroll">
            {week.map(([day, events]) => (
              <section key={day} aria-label={day}>
                <h3 className="dlg-day">{day}</h3>
                <List>
                  {events.map(([icon, title, when]) => (
                    <ListItem
                      key={title}
                      headline={title}
                      supporting={when}
                      leading={<Icon name={icon} />}
                      trailing={<IconButton icon={<Icon name="delete" />} aria-label={`Delete ${title}`} onClick={() => setRemoving(title)} />}
                    />
                  ))}
                </List>
              </section>
            ))}
          </div>
          <Fab className="dlg-compact-fab" icon={<Icon name="add" />} aria-label="New event" color="tertiary-container" onClick={newEvent} />
        </div>
        <Dialog
          contained
          fullScreen
          open={creating}
          onClose={() => setCreating(false)}
          headline="New event"
          actions={<Button variant="text" onClick={() => setCreating(false)}>Save</Button>}
        >
          <div className="dlg-form">
            <TextField label="Title" defaultValue="Coffee with Jonas" />
            <TextField label="Place" defaultValue="Roastery on Quay Street" />
            <TextField label="Notes" multiline rows={3} />
          </div>
        </Dialog>
        <Dialog
          contained
          open={removing !== null}
          onClose={() => setRemoving(null)}
          icon={<Icon name="delete" />}
          headline="Delete this event?"
          actions={
            <>
              <Button variant="text" autoFocus onClick={() => setRemoving(null)}>Cancel</Button>
              <Button variant="text" onClick={() => setRemoving(null)}>Delete</Button>
            </>
          }
        >
          <p>{removing} is removed for everyone invited.</p>
        </Dialog>
      </div>
    </Frame>
  );
}

const ringtones = ['Chime', 'Marimba', 'Pebble', 'Ripple', 'Skylark', 'Tidepool', 'Woodblock', 'Zephyr'];

export function DialogsDemo() {
  const [which, setWhich] = useState<string | null>(null);
  const [tone, setTone] = useState<string | null>(null);
  const [draft, setDraft] = useState({ title: '', place: '' });
  const [discard, setDiscard] = useState(false);
  const close = () => setWhich(null);
  const closeEvent = () => (draft.title || draft.place ? setDiscard(true) : close());
  return (
    <>
      <p className="lead">
        Native modal dialogs: focus moves in and returns, Esc and the back gesture close them, and the page behind is inert. Basic dialogs float over a scrim; full-screen ones take the whole window on phones.
      </p>
      <h2>On wider windows</h2>
      <p>
        Full-screen dialogs are for compact windows only. From medium up the same dialog floats over a scrim, centred in the window, so the page stays in view behind it.
        Press the FAB in the rail for a new event, or delete one for a basic dialog. Switch the preview to phone and the new-event dialog fills the window, and the FAB
        moves to the bottom corner.
      </p>
      <CalendarWindow />
      <h2>Basic</h2>
      <div className="stage stage-row">
        <Button onClick={() => setWhich('basic')}>Two actions</Button>
        <Button variant="tonal" onClick={() => setWhich('icon')}>With icon</Button>
        <Button variant="outlined" onClick={() => setWhich('ack')}>Acknowledge only</Button>
        <Button variant="outlined" onClick={() => setWhich('stacked')}>Stacked buttons</Button>
        <Button variant="outlined" onClick={() => setWhich('list')}>Scrolling choice</Button>
        <Button variant="text" onClick={() => setWhich('persistent')}>Ignores the scrim</Button>
      </div>
      <h2>Width</h2>
      <p>A basic dialog is as wide as its content, up to 560px. <code>width</code> sets it, for a short confirmation or a wide chart; it never grows past the window.</p>
      <div className="stage stage-row">
        <Button variant="outlined" onClick={() => setWhich('w440')}>440px</Button>
        <Button variant="outlined" onClick={() => setWhich('w800')}>800px</Button>
      </div>
      <h2>Full-screen</h2>
      <div className="stage stage-row">
        <Button icon={<Icon name="add" />} onClick={() => setWhich('full')}>New event</Button>
        <span className="ydw-type-body-medium">Full-screen below 600px wide; a floating dialog above it. Close it with text typed to see the discard check.</span>
      </div>

      <DialogWithSteps />
      <Dialog
        open={which === 'basic'}
        onClose={close}
        headline="Share your location?"
        actions={
          <>
            <Button variant="text" onClick={close}>Not now</Button>
            <Button variant="text" autoFocus onClick={close}>Share</Button>
          </>
        }
      >
        <p>Nearby results get better when the app knows roughly where you are. You can turn this off in settings at any time.</p>
      </Dialog>
      {[440, 800].map((w) => (
        <Dialog key={w} open={which === `w${w}`} onClose={close} width={w} headline={`${w}px wide`} actions={<Button variant="text" onClick={close}>Close</Button>}>
          <p>The same dialog at a set width.</p>
        </Dialog>
      ))}
      <Dialog
        open={which === 'icon'}
        onClose={close}
        icon={<Icon name="delete" />}
        headline="Delete 3 photos?"
        actions={
          <>
            <Button variant="text" autoFocus onClick={close}>Cancel</Button>
            <Button variant="text" onClick={close}>Delete</Button>
          </>
        }
      >
        <p>They go to the bin and are removed for good after 30 days.</p>
      </Dialog>
      <Dialog open={which === 'ack'} onClose={close} headline="Backup finished" actions={<Button variant="text" onClick={close}>Got it</Button>}>
        <p>All 1,204 files are copied. The next backup runs tonight.</p>
      </Dialog>
      <Dialog
        open={which === 'stacked'}
        onClose={close}
        headline="Turn on sync for this device?"
        stackedActions
        actions={
          <>
            <Button variant="text" onClick={close}>Sync photos and contacts</Button>
            <Button variant="text" onClick={close}>Keep this device separate</Button>
          </>
        }
      >
        <p>Long button labels stack, with the confirming action on top.</p>
      </Dialog>
      <Dialog
        open={which === 'list'}
        onClose={close}
        headline="Ringtone"
        actions={
          <>
            <Button variant="text" onClick={close}>Cancel</Button>
            <Button variant="text" disabled={!tone} onClick={close}>OK</Button>
          </>
        }
      >
        <div role="radiogroup" aria-label="Ringtone" style={{ display: 'grid', gap: 8 }}>
          {ringtones.map((t) => (
            <Radio key={t} name="ringtone" label={t} checked={tone === t} onChange={() => setTone(t)} />
          ))}
        </div>
      </Dialog>
      <Dialog
        open={which === 'persistent'}
        onClose={close}
        persistent
        headline="Finish setting up?"
        actions={
          <>
            <Button variant="text" onClick={close}>Later</Button>
            <Button variant="text" onClick={close}>Continue</Button>
          </>
        }
      >
        <p>Clicking the scrim does nothing here; Esc still closes it.</p>
      </Dialog>
      <Dialog
        open={which === 'full'}
        onClose={closeEvent}
        fullScreen
        headline="New event"
        actions={<Button variant="text" onClick={() => { setDraft({ title: '', place: '' }); close(); }}>Save</Button>}
      >
        <div style={{ display: 'grid', gap: 16 }}>
          <TextField label="Title" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
          <TextField label="Place" value={draft.place} onChange={(e) => setDraft({ ...draft, place: e.target.value })} />
          <TextField label="Notes" multiline rows={4} />
        </div>
      </Dialog>
      <Dialog
        open={discard}
        onClose={() => setDiscard(false)}
        headline="Discard this event?"
        actions={
          <>
            <Button variant="text" autoFocus onClick={() => setDiscard(false)}>Keep editing</Button>
            <Button
              variant="text"
              onClick={() => {
                setDiscard(false);
                setDraft({ title: '', place: '' });
                close();
              }}
            >
              Discard
            </Button>
          </>
        }
      />
    </>
  );
}

export function MenusDemo() {
  const [view, setView] = useState('Grid');
  const [cols, setCols] = useState<string[]>(['Name', 'Size']);
  const [last, setLast] = useState('Nothing yet');
  const toggle = (c: string) => setCols((cs) => (cs.includes(c) ? cs.filter((x) => x !== c) : [...cs, c]));
  const pick = (what: string) => () => setLast(what);
  return (
    <>
      <p className="lead">
        Vertical menus are popovers anchored to what opened them. Arrow keys, Home, End and typing a letter move between items; the right arrow opens a submenu and the left arrow leaves it; Esc and clicking outside close.
      </p>
      <p className="ydw-type-body-medium">Last chosen: {last}</p>
      <h2>Select: a text field that opens a menu</h2>
      <p>
        M3's text field dropdown menu, built as a select-only combobox: focus stays on the field while arrow keys, Home and End move through the options, typing jumps
        to a match, Enter or Space picks and Esc closes. Options can carry an icon and supporting text, and group under headings split by dividers rather than gaps,
        as M3 asks for menus under text fields.
      </p>
      <CheckoutForm />
      <SoftAndSearchableSelects />
      <h2>Standard and vibrant</h2>
      <div className="stage stage-row">
        <Menu aria-label="File actions" trigger={(p) => <IconButton {...p} icon={<Icon name="more_vert" />} aria-label="File actions" />}>
          <MenuItem label="Rename" icon={<Icon name="edit" />} onSelect={pick('Rename')} />
          <MenuItem label="Duplicate" icon={<Icon name="content_copy" />} trailingText="Ctrl D" onSelect={pick('Duplicate')} />
          <MenuItem label="Comments" icon={<Icon name="chat_bubble" />} badge={<Badge value={3} />} onSelect={pick('Comments')} />
          <MenuItem label="Open in" icon={<Icon name="open_in_new" />} trailingIcon={<Icon name="north_east" />} onSelect={pick('Open in')} />
          <MenuItem label="Redo" icon={<Icon name="redo" />} disabled />
        </Menu>
        <Menu aria-label="Share" vibrant trigger={(p) => <Button {...p} variant="tonal" icon={<Icon name="share" />}>Vibrant</Button>}>
          <MenuItem label="Copy link" icon={<Icon name="link" />} onSelect={pick('Copy link')} />
          <MenuItem label="Email" icon={<Icon name="mail" />} supporting="Opens your mail app" onSelect={pick('Email')} />
          <MenuItem label="Only me" icon={<Icon name="lock" />} selected single onSelect={pick('Only me')} />
        </Menu>
      </div>
      <h2>Groups, dividers and selection</h2>
      <div className="stage stage-row">
        <Menu aria-label="View options" trigger={(p) => <Button {...p} variant="outlined" icon={<Icon name="expand_more" />} trailingIcon>Grouped: {view}</Button>}>
          <MenuGroup label="Layout">
            {['Grid', 'List', 'Columns'].map((v) => (
              <MenuItem key={v} label={v} single selected={view === v} onSelect={() => setView(v)} />
            ))}
          </MenuGroup>
          <MenuGroup label="Columns shown">
            {['Name', 'Size', 'Modified'].map((c) => (
              <MenuItem key={c} label={c} selected={cols.includes(c)} onSelect={() => toggle(c)} />
            ))}
          </MenuGroup>
        </Menu>
        <Menu aria-label="Edit" trigger={(p) => <Button {...p} variant="outlined" icon={<Icon name="expand_more" />} trailingIcon>With dividers</Button>}>
          <MenuItem label="Cut" icon={<Icon name="content_cut" />} trailingText="Ctrl X" onSelect={pick('Cut')} />
          <MenuItem label="Copy" icon={<Icon name="content_copy" />} trailingText="Ctrl C" onSelect={pick('Copy')} />
          <MenuItem label="Paste" icon={<Icon name="content_paste" />} trailingText="Ctrl V" onSelect={pick('Paste')} />
          <MenuDivider />
          <MenuItem label="Select all" icon={<Icon name="select_all" />} trailingText="Ctrl A" onSelect={pick('Select all')} />
        </Menu>
        <Menu aria-label="Vibrant grouped" vibrant trigger={(p) => <Button {...p} variant="outlined" icon={<Icon name="expand_more" />} trailingIcon>Vibrant groups</Button>}>
          <MenuGroup>
            {['Grid', 'List'].map((v) => (
              <MenuItem key={v} label={v} single selected={view === v} onSelect={() => setView(v)} />
            ))}
          </MenuGroup>
          <MenuGroup>
            <MenuItem label="Show hidden files" selected={cols.includes('Hidden')} onSelect={() => toggle('Hidden')} />
          </MenuGroup>
        </Menu>
      </div>
      <h2>Submenus</h2>
      <div className="stage stage-row">
        <Menu aria-label="Format" trigger={(p) => <Button {...p} variant="outlined" icon={<Icon name="expand_more" />} trailingIcon>Format</Button>}>
          <MenuItem label="Bold" icon={<Icon name="format_bold" />} trailingText="Ctrl B" onSelect={pick('Bold')} />
          <SubMenu label="Text size" aria-label="Text size" icon={<Icon name="format_size" />}>
            {['Small', 'Normal', 'Large', 'Huge'].map((s) => (
              <MenuItem key={s} label={s} onSelect={pick(`Text size ${s}`)} />
            ))}
          </SubMenu>
          <SubMenu label="Align" aria-label="Align" icon={<Icon name="format_align_left" />}>
            <MenuItem label="Left" icon={<Icon name="format_align_left" />} onSelect={pick('Align left')} />
            <MenuItem label="Centre" icon={<Icon name="format_align_center" />} onSelect={pick('Align centre')} />
            <SubMenu label="More" aria-label="More alignment">
              <MenuItem label="Justify" onSelect={pick('Justify')} />
              <MenuItem label="Right" onSelect={pick('Align right')} />
            </SubMenu>
          </SubMenu>
          <MenuItem label="Clear formatting" icon={<Icon name="format_clear" />} onSelect={pick('Clear formatting')} />
        </Menu>
        <span className="ydw-type-body-medium">The open submenu takes the rounder, active shape; its parent turns squarer.</span>
      </div>
      <h2>Context menu</h2>
      <ContextMenu
        aria-label="Photo actions"
        target={
          <div className="stage" tabIndex={0} style={{ display: 'grid', placeItems: 'center', minHeight: 120 }}>
            <span className="ydw-type-body-medium">Right-click, long-press or press Shift+F10 here</span>
          </div>
        }
      >
        <MenuItem label="Open" icon={<Icon name="open_in_full" />} onSelect={pick('Open')} />
        <MenuItem label="Set as wallpaper" icon={<Icon name="wallpaper" />} onSelect={pick('Set as wallpaper')} />
        <MenuDivider />
        <MenuItem label="Delete" icon={<Icon name="delete" />} onSelect={pick('Delete')} />
      </ContextMenu>
      <h2>Baseline</h2>
      <div className="stage stage-row">
        <Menu aria-label="Sort" baseline trigger={(p) => <Button {...p} variant="text" icon={<Icon name="sort" />}>Sort (baseline)</Button>}>
          <MenuItem label="Name" icon={<Icon name="sort_by_alpha" />} onSelect={pick('Sort by name')} />
          <MenuItem label="Date" icon={<Icon name="event" />} onSelect={pick('Sort by date')} />
          <MenuDivider />
          <MenuItem label="Reverse order" icon={<Icon name="swap_vert" />} onSelect={pick('Reverse order')} />
        </Menu>
        <span className="ydw-type-body-medium">The pre-Expressive look, kept for existing products.</span>
      </div>
    </>
  );
}


