import { useMemo, useState } from 'react';
import { NavigationBar, NavigationBarItem } from '../../lib/components/navigation-bar/NavigationBar';
import { Tabs, TabPanel } from '../../lib/components/tabs/Tabs';
import { ButtonGroup } from '../../lib/components/button-group/ButtonGroup';
import { Button } from '../../lib/components/button/Button';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { SplitButton } from '../../lib/components/split-button/SplitButton';
import { MenuItem } from '../../lib/components/menu/Menu';
import { Toolbar } from '../../lib/components/toolbar/Toolbar';
import { Fab } from '../../lib/components/fab/Fab';
import { FabMenu } from '../../lib/components/fab-menu/FabMenu';
import { BottomSheet } from '../../lib/components/bottom-sheet/BottomSheet';
import { Search, type SearchResult } from '../../lib/components/search/Search';
import { List, ListItem } from '../../lib/components/list/List';
import { Badge } from '../../lib/components/badge/Badge';
import { Icon } from '../../lib/components/icon/Icon';
import { useSnackbar } from '../../lib/components/snackbar/Snackbar';

const dests = [
  ['home', 'Home'],
  ['explore', 'Explore'],
  ['bookmarks', 'Saved'],
  ['person', 'Profile'],
];

export function NavigationBarDemo() {
  const [active, setActive] = useState('Home');
  return (
    <>
      <p className="lead">Three to five destinations along the bottom of compact windows. On medium windows the label moves beside the icon.</p>
      {[false, true].map((horizontal) => (
        <section key={String(horizontal)}>
          <h2>{horizontal ? 'Horizontal items' : 'Vertical items'}</h2>
          <div className="stage" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ height: 120, display: 'grid', placeItems: 'center' }} className="ydw-type-body-large">{active}</div>
            <NavigationBar aria-label="Main" horizontal={horizontal}>
              {dests.map(([icon, label]) => (
                <NavigationBarItem key={label} icon={<Icon name={icon} />} label={label} active={active === label} onClick={() => setActive(label)} badge={label === 'Saved' ? <Badge value={4} label="4 new" /> : undefined} />
              ))}
            </NavigationBar>
          </div>
        </section>
      ))}
    </>
  );
}

const tabSet = [
  { id: 'flights', label: 'Flights', icon: <Icon name="flight" /> },
  { id: 'trips', label: 'Trips', icon: <Icon name="luggage" /> },
  { id: 'explore', label: 'Explore', icon: <Icon name="explore" /> },
];

export function TabsDemo() {
  const [primary, setPrimary] = useState('flights');
  const [secondary, setSecondary] = useState('overview');
  return (
    <>
      <p className="lead">Primary tabs switch between top-level views; secondary tabs work within one. The indicator slides on a spatial spring; arrow keys move between tabs.</p>
      <h2>Primary</h2>
      <div className="stage" style={{ padding: 0, overflow: 'hidden' }}>
        <Tabs idBase="demo-primary" aria-label="Travel" tabs={tabSet} value={primary} onChange={setPrimary} />
        {tabSet.map((t) => (
          <TabPanel key={t.id} idBase="demo-primary" id={t.id} active={primary === t.id}>
            <p style={{ padding: 24, margin: 0 }}>{t.label} content.</p>
          </TabPanel>
        ))}
      </div>
      <h2>Secondary</h2>
      <div className="stage" style={{ padding: 0, overflow: 'hidden' }}>
        <Tabs
          idBase="demo-secondary"
          variant="secondary"
          aria-label="Flight details"
          tabs={[{ id: 'overview', label: 'Overview' }, { id: 'seats', label: 'Seats' }, { id: 'baggage', label: 'Baggage allowance' }]}
          value={secondary}
          onChange={setSecondary}
        />
        {['overview', 'seats', 'baggage'].map((id) => (
          <TabPanel key={id} idBase="demo-secondary" id={id} active={secondary === id}>
            <p style={{ padding: 24, margin: 0 }}>Details for {id}.</p>
          </TabPanel>
        ))}
      </div>
    </>
  );
}

export function ButtonGroupsDemo() {
  const [format, setFormat] = useState<Record<string, boolean>>({ bold: true });
  const [range, setRange] = useState('Week');
  return (
    <>
      <p className="lead">Standard groups space buttons apart, and a pressed button widens while its neighbours give way. Connected groups replace segmented buttons.</p>
      <h2>Standard</h2>
      <div className="stage stage-col">
        <ButtonGroup aria-label="Formatting">
          {[['bold', 'format_bold'], ['italic', 'format_italic'], ['underline', 'format_underlined']].map(([f, icon]) => (
            <IconButton key={f} variant="tonal" icon={<Icon name={icon} />} aria-label={f} selected={!!format[f]} onClick={() => setFormat((s) => ({ ...s, [f]: !s[f] }))} />
          ))}
        </ButtonGroup>
        <ButtonGroup aria-label="Playback">
          <Button variant="tonal" icon={<Icon name="skip_previous" />}>Back</Button>
          <Button icon={<Icon name="play_arrow" />}>Play</Button>
          <Button variant="tonal" icon={<Icon name="skip_next" />}>Next</Button>
        </ButtonGroup>
      </div>
      <h2>Connected</h2>
      <div className="stage" style={{ maxWidth: 420 }}>
        <ButtonGroup connected aria-label="Range">
          {['Day', 'Week', 'Month', 'Year'].map((r) => (
            <Button key={r} variant="tonal" selected={range === r} onClick={() => setRange(r)}>{r}</Button>
          ))}
        </ButtonGroup>
      </div>
    </>
  );
}

export function SplitButtonDemo() {
  const show = useSnackbar();
  return (
    <>
      <p className="lead">A primary action beside a menu of related ones. While the menu is open the trailing half turns round and its chevron flips.</p>
      <div className="stage stage-row">
        {(['filled', 'tonal', 'elevated', 'outlined'] as const).map((v) => (
          <SplitButton
            key={v}
            variant={v}
            label="Send"
            icon={<Icon name="send" />}
            onClick={() => show('Sent')}
            menu={
              <>
                <MenuItem label="Schedule send" icon={<Icon name="schedule_send" />} onSelect={() => show('Scheduled for tomorrow, 09:00')} />
                <MenuItem label="Save draft" icon={<Icon name="drafts" />} onSelect={() => show('Draft saved')} />
              </>
            }
          />
        ))}
      </div>
      <div className="stage stage-row">
        <SplitButton size="m" label="Export" icon={<Icon name="download" />} menu={<><MenuItem label="As PDF" /><MenuItem label="As image" /></>} />
      </div>
    </>
  );
}

export function ToolbarsDemo() {
  const [mode, setMode] = useState('draw');
  const tools = ['draw', 'ink_highlighter', 'ink_eraser', 'shapes'];
  return (
    <>
      <p className="lead">Floating toolbars are pills over content, optionally with a FAB beside them. Docked toolbars span the bottom edge and replace the bottom app bar.</p>
      <h2>Floating</h2>
      <div className="stage stage-col" style={{ alignItems: 'center' }}>
        <Toolbar aria-label="Drawing tools" fab={<Fab icon={<Icon name="add" />} aria-label="New page" />}>
          {tools.map((t) => <IconButton key={t} icon={<Icon name={t} />} aria-label={t.replace(/_/g, ' ')} selected={mode === t} onClick={() => setMode(t)} />)}
        </Toolbar>
        <Toolbar aria-label="Drawing tools, vibrant" vibrant>
          {tools.map((t) => <IconButton key={t} icon={<Icon name={t} />} aria-label={t.replace(/_/g, ' ')} selected={mode === t} onClick={() => setMode(t)} />)}
        </Toolbar>
      </div>
      <h2>Docked</h2>
      <div className="stage" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ height: 96 }} />
        <Toolbar type="docked" aria-label="Message actions">
          {['archive', 'delete', 'mark_email_unread', 'snooze', 'more_vert'].map((t) => <IconButton key={t} icon={<Icon name={t} />} aria-label={t.replace(/_/g, ' ')} />)}
        </Toolbar>
      </div>
    </>
  );
}

export function FabMenuDemo() {
  const show = useSnackbar();
  return (
    <>
      <p className="lead">A FAB that opens into related actions. It morphs into a round close button and the items spring up one after another.</p>
      <div className="stage" style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'flex-end', minHeight: 360 }}>
        <FabMenu
          icon={<Icon name="add" />}
          aria-label="Create"
          items={[
            { icon: <Icon name="description" />, label: 'Document', onClick: () => show('New document') },
            { icon: <Icon name="table" />, label: 'Spreadsheet', onClick: () => show('New spreadsheet') },
            { icon: <Icon name="slideshow" />, label: 'Presentation', onClick: () => show('New presentation') },
            { icon: <Icon name="folder" />, label: 'Folder', onClick: () => show('New folder') },
          ]}
        />
      </div>
    </>
  );
}

export function BottomSheetDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <p className="lead">A modal sheet from the bottom edge. Drag the handle down to dismiss; the release velocity carries into the spring, so a flick closes it.</p>
      <div className="stage">
        <Button onClick={() => setOpen(true)}>Open bottom sheet</Button>
      </div>
      <BottomSheet open={open} onClose={() => setOpen(false)} aria-label="Share">
        <List aria-label="Share options">
          {[['link', 'Copy link'], ['mail', 'Email'], ['print', 'Print'], ['qr_code', 'Show QR code']].map(([icon, label]) => (
            <ListItem key={label} headline={label} leading={<Icon name={icon} />} onClick={() => setOpen(false)} />
          ))}
        </List>
      </BottomSheet>
    </>
  );
}

const places: SearchResult[] = ['Lisbon', 'Lima', 'Lille', 'Lyon', 'Ljubljana', 'Oslo', 'Osaka', 'Ottawa'].map((p) => ({ id: p, label: p, supporting: 'City', icon: <Icon name="location_on" /> }));

export function SearchDemo() {
  const [q, setQ] = useState('');
  const [picked, setPicked] = useState('');
  const results = useMemo(() => (q ? places.filter((p) => p.label.toLowerCase().startsWith(q.toLowerCase())) : places.slice(0, 4).map((p) => ({ ...p, icon: <Icon name="history" />, supporting: 'Recent' }))), [q]);
  return (
    <>
      <p className="lead">A search bar that opens into a docked view of suggestions. It's a combobox: arrow keys move through results, Enter picks one, Esc clears and then closes.</p>
      <div className="stage" style={{ minHeight: 420 }}>
        <Search placeholder="Search cities" value={q} onChange={setQ} results={results} onSelect={(r) => { setPicked(r.label); setQ(r.label); }} trailing={<IconButton icon={<Icon name="mic" />} aria-label="Voice search" />} />
        {picked && <p className="ydw-type-body-large">Picked: {picked}</p>}
      </div>
    </>
  );
}
