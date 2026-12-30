export interface Snippet {
  title?: string;
  code: string;
  /** Wraps long lines and scrolls inside a fixed height, for a whole document. */
  markdown?: boolean;
}

/** Code to copy for each component page, keyed by registry id. The first snippet carries the imports; later ones import only what they add. */
export const usage: Record<string, Snippet[]> = {
  shape: [
    {
      title: 'An icon or initials on a shape',
      code: `import { ShapeBadge } from '@dimwitlabs/youdimwit';

<ShapeBadge shape="cookie9Sided" icon="palette" size={72} tone="strong" />
<ShapeBadge shape="sunny" monogram="AL" label="Ada Lovelace" />`,
    },
    {
      title: 'Any shape as an SVG path',
      code: `import { materialShapes, polygonToSvgPath } from '@dimwitlabs/youdimwit';

// The path fits a 100 by 100 box. Use it as a fill, or as a clip for a picture.
<svg viewBox="0 0 100 100" width={96} height={96} fill="var(--md-sys-color-primary)">
  <path d={polygonToSvgPath(materialShapes.heart, 100)} />
</svg>`,
    },
    {
      title: 'Morph one shape into another',
      code: `import { materialShapes, Morph, morphToSvgPath } from '@dimwitlabs/youdimwit';

const morph = new Morph(materialShapes.circle, materialShapes.flower);

// progress runs from 0 (the first shape) to 1 (the second); drive it with animateSpring.
<path d={morphToSvgPath(morph, progress, 100)} />`,
    },
  ],
  buttons: [
    {
      code: `import { Button, Icon } from '@dimwitlabs/youdimwit';

<Button onClick={save}>Save</Button>
<Button variant="tonal" icon={<Icon name="add" />}>New list</Button>`,
    },
    {
      title: 'Variants',
      code: `<Button variant="filled">Filled</Button>
<Button variant="tonal">Tonal</Button>
<Button variant="elevated">Elevated</Button>
<Button variant="outlined">Outlined</Button>
<Button variant="text">Text</Button>`,
    },
    {
      title: 'Toggle',
      code: `import { useState } from 'react';

function SaveToggle() {
  const [saved, setSaved] = useState(false);
  return (
    <Button variant="tonal" icon={<Icon name="bookmark" />} selected={saved} onClick={() => setSaved(!saved)}>
      {saved ? 'Saved' : 'Save'}
    </Button>
  );
}`,
    },
    {
      title: 'Sizes and shape',
      code: `<Button size="xs">Extra small</Button>
<Button size="m" shape="square">Medium, square</Button>
<Button size="xl" icon={<Icon name="call" />}>Call</Button>
<Button variant="outlined" icon={<Icon name="expand_more" />} trailingIcon>Sort by</Button>`,
    },
    {
      title: 'As a link',
      code: `<Button href="/docs">Read the docs</Button>
<Button href="/report.pdf" download variant="outlined">Download report</Button>`,
    },
    {
      title: 'Danger tone, beyond M3',
      code: `<Button tone="danger">Delete course</Button>
<Button tone="danger" variant="text">Remove</Button>
<IconButton tone="danger" icon={<Icon name="delete" />} aria-label="Delete" />`,
    },
    {
      title: 'Loading and full width',
      code: `<Button loading={saving} onClick={save}>Save changes</Button>
<Button fullWidth type="submit">Sign in</Button>`,
    },
  ],

  'icon-buttons': [
    {
      code: `import { IconButton, Icon, Tooltip } from '@dimwitlabs/youdimwit';

<Tooltip text="Add to favourites">
  <IconButton icon={<Icon name="favorite" />} aria-label="Add to favourites" onClick={save} />
</Tooltip>`,
    },
    {
      title: 'Variants',
      code: `<IconButton icon={<Icon name="edit" />} aria-label="Edit" />
<IconButton variant="filled" icon={<Icon name="send" />} aria-label="Send" />
<IconButton variant="tonal" icon={<Icon name="share" />} aria-label="Share" />
<IconButton variant="outlined" icon={<Icon name="delete" />} aria-label="Delete" />`,
    },
    {
      title: 'Toggle',
      code: `import { useState } from 'react';

function Pin() {
  const [pinned, setPinned] = useState(false);
  return (
    <IconButton variant="tonal" icon={<Icon name="push_pin" />} aria-label="Pin" selected={pinned} onClick={() => setPinned(!pinned)} />
  );
}`,
    },
    {
      title: 'Size, width, shape and links',
      code: `<IconButton size="l" width="wide" shape="square" variant="filled" icon={<Icon name="mic" />} aria-label="Record" />
<IconButton href="https://m3.material.io" target="_blank" rel="noreferrer" icon={<Icon name="open_in_new" />} aria-label="Open the spec" />`,
    },
  ],

  fab: [
    {
      code: `import { Fab, Icon } from '@dimwitlabs/youdimwit';

<Fab icon={<Icon name="edit" />} aria-label="Compose" onClick={compose} />`,
    },
    {
      title: 'Colours and sizes',
      code: `<Fab color="secondary-container" size="m" icon={<Icon name="add" />} aria-label="New" />
<Fab color="tertiary" size="l" icon={<Icon name="navigation" />} aria-label="Start route" />
<Fab lowered icon={<Icon name="add" />} aria-label="New, on a surface" />`,
    },
  ],

  'extended-fab': [
    {
      code: `import { Fab, Icon } from '@dimwitlabs/youdimwit';

<Fab icon={<Icon name="edit" />} label="Compose" onClick={compose} />`,
    },
    {
      title: 'Label on wide windows only',
      code: `<Fab icon={<Icon name="edit" />} label="Compose" expanded="auto" />`,
    },
    {
      title: 'Collapse while scrolling',
      code: `function ComposeFab({ scrolled }: { scrolled: boolean }) {
  return <Fab icon={<Icon name="edit" />} label="Compose" expanded={!scrolled} />;
}`,
    },
    {
      title: 'Colour, size, label only',
      code: `<Fab color="tertiary-container" size="m" icon={<Icon name="navigation" />} label="Start" />
<Fab label="Reply all" />`,
    },
  ],

  chips: [
    {
      code: `import { Chip, ChipSet, Icon } from '@dimwitlabs/youdimwit';

<ChipSet label="Actions">
  <Chip icon={<Icon name="event" />} onClick={addToCalendar}>Add to calendar</Chip>
  <Chip variant="suggestion">Sounds good</Chip>
</ChipSet>`,
    },
    {
      title: 'Filter',
      code: `import { useState } from 'react';

function Filters() {
  const [open, setOpen] = useState(false);
  return (
    <Chip variant="filter" selected={open} onClick={() => setOpen(!open)}>
      Open now
    </Chip>
  );
}`,
    },
    {
      title: 'Input, with remove',
      code: `function Tags() {
  const [tags, setTags] = useState(['Design', 'React']);
  return (
    <ChipSet label="Tags">
      {tags.map((t) => (
        <Chip key={t} variant="input" icon={<Icon name="sell" />} onRemove={() => setTags(tags.filter((x) => x !== t))}>
          {t}
        </Chip>
      ))}
    </ChipSet>
  );
}`,
    },
    {
      title: 'A second target that opens a menu',
      code: `import { ChipAction, Menu, MenuItem } from '@dimwitlabs/youdimwit';

function Distance() {
  const [distance, setDistance] = useState<string | null>(null);
  return (
    <Menu
      aria-label="Distance"
      trigger={(p) => (
        <Chip
          variant="filter"
          selected={distance !== null}
          onClick={() => setDistance(distance ? null : '5 km')}
          action={<ChipAction {...p} icon="arrow_drop_down" aria-label="Choose a distance" />}
        >
          {distance ?? 'Distance'}
        </Chip>
      )}
    >
      {['1 km', '5 km', '20 km'].map((d) => (
        <MenuItem key={d} label={d} single selected={distance === d} onSelect={() => setDistance(d)} />
      ))}
    </Menu>
  );
}`,
    },
    {
      title: 'As a link',
      code: `<Chip href="/recipes">Recipes</Chip>`,
    },
  ],

  cards: [
    {
      code: `import { Card } from '@dimwitlabs/youdimwit';

<Card variant="elevated">
  <h3>Lisbon</h3>
  <p>Five days, two people</p>
</Card>`,
    },
    {
      title: 'The whole card as one target',
      code: `<Card variant="outlined" href="/trips/lisbon">Lisbon</Card>
<Card variant="filled" onClick={openTrip}>Porto</Card>`,
    },
    {
      title: 'Offset, a brand option outside M3',
      code: `<Card offset href="/trips/lisbon">Lisbon</Card>`,
    },
    {
      title: 'Your own corner and shadow',
      code: `:root {
  --ydw-card-corner: 28px;
  --ydw-card-shadow: 0 8px 24px rgb(0 0 0 / 0.12); /* elevated cards */
}`,
    },
  ],

  lists: [
    {
      code: `import { List, ListItem, Icon } from '@dimwitlabs/youdimwit';

<List aria-label="Contacts">
  <ListItem headline="Ada Lovelace" supporting="Mathematician" leading={<Icon name="person" />} href="/people/ada" />
  <ListItem headline="Alan Turing" supporting="Computer scientist" leading={<Icon name="person" />} trailingText="2h" onClick={openAlan} />
</List>`,
    },
    {
      title: 'Selection controls',
      code: `import { useState } from 'react';
import { Switch } from '@dimwitlabs/youdimwit';

function WifiRow() {
  const [on, setOn] = useState(true);
  return (
    <List aria-label="Connections">
      <ListItem control headline="Wi-Fi" leading={<Icon name="wifi" />} trailing={<Switch checked={on} onChange={(e) => setOn(e.target.checked)} />} />
    </List>
  );
}`,
    },
    {
      title: 'Expanding groups, segmented',
      code: `import { ListGroup } from '@dimwitlabs/youdimwit';

<List segmented aria-label="Settings">
  <ListGroup headline="Notifications" leading={<Icon name="notifications" />}>
    <ListItem headline="Email" href="/settings/email" />
    <ListItem headline="Push" href="/settings/push" />
  </ListGroup>
</List>`,
    },
    {
      title: 'Two-line value, new tab',
      code: `<ListItem headline="Index fund" supporting="412 units" trailingText="£3,200" trailingSupporting="+21%" href="/holdings/index" />
<ListItem headline="Annual filing" trailing={<Icon name="open_in_new" />} href="https://example.com/filing" target="_blank" rel="noreferrer" />`,
    },
    {
      title: 'One row on its own',
      code: `<ListItem as="div" headline="June statement" supporting="PDF, 240 KB" href="/june.pdf" download />`,
    },
  ],

  'text-fields': [
    {
      code: `import { useState } from 'react';
import { TextField } from '@dimwitlabs/youdimwit';

function Name() {
  const [name, setName] = useState('');
  return <TextField label="Name" value={name} onChange={(e) => setName(e.target.value)} />;
}`,
    },
    {
      title: 'Outlined, icons and help',
      code: `import { Icon } from '@dimwitlabs/youdimwit';

<TextField variant="outlined" label="Email" type="email" leading={<Icon name="mail" />} supporting="We never share it" />
<TextField label="Password" type="password" error="At least 8 characters" />`,
    },
    {
      title: 'Prefix, suffix, length',
      code: `<TextField label="Price" prefix="£" inputMode="decimal" />
<TextField label="Weight" suffix="kg" />
<TextField label="Username" maxLength={20} />`,
    },
    {
      title: 'Multiline',
      code: `<TextField multiline label="Message" />
<TextField multiline textArea rows={6} label="Feedback" variant="outlined" />`,
    },
    {
      title: 'Soft, sticker and password reveal, beyond M3',
      code: `<TextField variant="soft" label="Display name" supporting="Shown on your notes" />
<TextField variant="sticker" label="Paste a video link" trailing={<Button>Start</Button>} />
<TextField label="Password" type="password" reveal />`,
    },
    {
      title: 'Counter, compact, clear and format',
      code: `<TextField label="Note" maxLength={80} counter="near-limit" />
<TextField variant="soft" compact hideLabel label="Search" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} onClear={() => setQ('')} />
<TextField label="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} format={(v) => (v ? Number(v).toLocaleString('en-IN') : v)} />
<TextField label="Email" type="email" required showValidation />`,
    },
  ],

  checkbox: [
    {
      code: `import { useState } from 'react';
import { Checkbox } from '@dimwitlabs/youdimwit';

function Terms() {
  const [agreed, setAgreed] = useState(false);
  return <Checkbox label="I agree to the terms" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />;
}`,
    },
    {
      title: 'Indeterminate and error',
      code: `<Checkbox label="Select all" checked={false} indeterminate onChange={selectAll} />
<Checkbox label="Required" error />`,
    },
    {
      title: 'With a line under the label',
      code: `<Checkbox label="Upgrade automatically" supporting="New versions install overnight." />`,
    },
  ],

  'radio-button': [
    {
      code: `import { useState } from 'react';
import { Radio } from '@dimwitlabs/youdimwit';

function Delivery() {
  const [speed, setSpeed] = useState('Standard');
  return (
    <div role="radiogroup" aria-label="Delivery">
      {['Standard', 'Express', 'Next day'].map((s) => (
        <Radio key={s} name="delivery" value={s} label={s} checked={speed === s} onChange={() => setSpeed(s)} />
      ))}
    </div>
  );
}`,
    },
    {
      title: 'With a line under the label',
      code: `<Radio name="plan" label="Yearly" supporting="Two months free." />`,
    },
  ],

  switch: [
    {
      code: `import { useState } from 'react';
import { Switch } from '@dimwitlabs/youdimwit';

function DarkMode() {
  const [dark, setDark] = useState(false);
  return <Switch label="Dark theme" checked={dark} onChange={(e) => setDark(e.target.checked)} />;
}`,
    },
    {
      title: 'Icons on the handle',
      code: `<Switch label="Notifications" icons defaultChecked />
<Switch label="Wi-Fi" icons="selected" />`,
    },
    {
      title: 'With a line under the label',
      code: `<Switch label="Weekly summary" supporting="An email every Monday morning." />`,
    },
  ],

  dialogs: [
    {
      code: `import { useState } from 'react';
import { Dialog, Button } from '@dimwitlabs/youdimwit';

function DiscardDraft() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outlined" onClick={() => setOpen(true)}>Discard</Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        headline="Discard draft?"
        actions={
          <>
            <Button variant="text" onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="text" onClick={() => { discard(); setOpen(false); }}>Discard</Button>
          </>
        }
      >
        Your changes will be lost.
      </Dialog>
    </>
  );
}`,
    },
    {
      title: 'Icon, safe default, stacked actions',
      code: `import { Icon } from '@dimwitlabs/youdimwit';

<Dialog
  open={open}
  onClose={close}
  icon={<Icon name="delete" />}
  headline="Delete 3 photos?"
  stackedActions
  persistent
  actions={
    <>
      <Button variant="text" onClick={remove}>Delete from all devices</Button>
      <Button variant="text" onClick={close} autoFocus>Keep them</Button>
    </>
  }
>
  They are removed from every device signed in to this account.
</Dialog>`,
    },
    {
      title: 'Set width, no headline',
      code: `<Dialog open={open} onClose={close} width={800} aria-label="Knowledge graph">
  <Graph />
</Dialog>`,
    },
    {
      title: 'Full screen on phones',
      code: `<Dialog fullScreen open={open} onClose={close} headline="New event" actions={<Button variant="text" onClick={save}>Save</Button>}>
  <EventForm />
</Dialog>`,
    },
    {
      title: 'Steps and a footer, beyond M3',
      code: `<Dialog
  fullScreen
  open={open}
  onClose={close}
  headline="Add a deposit"
  steps={['Kind', 'Details', 'Check']}
  step={1}
  footer={
    <>
      <Button variant="text" tone="danger" style={{ marginInlineEnd: 'auto' }} onClick={remove}>Remove</Button>
      <Button variant="text" onClick={back}>Back</Button>
      <Button onClick={next}>Next</Button>
    </>
  }
>
  <DepositForm />
</Dialog>`,
    },
    {
      title: 'Deleting something',
      code: `<Dialog
  open={open}
  onClose={close}
  tone="danger"
  icon={<Icon name="delete" />}
  headline="Delete this account?"
  actions={<><Button variant="text" autoFocus onClick={close}>Keep it</Button><Button tone="danger" onClick={remove}>Delete</Button></>}
>
  This cannot be undone.
</Dialog>`,
    },
    {
      title: 'A close button, and where focus starts',
      code: `const name = useRef<HTMLInputElement>(null);

<Dialog open={open} onClose={close} close="end" headline="Rename" initialFocus={name} actions={<Button onClick={save}>Save</Button>}>
  <TextField ref={name} label="Name" />
</Dialog>`,
    },
  ],

  menus: [
    {
      code: `import { Menu, MenuItem, IconButton, Icon } from '@dimwitlabs/youdimwit';

<Menu aria-label="File actions" trigger={(p) => <IconButton {...p} icon={<Icon name="more_vert" />} aria-label="File actions" />}>
  <MenuItem label="Rename" icon={<Icon name="edit" />} onSelect={rename} />
  <MenuItem label="Duplicate" icon={<Icon name="content_copy" />} trailingText="Ctrl D" onSelect={duplicate} />
</Menu>`,
    },
    {
      title: 'Selectable items in groups',
      code: `import { useState } from 'react';
import { MenuGroup, Button } from '@dimwitlabs/youdimwit';

function ViewMenu() {
  const [view, setView] = useState('Grid');
  const [hidden, setHidden] = useState(false);
  return (
    <Menu aria-label="View" trigger={(p) => <Button {...p} variant="outlined" icon={<Icon name="expand_more" />} trailingIcon>View</Button>}>
      <MenuGroup label="Layout">
        {['Grid', 'List'].map((v) => (
          <MenuItem key={v} label={v} single selected={view === v} onSelect={() => setView(v)} />
        ))}
      </MenuGroup>
      <MenuGroup>
        <MenuItem label="Show hidden files" selected={hidden} onSelect={() => setHidden(!hidden)} />
      </MenuGroup>
    </Menu>
  );
}`,
    },
    {
      title: 'The check at the end',
      code: `<MenuItem label="Savings" icon={<Icon name="savings" />} check="end" single selected={account === 'savings'} onSelect={() => setAccount('savings')} />`,
    },
    {
      title: 'Submenus and context menus',
      code: `import { ContextMenu, MenuDivider, SubMenu } from '@dimwitlabs/youdimwit';

<ContextMenu aria-label="Photo" target={<img src="/photo.jpg" alt="Harbour at dusk" />}>
  <MenuItem label="Copy" icon={<Icon name="content_copy" />} onSelect={copy} />
  <MenuDivider />
  <SubMenu label="Rotate" aria-label="Rotate" icon={<Icon name="rotate_right" />}>
    <MenuItem label="Left" onSelect={rotateLeft} />
    <MenuItem label="Right" onSelect={rotateRight} />
  </SubMenu>
</ContextMenu>`,
    },
    {
      title: 'Select, with grouped options',
      code: `import { Select, type SelectOption } from '@dimwitlabs/youdimwit';

const countries: SelectOption[] = [
  { value: 'gb', label: 'United Kingdom', group: 'Europe' },
  { value: 'fr', label: 'France', group: 'Europe' },
  { value: 'jp', label: 'Japan', group: 'Asia' },
];

function Country() {
  const [country, setCountry] = useState<string | null>(null);
  return <Select label="Country" options={countries} value={country} onChange={setCountry} supporting="Where we deliver" />;
}`,
    },
    {
      title: 'Soft select, search and badges, beyond M3',
      code: `const models: SelectOption[] = [
  { value: 'large', label: 'Large', group: 'Recommended', badge: 'Best' },
  { value: 'oak', label: 'Oak', group: 'Everything else' },
];

// The search box appears by itself past 12 options.
<Select variant="soft" search label="Model" options={models} value={model} onChange={setModel} groupTone={{ Recommended: 'primary' }} />
<Select variant="soft" compact label="Sort by" options={orders} value={order} onChange={setOrder} />
<Select variant="soft" compact hideLabel label="Sort by" options={orders} value={order} onChange={setOrder} />`,
    },
    {
      title: 'An account menu',
      code: `<Menu
  aria-label="Account"
  width={272}
  header={<strong>Ada Lovelace</strong>}
  footer={<ThemeSwitch />}
  trigger={(props) => <Avatar {...props} name="Ada Lovelace" aria-label="Account" />}
>
  <MenuItem label="Settings" href="/settings" />
  <MenuItem label="Log out" tone="danger" onSelect={logOut} />
</Menu>`,
    },
  ],

  snackbar: [
    {
      code: `import { SnackbarHost, useSnackbar, Button } from '@dimwitlabs/youdimwit';

<SnackbarHost>
  <App />
</SnackbarHost>

function ArchiveButton() {
  const show = useSnackbar();
  return <Button onClick={() => show('Conversation archived')}>Archive</Button>;
}`,
    },
    {
      title: 'With an action',
      code: `function DeleteButton() {
  const show = useSnackbar();
  const remove = () => show('Photo deleted', { action: 'Undo', onAction: restore });
  return <Button onClick={remove}>Delete</Button>;
}`,
    },
    {
      title: 'Long action, until dismissed',
      code: `show('Couldn’t connect. Your changes are saved on this device.', { action: 'Try again', onAction: retry, actionOnNewLine: true, duration: 0 });`,
    },
    {
      title: 'Tones and shape, beyond M3',
      code: `show('Saved', { tone: 'success' });
show('Could not save', { tone: 'error' }); // stays until closed
show('Saving your notes', { tone: 'loading', shape: 'pill' });`,
    },
    {
      title: 'From outside a component',
      code: `import { snackbar } from '@dimwitlabs/youdimwit';

// Shows in the app's SnackbarHost.
async function makeCourse(url: string) {
  const s = snackbar('Reading the video', { tone: 'loading' });
  try {
    await post('/courses', { url });
    s.update('Course ready', { tone: 'success' });
  } catch {
    s.update('The key was refused', { tone: 'error', action: { label: 'Settings', href: '/settings' } });
  }
}`,
    },
    {
      title: 'Several at once, beyond M3',
      code: `<SnackbarHost max={3}>
  <App />
</SnackbarHost>`,
    },
  ],

  tooltips: [
    {
      code: `import { Tooltip, IconButton, Icon } from '@dimwitlabs/youdimwit';

<Tooltip text="Version history">
  <IconButton icon={<Icon name="history" />} aria-label="Version history" />
</Tooltip>`,
    },
    {
      title: 'Below, for a top app bar',
      code: `<Tooltip text="Search" placement="below">
  <IconButton icon={<Icon name="search" />} aria-label="Search" />
</Tooltip>`,
    },
    {
      title: 'Rich',
      code: `import { Button } from '@dimwitlabs/youdimwit';

<Tooltip
  subhead="Shared drives"
  supporting="Files here belong to your team, not to you."
  actions={<Button variant="text" onClick={learnMore}>Learn more</Button>}
  persistent
>
  <Button variant="text" icon={<Icon name="info" />}>About</Button>
</Tooltip>`,
    },
    {
      title: 'On a disabled button, a tag or text',
      code: `<Tooltip text="Add an entry first" wrap><Button disabled={!entries.length}>Export</Button></Tooltip>
<Tooltip text="Replies in a fixed shape" wrap><Tag>JSON mode</Tag></Tooltip>
<Tooltip text="12 June 2026, 14:05">2 hours ago</Tooltip>`,
    },
    {
      title: 'Without the wait',
      code: `<Tooltip instant text="Delete"><IconButton icon={<Icon name="delete" />} aria-label="Delete" /></Tooltip>`,
    },
  ],

  badges: [
    {
      code: `import { Badge, BadgedIcon, Icon } from '@dimwitlabs/youdimwit';

<BadgedIcon icon={<Icon name="mail" />} badge={<Badge value={3} label="3 unread" />} />`,
    },
    {
      title: 'Small dot, and a cap',
      code: `<BadgedIcon icon={<Icon name="notifications" />} badge={<Badge label="New alerts" />} />
<Badge value={1200} max={999} label="1200 unread" />`,
    },
  ],

  divider: [
    {
      code: `import { Divider } from '@dimwitlabs/youdimwit';

<Divider />
<Divider inset="start" />
<Divider vertical />`,
    },
    {
      title: 'With a label',
      code: `<Divider label="or" />`,
    },
  ],

  'progress-indicators': [
    {
      code: `import { CircularProgress, LinearProgress } from '@dimwitlabs/youdimwit';

<LinearProgress value={0.4} aria-label="Uploading photos" />
<CircularProgress aria-label="Loading" />`,
    },
    {
      title: 'Wavy and thick',
      code: `<LinearProgress wavy value={0.7} aria-label="Downloading" />
<LinearProgress wavy wavelength={20} amplitude={2} value={0.7} aria-label="Downloading" />
<LinearProgress thick aria-label="Syncing" />
<CircularProgress wavy value={0.25} size={48} aria-label="Exporting" />`,
    },
    {
      title: 'Inside a button',
      code: `import { Button } from '@dimwitlabs/youdimwit';

<Button disabled icon={<CircularProgress size={18} thickness={2} track={false} aria-label="Saving" />}>Saving</Button>`,
    },
    {
      title: 'With a label, a value or a centre',
      code: `<LinearProgress aria-label="Accuracy" value={0.8} label="Accuracy" valueText="4/5" />
<CircularProgress aria-label="Score, 8 of 10" value={0.8} size={144} thickness={8}>8/10</CircularProgress>`,
    },
  ],

  'loading-indicator': [
    {
      code: `import { LoadingIndicator } from '@dimwitlabs/youdimwit';

<LoadingIndicator aria-label="Loading messages" />
<LoadingIndicator contained size={64} aria-label="Refreshing" />`,
    },
  ],

  'navigation-bar': [
    {
      code: `import { NavigationBar, NavigationBarItem, Icon, Badge } from '@dimwitlabs/youdimwit';

<NavigationBar aria-label="Main">
  <NavigationBarItem icon={<Icon name="home" />} label="Home" href="/" active />
  <NavigationBarItem icon={<Icon name="mail" />} label="Inbox" href="/inbox" badge={<Badge value={4} label="4 unread" />} />
  <NavigationBarItem icon={<Icon name="person" />} label="Profile" href="/me" />
</NavigationBar>`,
    },
    {
      title: 'Horizontal items, hidden on scroll',
      code: `<NavigationBar aria-label="Main" horizontal hideOnScroll>
  <NavigationBarItem icon={<Icon name="home" />} label="Home" href="/" active />
  <NavigationBarItem icon={<Icon name="search" />} label="Search" href="/search" />
</NavigationBar>`,
    },
    {
      title: 'Item layout from its own width',
      code: `<NavigationBar aria-label="Main" horizontal="auto">
  <NavigationBarItem icon={<Icon name="home" />} label="Home" href="/" active />
  <NavigationBarItem icon={<Icon name="search" />} label="Search" href="/search" />
</NavigationBar>`,
    },
  ],

  'navigation-rail': [
    {
      code: `import { useState } from 'react';
import { NavigationRail, NavigationRailItem, IconButton, Icon } from '@dimwitlabs/youdimwit';

function Rail() {
  const [expanded, setExpanded] = useState(false);
  return (
    <NavigationRail
      aria-label="Main"
      expanded={expanded}
      header={<IconButton icon={<Icon name={expanded ? 'menu_open' : 'menu'} />} aria-label="Menu" onClick={() => setExpanded(!expanded)} />}
    >
      <NavigationRailItem icon={<Icon name="inbox" />} label="Inbox" href="/inbox" active />
      <NavigationRailItem icon={<Icon name="send" />} label="Sent" href="/sent" />
    </NavigationRail>
  );
}`,
    },
    {
      title: 'Sections, when expanded',
      code: `import { NavigationRailSection } from '@dimwitlabs/youdimwit';

<NavigationRail aria-label="Main" expanded>
  <NavigationRailItem icon={<Icon name="inbox" />} label="Inbox" href="/inbox" active />
  <NavigationRailSection label="Labels">
    <NavigationRailItem icon={<Icon name="label" />} label="Family" href="/labels/family" />
  </NavigationRailSection>
</NavigationRail>`,
    },
    {
      title: 'Modal, on compact windows',
      code: `<NavigationRail aria-label="Main" modal open={open} onClose={() => setOpen(false)}>
  <NavigationRailItem icon={<Icon name="inbox" />} label="Inbox" href="/inbox" />
</NavigationRail>`,
    },
    {
      title: 'Modal over one region of the page',
      code: `<div style={{ position: 'relative', display: 'flex', height: 560 }}>
  <NavigationRail aria-label="Main" modal contained open={open} onClose={() => setOpen(false)}>
    <NavigationRailItem icon={<Icon name="inbox" />} label="Inbox" href="/inbox" />
  </NavigationRail>
  <main style={{ flex: 1 }}>{content}</main>
</div>`,
    },
    {
      title: 'Brand and footer',
      code: `<NavigationRail
  aria-label="Main"
  expanded={expanded}
  brand={<><Logo />{expanded && 'Ledger'}</>}
  footer={<><Avatar name="Ada Lovelace" size={32} />{expanded && 'Ada Lovelace'}</>}
>
  <NavigationRailItem icon={<Icon name="home" />} label="Home" href="/" active />
</NavigationRail>`,
    },
  ],

  'app-bars': [
    {
      code: `import { TopAppBar, IconButton, Icon } from '@dimwitlabs/youdimwit';

<TopAppBar
  title="Photos"
  leading={<IconButton icon={<Icon name="arrow_back" />} aria-label="Back" onClick={goBack} />}
  trailing={<IconButton icon={<Icon name="more_vert" />} aria-label="More options" />}
/>`,
    },
    {
      title: 'Medium and large, collapsing on scroll',
      code: `<TopAppBar variant="medium" title="Settings" subtitle="Account" />
<TopAppBar variant="large" title="Library" scrollTarget={scroller} />`,
    },
    {
      title: 'Search app bar',
      code: `<TopAppBar variant="search" title="Search photos" onSearch={openSearch} searchTrailing={<Icon name="mic" />} />`,
    },
    {
      title: 'Actions that fold into a More menu',
      code: `<TopAppBar
  title="Recipes"
  actions={[
    { icon: <Icon name="notifications" />, label: 'Notifications', onClick: openInbox },
    { icon: <Icon name="shopping_cart" />, label: 'Shopping list', onClick: openList },
    { icon: <Icon name="settings" />, label: 'Settings', onClick: openSettings },
  ]}
/>`,
    },
  ],

  toolbars: [
    {
      code: `import { Toolbar, IconButton, Icon } from '@dimwitlabs/youdimwit';

<Toolbar aria-label="Text formatting">
  <IconButton icon={<Icon name="format_bold" />} aria-label="Bold" />
  <IconButton icon={<Icon name="format_italic" />} aria-label="Italic" />
  <IconButton icon={<Icon name="format_underlined" />} aria-label="Underline" />
</Toolbar>`,
    },
    {
      title: 'Vibrant, with a FAB',
      code: `import { Fab } from '@dimwitlabs/youdimwit';

<Toolbar vibrant aria-label="Drawing tools" fab={<Fab toolbar color="tertiary-container" icon={<Icon name="add" />} aria-label="New page" />}>
  <IconButton icon={<Icon name="brush" />} aria-label="Brush" />
  <IconButton icon={<Icon name="ink_eraser" />} aria-label="Eraser" />
</Toolbar>`,
    },
    {
      title: 'Docked, in place of a bottom app bar',
      code: `<Toolbar type="docked" aria-label="Message actions" hideOnScroll>
  <IconButton icon={<Icon name="archive" />} aria-label="Archive" />
  <IconButton icon={<Icon name="delete" />} aria-label="Delete" />
</Toolbar>`,
    },
  ],

  tabs: [
    {
      code: `import { useState } from 'react';
import { Tabs, TabPanel, Icon } from '@dimwitlabs/youdimwit';

const tabs = [
  { id: 'flights', label: 'Flights', icon: <Icon name="flight" /> },
  { id: 'hotels', label: 'Hotels', icon: <Icon name="hotel" /> },
];

function Travel() {
  const [tab, setTab] = useState('flights');
  return (
    <>
      <Tabs idBase="travel" aria-label="Travel" tabs={tabs} value={tab} onChange={setTab} />
      <TabPanel idBase="travel" id="flights" active={tab === 'flights'}>Flights</TabPanel>
      <TabPanel idBase="travel" id="hotels" active={tab === 'hotels'}>Hotels</TabPanel>
    </>
  );
}`,
    },
    {
      title: 'Secondary and scrollable',
      code: `<Tabs idBase="flight" variant="secondary" aria-label="Flight details" tabs={details} value={detail} onChange={setDetail} />
<Tabs idBase="cities" scrollable aria-label="Cities" tabs={cities} value={city} onChange={setCity} />`,
    },
    {
      title: 'Fixed tabs on wide windows',
      code: `<Tabs idBase="account" align="center" aria-label="Account" tabs={details} value={detail} onChange={setDetail} />
<Tabs idBase="trip" align="start" aria-label="Trip" tabs={details} value={detail} onChange={setDetail} />`,
    },
    {
      title: 'Icons beside labels, down the side, as links',
      code: `<Tabs iconPosition="beside" scrollable flush tabs={tabs} value={tab} onChange={setTab} idBase="page" aria-label="Page" />
<Tabs vertical tabs={tabs} value={tab} onChange={setTab} idBase="side" aria-label="Sections" />
<Tabs tabs={[{ id: 'open', label: 'Open', href: '/open' }, { id: 'closed', label: 'Closed', href: '/closed' }]} value="open" idBase="nav" aria-label="Issues" />`,
    },
    {
      title: 'Many tabs, opened by Enter',
      code: `<Tabs scrollable flush fade activation="manual" tabs={tabs} value={tab} onChange={setTab} idBase="money" aria-label="Money" />`,
    },
    {
      title: 'Scroll only when they must, with buttons at the edges',
      code: `<Tabs scrollable="auto" arrows tabs={tabs} value={tab} onChange={setTab} idBase="year" aria-label="Year" />`,
    },
  ],

  'button-groups': [
    {
      code: `import { ButtonGroup, Button, Icon } from '@dimwitlabs/youdimwit';

<ButtonGroup aria-label="Playback">
  <Button variant="tonal" icon={<Icon name="skip_previous" />}>Back</Button>
  <Button icon={<Icon name="play_arrow" />}>Play</Button>
  <Button variant="tonal" icon={<Icon name="skip_next" />}>Next</Button>
</ButtonGroup>`,
    },
    {
      title: 'Connected, single select',
      code: `import { useState } from 'react';

function Range() {
  const [range, setRange] = useState('Week');
  return (
    <ButtonGroup connected aria-label="Range">
      {['Day', 'Week', 'Month'].map((r) => (
        <Button key={r} variant="tonal" selected={range === r} onClick={() => setRange(r)}>{r}</Button>
      ))}
    </ButtonGroup>
  );
}`,
    },
  ],

  'split-button': [
    {
      code: `import { SplitButton, MenuItem, Icon } from '@dimwitlabs/youdimwit';

<SplitButton
  label="Send"
  icon={<Icon name="send" />}
  onClick={send}
  menu={
    <>
      <MenuItem label="Schedule send" icon={<Icon name="schedule_send" />} onSelect={schedule} />
      <MenuItem label="Send without sound" icon={<Icon name="notifications_off" />} onSelect={sendQuietly} />
    </>
  }
/>`,
    },
    {
      title: 'Variants and sizes',
      code: `<SplitButton variant="tonal" size="m" label="Save" onClick={save} menu={<MenuItem label="Save as copy" onSelect={saveCopy} />} />
<SplitButton variant="outlined" iconOnly label="Share" icon={<Icon name="share" />} menu={shareItems} />`,
    },
  ],

  'fab-menu': [
    {
      code: `import { FabMenu, Icon } from '@dimwitlabs/youdimwit';

<FabMenu
  icon={<Icon name="add" />}
  aria-label="Create"
  items={[
    { icon: <Icon name="description" />, label: 'Document', onClick: newDocument },
    { icon: <Icon name="table" />, label: 'Spreadsheet', onClick: newSheet },
    { icon: <Icon name="folder" />, label: 'Folder', onClick: newFolder },
  ]}
/>`,
    },
    {
      title: 'Colour and size',
      code: `<FabMenu color="tertiary-container" size="m" icon={<Icon name="edit" />} aria-label="Write" items={items} />`,
    },
  ],

  'bottom-sheets': [
    {
      code: `import { useState } from 'react';
import { BottomSheet, Button } from '@dimwitlabs/youdimwit';

function Share() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Share</Button>
      <BottomSheet open={open} onClose={() => setOpen(false)} aria-label="Share">
        <ShareTargets />
      </BottomSheet>
    </>
  );
}`,
    },
    {
      title: 'Standard, beside the page',
      code: `<BottomSheet variant="standard" open peekHeight={112} aria-label="Now playing">
  <Player />
</BottomSheet>`,
    },
    {
      title: 'Stay a bottom sheet on desktop',
      code: `<BottomSheet open={open} onClose={close} adaptive={false} aria-label="Filters">
  <Filters />
</BottomSheet>`,
    },
  ],

  'side-sheets': [
    {
      code: `import { useState } from 'react';
import { SideSheet, Button } from '@dimwitlabs/youdimwit';

function Filters() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="tonal" onClick={() => setOpen(true)}>Filters</Button>
      <SideSheet
        open={open}
        onClose={() => setOpen(false)}
        title="Filters"
        actions={
          <>
            <Button onClick={() => setOpen(false)}>Apply</Button>
            <Button variant="outlined" onClick={() => setOpen(false)}>Cancel</Button>
          </>
        }
      >
        <FilterForm />
      </SideSheet>
    </>
  );
}`,
    },
    {
      title: 'Modal on phones, standard on desktop',
      code: `<div style={{ display: 'flex' }}>
  <main style={{ flex: 1 }}>{content}</main>
  <SideSheet modal="auto" open={open} onClose={close} title="Details">
    <Details />
  </SideSheet>
</div>`,
    },
    {
      title: 'Modal over one region of the page',
      code: `<div style={{ position: 'relative', display: 'flex', height: 560 }}>
  <main style={{ flex: 1 }}>{content}</main>
  <SideSheet modal="auto" contained open={open} onClose={close} title="Details">
    <Details />
  </SideSheet>
</div>`,
    },
    {
      title: 'Detached, with a back button',
      code: `<SideSheet detached open={open} onClose={close} onBack={back} title="Colour">
  <ColourOptions />
</SideSheet>`,
    },
    {
      title: 'Two-line title and header buttons',
      code: `<SideSheet open={open} onClose={close} title="Notes" subtitle="Linear algebra, 4 pages" headerActions={<IconButton icon={<Icon name="download" />} aria-label="Export" />}>
  <Notes />
</SideSheet>`,
    },
  ],

  search: [
    {
      code: `import { useState } from 'react';
import { Search, type SearchResult } from '@dimwitlabs/youdimwit';

const cities: SearchResult[] = [
  { id: 'lis', label: 'Lisbon', supporting: 'Portugal' },
  { id: 'osl', label: 'Oslo', supporting: 'Norway' },
];

function CitySearch() {
  const [query, setQuery] = useState('');
  const results = cities.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));
  return <Search placeholder="Search cities" value={query} onChange={setQuery} results={results} onSelect={(r) => setQuery(r.label)} />;
}`,
    },
    {
      title: 'Divided, docked, with actions',
      code: `import { IconButton, Icon } from '@dimwitlabs/youdimwit';

<Search
  variant="divided"
  layout="docked"
  placeholder="Search mail"
  value={query}
  onChange={setQuery}
  results={results}
  onSelect={(r) => openMail(r.id)}
  onSubmit={searchAll}
  leading={<IconButton icon={<Icon name="menu" />} aria-label="Menu" />}
  trailing={<IconButton icon={<Icon name="mic" />} aria-label="Search by voice" />}
/>`,
    },
  ],

  'date-pickers': [
    {
      code: `import { useState } from 'react';
import { DatePickerDialog, Button } from '@dimwitlabs/youdimwit';

function Departure() {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState<Date | null>(null);
  return (
    <>
      <Button variant="tonal" onClick={() => setOpen(true)}>{date ? date.toLocaleDateString() : 'Pick a date'}</Button>
      <DatePickerDialog
        open={open}
        value={date}
        min={new Date()}
        onClose={() => setOpen(false)}
        onConfirm={(d) => { setDate(d); setOpen(false); }}
      />
    </>
  );
}`,
    },
    {
      title: 'Docked, under a text field',
      code: `import { DockedDatePicker } from '@dimwitlabs/youdimwit';

function Birthday() {
  const [date, setDate] = useState<Date | null>(null);
  return <DockedDatePicker label="Date of birth" value={date} onChange={setDate} max={new Date()} />;
}`,
    },
    {
      title: 'Date ranges',
      code: `import { DateRangePickerDialog, type DateRange } from '@dimwitlabs/youdimwit';

function Stay() {
  const [open, setOpen] = useState(false);
  const [range, setRange] = useState<DateRange>([null, null]);
  return (
    <DateRangePickerDialog
      open={open}
      value={range}
      onClose={() => setOpen(false)}
      onConfirm={(r) => { setRange(r); setOpen(false); }}
    />
  );
}`,
    },
    {
      title: 'The calendar alone',
      code: `import { DatePicker } from '@dimwitlabs/youdimwit';

<DatePicker value={date} onChange={setDate} locale="en-GB" firstDayOfWeek={1} />`,
    },
  ],

  'time-pickers': [
    {
      code: `import { useState } from 'react';
import { TimePickerDialog, type Time, Button } from '@dimwitlabs/youdimwit';

function Alarm() {
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState<Time>({ hours: 7, minutes: 30 });
  return (
    <>
      <Button variant="tonal" onClick={() => setOpen(true)}>Set alarm</Button>
      <TimePickerDialog
        open={open}
        value={time}
        onClose={() => setOpen(false)}
        onConfirm={(t) => { setTime(t); setOpen(false); }}
      />
    </>
  );
}`,
    },
    {
      title: 'Inline, scrolling, 24-hour',
      code: `import { TimePicker } from '@dimwitlabs/youdimwit';

<TimePicker variant="scroll" hour24 value={time} onChange={setTime} />`,
    },
    {
      title: 'Keyboard input first',
      code: `<TimePickerDialog input open={open} value={time} onClose={close} onConfirm={setTime} />`,
    },
  ],

  sliders: [
    {
      code: `import { useState } from 'react';
import { Slider } from '@dimwitlabs/youdimwit';

function Volume() {
  const [volume, setVolume] = useState(40);
  return <Slider aria-label="Volume" value={volume} onChange={setVolume} />;
}`,
    },
    {
      title: 'Range',
      code: `import { RangeSlider } from '@dimwitlabs/youdimwit';

function Price() {
  const [price, setPrice] = useState<[number, number]>([20, 80]);
  return (
    <RangeSlider aria-label={['Lowest price', 'Highest price']} min={0} max={200} value={price} onChange={setPrice} format={(v) => '£' + v} valueLabel />
  );
}`,
    },
    {
      title: 'Stops, centred, sizes',
      code: `import { Icon } from '@dimwitlabs/youdimwit';

<Slider aria-label="Rating" min={1} max={5} step={1} stops valueLabel value={rating} onChange={setRating} />
<Slider aria-label="Balance" centered min={-10} max={10} value={balance} onChange={setBalance} />
<Slider aria-label="Brightness" size="l" icon={<Icon name="light_mode" />} value={brightness} onChange={setBrightness} />`,
    },
  ],

  carousel: [
    {
      code: `import { Carousel, type CarouselItem } from '@dimwitlabs/youdimwit';

const places: CarouselItem[] = [
  { key: 'lisbon', label: 'Lisbon', content: <img src="/lisbon.jpg" alt="" /> },
  { key: 'porto', label: 'Porto', content: <img src="/porto.jpg" alt="" /> },
  { key: 'faro', label: 'Faro', content: <img src="/faro.jpg" alt="" /> },
];

<Carousel aria-label="Places" items={places} />`,
    },
    {
      title: 'Dots and Show all, for desktop',
      code: `import { Carousel } from '@dimwitlabs/youdimwit';

<Carousel aria-label="Places" items={places} pagination onShowAll={() => setOpen(true)} />`,
    },
    {
      title: 'Layouts',
      code: `<Carousel aria-label="Featured" layout="hero" items={places} height={240} />
<Carousel aria-label="Featured, centred" layout="centered-hero" items={places} height={240} />
<Carousel aria-label="More places" layout="uncontained" items={places} itemWidth={200} height={200} />`,
    },
  ],

  'segmented-buttons': [
    {
      code: `import { useState } from 'react';
import { SegmentedButton } from '@dimwitlabs/youdimwit';

function Units() {
  const [unit, setUnit] = useState('km');
  return (
    <SegmentedButton
      aria-label="Distance unit"
      segments={[{ value: 'km', label: 'Kilometres' }, { value: 'mi', label: 'Miles' }]}
      value={unit}
      onChange={setUnit}
    />
  );
}`,
    },
    {
      title: 'Multiple select',
      code: `function Sizes() {
  const [sizes, setSizes] = useState<string[]>(['m']);
  return (
    <SegmentedButton
      multiple
      aria-label="Sizes"
      segments={[{ value: 's', label: 'S' }, { value: 'm', label: 'M' }, { value: 'l', label: 'L' }]}
      value={sizes}
      onChange={setSizes}
    />
  );
}`,
    },
    {
      title: 'Track, beyond M3',
      code: `<SegmentedButton
  variant="track"
  thumb="flush"
  aria-label="Range"
  segments={[{ value: 'past', label: 'Past', count: 12 }, { value: 'present', label: 'Present' }]}
  value={range}
  onChange={setRange}
/>`,
    },
    {
      title: 'Icons only',
      code: `<SegmentedButton
  aria-label="View"
  segments={[
    { value: 'grid', icon: <Icon name="grid_view" />, 'aria-label': 'Grid' },
    { value: 'list', icon: <Icon name="view_list" />, 'aria-label': 'List' },
  ]}
  value={view}
  onChange={setView}
/>`,
    },
    {
      title: 'Track: sort arrow, stacked, locked',
      code: `<SegmentedButton
  aria-label="Sort by"
  variant="track"
  size="s"
  layout="auto"
  disabled={saving}
  value={sort}
  onChange={setSort}
  segments={[{ value: 'name', label: 'Name' }, { value: 'date', label: 'Date', trailingIcon: <Icon name="arrow_downward" /> }]}
/>`,
    },
  ],

  'bottom-app-bar': [
    {
      code: `import { BottomAppBar, IconButton, Fab, Icon } from '@dimwitlabs/youdimwit';

<BottomAppBar aria-label="Note actions" fab={<Fab lowered icon={<Icon name="add" />} aria-label="New note" />}>
  <IconButton icon={<Icon name="check_box" />} aria-label="New list" />
  <IconButton icon={<Icon name="brush" />} aria-label="New drawing" />
  <IconButton icon={<Icon name="mic" />} aria-label="New voice note" />
</BottomAppBar>`,
    },
  ],

  'navigation-drawer': [
    {
      code: `import { NavigationDrawer, NavigationDrawerItem, NavigationDrawerSection, Icon } from '@dimwitlabs/youdimwit';

<NavigationDrawer aria-label="Mail" headline="Mail">
  <NavigationDrawerItem icon={<Icon name="inbox" />} label="Inbox" href="/inbox" badge="24" active />
  <NavigationDrawerItem icon={<Icon name="send" />} label="Sent" href="/sent" />
  <NavigationDrawerSection label="Labels">
    <NavigationDrawerItem icon={<Icon name="label" />} label="Family" href="/labels/family" />
  </NavigationDrawerSection>
</NavigationDrawer>`,
    },
    {
      title: 'Modal',
      code: `<NavigationDrawer aria-label="Mail" modal open={open} onClose={() => setOpen(false)}>
  <NavigationDrawerItem icon={<Icon name="inbox" />} label="Inbox" href="/inbox" />
</NavigationDrawer>`,
    },
  ],

  tables: [
    {
      code: `import { DataTable, type Column } from '@dimwitlabs/youdimwit';

interface Order { id: string; customer: string; total: number }

const orders: Order[] = [
  { id: 'A-102', customer: 'Ada Lovelace', total: 42 },
  { id: 'A-103', customer: 'Alan Turing', total: 18.5 },
];

const columns: Column<Order>[] = [
  { key: 'id', header: 'Order' },
  { key: 'customer', header: 'Customer', sortBy: (o) => o.customer },
  { key: 'total', header: 'Total', numeric: true, sortBy: (o) => o.total, cell: (o) => '£' + o.total.toFixed(2) },
];

<DataTable label="Orders" title="Orders" rows={orders} columns={columns} rowKey={(o) => o.id} />`,
    },
    {
      title: 'Selection and actions',
      code: `import { useState } from 'react';
import { IconButton, Icon } from '@dimwitlabs/youdimwit';

function Orders() {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  return (
    <DataTable
      label="Orders"
      title="Orders"
      rows={orders}
      columns={columns}
      rowKey={(o) => o.id}
      selected={selected}
      onSelectedChange={setSelected}
      actions={<IconButton icon={<Icon name="add" />} variant="filled" aria-label="New order" />}
      selectionActions={<IconButton icon={<Icon name="delete" />} aria-label="Delete selected" />}
    />
  );
}`,
    },
    {
      title: 'Look, density, starting sort, empty',
      code: `<DataTable
  label="Orders"
  variant="outlined"
  density="compact"
  rows={orders}
  columns={columns}
  rowKey={(o) => o.id}
  defaultSort={{ key: 'total', direction: 'descending' }}
  onRowClick={(o) => openOrder(o.id)}
  empty="No orders yet"
/>`,
    },
    {
      title: 'Controlled sort with paging',
      code: `import { sortRows, type SortState } from '@dimwitlabs/youdimwit';

function PagedOrders({ page }: { page: number }) {
  const [sort, setSort] = useState<SortState | null>(null);
  const shown = sortRows(orders, columns, sort).slice(page * 20, page * 20 + 20);
  return <DataTable label="Orders" rows={shown} columns={columns} rowKey={(o) => o.id} sort={sort} onSortChange={setSort} />;
}`,
    },
    {
      title: 'Cards on a phone',
      code: `const columns: Column<Payment>[] = [
  { key: 'payee', header: 'Payee', role: 'title' },
  { key: 'date', header: 'Date', role: 'meta' },
  { key: 'from', header: 'Paid from' }, // a detail: shown when the card opens
  { key: 'amount', header: 'Amount', numeric: true, role: 'value', card: (p) => <>{p.amount}<br />{p.quantity} units</> },
  { key: 'edit', header: '', role: 'actions', cell: (p) => <Button size="xs" variant="text" onClick={() => edit(p)}>Edit</Button> },
];

<DataTable narrow="cards" label="Payments" rows={payments} columns={columns} rowKey={(p) => p.id} />`,
    },
    {
      title: 'Selecting more than the page',
      code: `<DataTable allKeys={all.map((p) => p.id)} selectAllLabel={(n) => \`Select all \${n}\`} rows={all.slice(0, 50)} selected={picked} onSelectedChange={setPicked} selectionActions={actions} label="Payments" columns={columns} rowKey={(p) => p.id} />`,
    },
  ],

  'empty-state': [
    {
      code: `import { EmptyState, Button } from '@dimwitlabs/youdimwit';

<EmptyState
  icon="inbox"
  title="No messages yet"
  line="When someone writes to you, it shows up here."
  action={<Button onClick={compose}>Write a message</Button>}
/>`,
    },
    {
      title: 'Another shape, or inline',
      code: `<EmptyState icon="search_off" shape="sunny" title="Nothing matches" line="Try fewer filters." />
<EmptyState inline icon="event_busy" title="No events today" />`,
    },
    {
      title: 'Two actions',
      code: `<EmptyState icon="receipt_long" title="No entries yet" action={<><Button>Add entry</Button><Button variant="outlined">Import</Button></>} />`,
    },
    {
      title: 'Without the shape',
      code: `<EmptyState badge="tile" icon="receipt_long" title="No entries yet" />
<EmptyState badge="none" icon="receipt_long" title="No entries yet" />`,
    },
  ],

  stats: [
    {
      code: `import { Stat, StatGroup } from '@dimwitlabs/youdimwit';

<StatGroup label="This month">
  <Stat icon="payments" label="Revenue" value="£12,400" sub="12% on last month" tone="positive" />
  <Stat icon="shopping_cart" label="Orders" value="318" />
  <Stat icon="undo" label="Returns" value="9" sub="3 more than usual" tone="negative" trend="up" />
</StatGroup>`,
    },
    {
      title: 'Hero and inline',
      code: `<StatGroup look="hero" label="Balance">
  <Stat label="Available" value="£2,140.50" sub="After pending payments" />
  <Stat label="Pending" value="£86.00" />
</StatGroup>

<StatGroup look="inline" label="Trip">
  <Stat label="Distance" value="412 km" />
  <Stat label="Time" value="4 h 50" />
</StatGroup>`,
    },
    {
      title: 'Value first: box, tile and plain',
      code: `<StatGroup look="box" columns={3} label="Returns">
  <Stat label="XIRR" value="14.2%" valueTone="primary" />
  <Stat label="Invested" value="₹8.1L" />
  <Stat label="Loss" value="₹0.4L" valueTone="error" />
</StatGroup>`,
    },
    {
      title: 'With an action',
      code: `<Stat label="Spent" value="₹61,300" tone="error" trend="up" sub="12% over" action={<IconButton size="xs" icon={<Icon name="edit" />} aria-label="Edit budget" />} />`,
    },
  ],

  'hero-card': [
    {
      code: `import { HeroCard } from '@dimwitlabs/youdimwit';

<HeroCard
  icon="account_balance"
  title="Net worth"
  meta="As of today"
  figure="₹42.6L"
  trend="12.4%"
  sentence="Up ₹4.7L since January."
  stats={[{ label: 'XIRR', value: '14.2%' }, { label: 'Invested', value: '₹8.1L' }]}
  foot="Prices from 3:30 pm"
  footIcon="schedule"
/>`,
    },
    {
      title: 'Two figures, another colour, compact',
      code: `<HeroCard tone="tertiary" icon="shield" title="Insurance" pair={[{ label: 'Cover', figure: '₹1.5Cr' }, { label: 'Premiums', figure: '₹64K', hint: 'A year' }]} />
<HeroCard compact icon="show_chart" title="Position" figure="₹3.2L" trend="21%" />
<HeroCard title="Cards" figure="₹38,400" trend="8.2%" trendDirection="down" />`,
    },
    {
      title: 'A pill that is not a trend',
      code: `<HeroCard title="Card bill" figure="₹18,240" trend="Due 21 June" trendIcon="event" trendTone="warning" foot="Updated today" hideFootWhenNarrow />`,
    },
  ],

  tag: [
    {
      code: `import { Tag } from '@dimwitlabs/youdimwit';

<Tag tone="positive">Correct</Tag>
<Tag tone="negative" shape="square">Overdue</Tag>
<Tag tone="info" size="s" caps>Skipped</Tag>
<Tag tone="positive" size="l" solid icon="north_east">12.4%</Tag>
<Tag tone="positive" dot>Live</Tag>`,
    },
    {
      title: 'Pressable',
      code: `<Menu aria-label="State" trigger={(p) => <Tag {...p} tone="info">Draft</Tag>}>
  <MenuItem label="Published" onSelect={publish} />
</Menu>
<Tag href="/notes">Release notes</Tag>`,
    },
  ],

  'step-progress': [
    {
      code: `import { StepProgress } from '@dimwitlabs/youdimwit';

<StepProgress
  aria-label="Making your course"
  steps={[
    { label: 'Reading the video', state: 'done' },
    { label: 'Writing the sections', state: 'active', note: 'Section 3 of 6' },
    { label: 'Making the quiz', state: 'pending' },
  ]}
/>`,
    },
    {
      title: 'A step that stops to ask',
      code: `<StepProgress
  steps={[{ label: 'This video is very long', state: 'blocked', note: 'It may take ten minutes.' }]}
  onProceed={carryOn}
  onCancel={stop}
/>`,
    },
    {
      title: 'A step with its own question',
      code: `<StepProgress
  steps={[
    {
      label: 'You have this course',
      state: 'blocked',
      tone: 'ask',
      note: 'Make it again, or open the one you have?',
      actions: (
        <>
          <Button size="xs" variant="outlined" onClick={openIt}>Open it</Button>
          <Button size="xs" onClick={makeAgain}>Make again</Button>
        </>
      ),
    },
  ]}
/>`,
    },
  ],

  pullout: [
    {
      code: `import { useState } from 'react';
import { Pullout, Button } from '@dimwitlabs/youdimwit';

function Notes() {
  const [open, setOpen] = useState(false);
  return (
    <Pullout
      label="Notes"
      subtitle="Linear algebra, chapter 1"
      open={open}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
      actions={<Button variant="tonal" onClick={save}>Save as PDF</Button>}
    >
      {open && <NotesEditor />}
    </Pullout>
  );
}`,
    },
    {
      title: 'Over one region of the page',
      code: `<div style={{ position: 'relative', overflow: 'hidden' }}>
  {lesson}
  <Pullout contained label="Notes" open={open} onOpen={show} onClose={close}>
    <NotesEditor />
  </Pullout>
</div>`,
    },
  ],

  'fold-card': [
    {
      code: `import { FoldCard, Tag } from '@dimwitlabs/youdimwit';

<FoldCard icon="palette" title="Appearance" summary="Dark, green" defaultOpen>
  Pick a theme and a colour.
</FoldCard>
<FoldCard step={2} done title="Functions" summary="12:40" badge={<Tag tone="info" size="s">Current</Tag>}>
  Steps you can run again.
</FoldCard>`,
    },
    {
      title: 'Full width, lazy, and as a link',
      code: `<FoldCard icon="tune" title="Filters" flush lazy>
  <FilterForm />
</FoldCard>
<FoldCard icon="history" title="Past reports" href="/reports" />`,
    },
  ],

  'segmented-bar': [
    {
      code: `import { SegmentedBar } from '@dimwitlabs/youdimwit';

<SegmentedBar
  aria-label="Where it sits"
  parts={[
    { label: 'Equity', value: 52 },
    { label: 'Debt', value: 30 },
    { label: 'Gold', value: 18 },
  ]}
/>`,
    },
  ],

  'round-checkbox': [
    {
      code: `import { RoundCheckbox, RoundRadio } from '@dimwitlabs/youdimwit';

<RoundCheckbox label="Keep my notes" defaultChecked />
<RoundCheckbox row label="Retain my notes" checked={keep} onChange={(e) => setKeep(e.target.checked)} />
<RoundRadio name="size" label="Small" defaultChecked />
<RoundRadio name="size" label="Large" />`,
    },
  ],

  'secret-field': [
    {
      code: `import { useState } from 'react';
import { SecretField, Button } from '@dimwitlabs/youdimwit';

function ApiKey({ saved }: { saved: boolean }) {
  const [value, setValue] = useState('');
  const save = async () => {
    await saveKey(value);
    setValue(''); // closes the field again
  };
  return (
    <>
      <SecretField label="API key" saved={saved} value={value} onChange={setValue} onRemove={removeKey} supporting="Never shown again once saved" />
      <Button disabled={!value} onClick={save}>Save</Button>
    </>
  );
}`,
    },
  ],

  avatar: [
    {
      code: `import { Avatar } from '@dimwitlabs/youdimwit';

<Avatar name="Ada Lovelace" />
<Avatar name="Alan Turing" src="/people/alan.jpg" size={56} />
<Avatar name="Ada Lovelace" initials="AK" />
<Avatar name="Ada Lovelace" aria-label="Open your account" onClick={openAccount} />`,
    },
  ],

  kbd: [
    {
      code: `import { Kbd } from '@dimwitlabs/youdimwit';

<Kbd>Shift</Kbd> + <Kbd>Enter</Kbd> for a new line`,
    },
  ],

  link: [
    {
      code: `import { Link } from '@dimwitlabs/youdimwit';

<Link href="/reset">Forgot password?</Link>`,
    },
    {
      title: 'A button that looks like a link',
      code: `<Link onClick={signOut}>Sign out instead</Link>`,
    },
  ],

  banner: [
    {
      code: `import { Banner, Button } from '@dimwitlabs/youdimwit';

<Banner icon="info" title="Your plan renews on 1 March" action={<Button onClick={manage}>Manage</Button>}>
  We will charge the card ending 4242.
</Banner>`,
    },
    {
      title: 'Tones',
      code: `<Banner icon="lightbulb" tone="info" title="Tip">Drag rows to reorder them.</Banner>
<Banner icon="error" tone="error" title="Payment failed">Check your card details and try again.</Banner>`,
    },
    {
      title: 'Success, warning and tertiary',
      code: `<Banner tone="success" icon="check_circle" title="Connected" />
<Banner tone="warning" icon="warning" title="Opening balance missing" iconAlign="center">Add one so returns are right.</Banner>`,
    },
    {
      title: 'One plain sentence',
      code: `<Banner tone="info">Prices are from the close of the last trading day.</Banner>
<Banner tone="warning" icon="label_off" action={<Button>Fix</Button>}>Two entries have no category.</Banner>
<Banner tone="error" icon="error" action={<Button variant="filled">Retry</Button>}>The import stopped halfway.</Banner>
<Banner icon="info" action={<Button variant="text">Hide</Button>}>Times are shown in your own time zone.</Banner>`,
    },
  ],

  'drop-zone': [
    {
      code: `import { DropZone } from '@dimwitlabs/youdimwit';

<DropZone title="Drop a statement or choose a file" hint="CSV or OFX, up to 10 MB" accept=".csv,.ofx" onFiles={(files) => upload(files[0])} />`,
    },
    {
      title: 'Busy while reading',
      code: `import { useState } from 'react';

function Statement() {
  const [busy, setBusy] = useState(false);
  const read = async (files: File[]) => {
    setBusy(true);
    await upload(files[0]);
    setBusy(false);
  };
  return <DropZone title="Drop a statement" multiple busy={busy} busyLabel="Reading statement" onFiles={read} />;
}`,
    },
    {
      title: 'One file',
      code: `<DropZone title="Drop your statement" accept=".csv" onFile={(file) => read(file)} />`,
    },
  ],

  'colour-picker': [
    {
      code: `import { useState } from 'react';
import { ColourPicker, type Colour } from '@dimwitlabs/youdimwit';

const colours: Colour[] = [
  { value: '#6750a4', name: 'Violet' },
  { value: '#386a20', name: 'Green' },
  { value: '#b3261e', name: 'Red' },
  { value: 'metal', swatch: 'linear-gradient(135deg, #d7dade, #8d939b)', name: 'Metal' },
];

function Accent() {
  const [accent, setAccent] = useState(colours[0].value);
  return <ColourPicker label="Accent colour" colours={colours} value={accent} onChange={setAccent} custom />;
}`,
    },
  ],

  chat: [
    {
      code: `import { Chat, ChatMessage, ChatSuggestions, ChatTyping } from '@dimwitlabs/youdimwit';

<Chat label="Messages with Sam">
  <ChatMessage from="theirs" avatar={<img src="/sam.jpg" alt="" />}>Are we still on for Friday?</ChatMessage>
  <ChatMessage from="mine" meta="Read">Yes, 7pm</ChatMessage>
  <ChatTyping label="Sam is typing" avatar={<img src="/sam.jpg" alt="" />} />
  <ChatSuggestions suggestions={['See you there', 'Can we make it 8?']} onPick={send} />
</Chat>`,
    },
    {
      title: 'From state',
      code: `interface Message { id: string; from: 'mine' | 'theirs'; text: string; time: string }

function Thread({ messages }: { messages: Message[] }) {
  return (
    <Chat label="Messages with Sam">
      {messages.map((m) => (
        <ChatMessage key={m.id} from={m.from} meta={m.time}>{m.text}</ChatMessage>
      ))}
    </Chat>
  );
}`,
    },
  ],

  'middle-truncate': [
    {
      code: `import { MiddleTruncate } from '@dimwitlabs/youdimwit';

<MiddleTruncate text="quarterly-report-final-version-2026-12.pdf" />
<MiddleTruncate text="IMG_20261213_184512_HDR.jpg" tail={12} />`,
    },
  ],

  'dot-grid': [
    {
      code: `import { DotGrid } from '@dimwitlabs/youdimwit';

<DotGrid style={{ height: 320 }}>
  <Board />
</DotGrid>`,
    },
    {
      title: 'Spacing, tone and spotlight',
      code: `<DotGrid spacing={16} tone="faint">
  <Notes />
</DotGrid>
<DotGrid tone="strong" spotlight style={{ height: 480 }}>
  <Canvas />
</DotGrid>`,
    },
  ],

  'sentence-filter': [
    {
      code: `import { useState } from 'react';
import { SentenceFilter, FilterToken, List, ListItem } from '@dimwitlabs/youdimwit';

const cities = ['Lisbon', 'Paris', 'Rome'];

function Trips() {
  const [to, setTo] = useState<string | null>(null);
  return (
    <SentenceFilter label="Trip search" onApply={search}>
      Flights to{' '}
      <FilterToken label="Destination" value={to} placeholder="anywhere">
        <List aria-label="Destination">
          {cities.map((c) => (
            <ListItem key={c} headline={c} selected={c === to} onClick={() => setTo(c)} />
          ))}
        </List>
      </FilterToken>
    </SentenceFilter>
  );
}`,
    },
    {
      title: 'Several tokens and a reset',
      code: `import { DatePicker } from '@dimwitlabs/youdimwit';

<SentenceFilter label="Trip search" onApply={search} applyLabel="Find flights" onReset={reset}>
  Flights to{' '}
  <FilterToken label="Destination" value={to} placeholder="anywhere">
    <CityList />
  </FilterToken>{' '}
  on{' '}
  <FilterToken label="Date" value={date?.toLocaleDateString()} placeholder="any day">
    <DatePicker value={date} onChange={setDate} />
  </FilterToken>
</SentenceFilter>`,
    },
  ],

  'top-navigation': [
    {
      code: `import { TopNavigation, TopNavigationItem } from '@dimwitlabs/youdimwit';

<TopNavigation aria-label="Pages" brand={<Logo />} brandHref="/" brandLabel="Home" trailing={<AccountMenu />}>
  <TopNavigationItem label="Home" href="/" supporting="Your recent courses" active />
  <TopNavigationItem label="Notebook" href="/notebook" supporting="All your courses" />
</TopNavigation>`,
    },
  ],

  'settings-layout': [
    {
      code: `import { useState } from 'react';
import { SettingsLayout, Icon } from '@dimwitlabs/youdimwit';

const sections = [
  { id: 'general', label: 'General', icon: <Icon name="tune" /> },
  { id: 'people', label: 'People', icon: <Icon name="group" /> },
];

function Settings() {
  const [at, setAt] = useState('general');
  return (
    <SettingsLayout aria-label="Settings" sections={sections} value={at} onChange={setAt}>
      {at === 'general' ? <General /> : <People />}
    </SettingsLayout>
  );
}`,
    },
    {
      title: 'Fold at your own width',
      code: `<SettingsLayout foldBelow={600} aria-label="Settings" sections={sections} value={at} onChange={setAt}>{page}</SettingsLayout>`,
    },
  ],

  'page-header': [
    {
      code: `import { PageHeader, Button } from '@dimwitlabs/youdimwit';

<PageHeader title="Your courses" subtitle="Pick up where you left off." actions={<Button>New course</Button>} />`,
    },
  ],

  'field-group': [
    {
      code: `import { FieldGroup, WeekdayPicker } from '@dimwitlabs/youdimwit';

<FieldGroup label="Repeat on" hint="Pick at least one day" error={days.length ? undefined : 'Pick at least one day'}>
  <WeekdayPicker aria-label="Repeat on" value={days} onChange={setDays} />
</FieldGroup>`,
    },
  ],

  'stepper': [
    {
      code: `import { Stepper } from '@dimwitlabs/youdimwit';

<Stepper steps={['Details', 'Accounts', 'Review']} step={step} onStep={setStep} />`,
    },
  ],

  'weekday-picker': [
    {
      code: `import { useState } from 'react';
import { WeekdayPicker } from '@dimwitlabs/youdimwit';

const [days, setDays] = useState([1, 3]); // Monday and Wednesday; Sunday is 0

<WeekdayPicker aria-label="Repeat on" value={days} onChange={setDays} />
<WeekdayPicker aria-label="Repeat on" firstDayOfWeek={0} locale="hi-IN" value={days} onChange={setDays} />`,
    },
  ],

  'icon-picker': [
    {
      code: `import { IconPicker } from '@dimwitlabs/youdimwit';

<IconPicker
  aria-label="Section icon"
  icons={['home', 'savings', { value: 'spark', label: 'Sparkle', icon: <Spark /> }]}
  value={icon}
  onChange={setIcon}
/>`,
    },
  ],

  'copy-button': [
    {
      code: `import { CopyButton, TextField } from '@dimwitlabs/youdimwit';

<TextField variant="soft" label="Address" readOnly value={url} trailing={<CopyButton value={url} aria-label="Copy address" />} />`,
    },
    {
      title: 'Say when it fails',
      code: `<CopyButton value={key} aria-label="Copy key" onFailed={() => snackbar('Could not copy. Select the key and copy it yourself.')} />`,
    },
  ],

  'status-line': [
    {
      code: `import { StatusLine } from '@dimwitlabs/youdimwit';

<StatusLine tone="success">Running, up to date</StatusLine>
<StatusLine tone="error">Stopped</StatusLine>`,
    },
  ],
};
