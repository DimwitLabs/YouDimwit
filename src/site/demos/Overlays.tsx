import { useState } from 'react';
import { Dialog } from '../../lib/components/dialog/Dialog';
import { Button } from '../../lib/components/button/Button';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Icon } from '../../lib/components/icon/Icon';
import { Badge } from '../../lib/components/badge/Badge';
import { Radio } from '../../lib/components/radio/Radio';
import { TextField } from '../../lib/components/text-field/TextField';
import { ContextMenu, Menu, MenuDivider, MenuGroup, MenuItem, SubMenu } from '../../lib/components/menu/Menu';
import { useSnackbar } from '../../lib/components/snackbar/Snackbar';
import { Tooltip } from '../../lib/components/tooltip/Tooltip';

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
      <h2>Basic</h2>
      <div className="stage stage-row">
        <Button onClick={() => setWhich('basic')}>Two actions</Button>
        <Button variant="tonal" onClick={() => setWhich('icon')}>With icon</Button>
        <Button variant="outlined" onClick={() => setWhich('ack')}>Acknowledge only</Button>
        <Button variant="outlined" onClick={() => setWhich('stacked')}>Stacked buttons</Button>
        <Button variant="outlined" onClick={() => setWhich('list')}>Scrolling choice</Button>
        <Button variant="text" onClick={() => setWhich('persistent')}>Ignores the scrim</Button>
      </div>
      <h2>Full-screen</h2>
      <div className="stage stage-row">
        <Button icon={<Icon name="add" />} onClick={() => setWhich('full')}>New event</Button>
        <span className="ydw-type-body-medium">Full-screen below 600px wide; a floating dialog above it. Close it with text typed to see the discard check.</span>
      </div>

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

export function SnackbarDemo() {
  const show = useSnackbar();
  const [saved, setSaved] = useState(false);
  return (
    <>
      <p className="lead">
        Brief messages at the bottom of the window, one at a time. Plain ones leave after four seconds, so on the web say the same thing inline too; ones with an action stay until acted on or closed.
      </p>
      <h2>Configurations</h2>
      <div className="stage stage-row">
        <Button
          onClick={() => {
            setSaved(true);
            show('Photo saved');
          }}
        >
          {saved ? 'Saved' : 'Single line'}
        </Button>
        <Button variant="tonal" onClick={() => show('Conversation archived', { action: 'Undo', onAction: () => show('Conversation restored', { replace: true }) })}>Single line with action</Button>
        <Button variant="outlined" onClick={() => show('Your library is synced. Downloads for offline listening finish once you join Wi-Fi.')}>Two lines</Button>
        <Button variant="outlined" onClick={() => show('Two files could not be uploaded because the folder is full.', { action: 'Retry' })}>Two lines with action</Button>
        <Button
          variant="outlined"
          onClick={() => show('This chat is now shared with your whole team, including new members.', { action: 'Change who can see it', actionOnNewLine: true })}
        >
          Longer action
        </Button>
      </div>
      <h2>Behaviour</h2>
      <div className="stage stage-row">
        <Button variant="text" onClick={() => show('Offline. Changes sync when you reconnect.', { duration: 0 })}>Stays until closed</Button>
        <Button variant="text" onClick={() => ['Uploading 1 of 3', 'Uploading 2 of 3', 'Uploading 3 of 3'].forEach((m) => show(m, { duration: 1500 }))}>Queue three</Button>
        <Button
          variant="text"
          onClick={() => {
            show('Sending…', { duration: 0, dismissible: false });
            setTimeout(() => show('Message sent', { replace: true }), 1200);
          }}
        >
          Replace an outdated one
        </Button>
      </div>
    </>
  );
}

export function TooltipsDemo() {
  return (
    <>
      <p className="lead">
        Plain tooltips label icon-only controls on hover, keyboard focus or long press. Rich tooltips add a subhead and up to two text buttons and stay open while you use them. Both leave 1.5 seconds after the pointer does, and only one shows at a time.
      </p>
      <h2>Plain</h2>
      <div className="stage stage-row" style={{ gap: 24, paddingBlock: 48 }}>
        <Tooltip text="Add to favourites">
          <IconButton icon={<Icon name="favorite" />} aria-label="Favourite" />
        </Tooltip>
        <Tooltip text="Print">
          <IconButton icon={<Icon name="print" />} aria-label="Print" />
        </Tooltip>
        <Tooltip text="Search" placement="below">
          <IconButton icon={<Icon name="search" />} aria-label="Search" />
        </Tooltip>
        <span className="ydw-type-body-medium">Above by default; below for controls in a top app bar.</span>
      </div>
      <h2>Rich</h2>
      <div className="stage stage-row" style={{ gap: 24, paddingBlock: 48 }}>
        <Tooltip
          subhead="Shared drives"
          supporting="Files here belong to the team, so they stay put when someone leaves."
          actions={
            <>
              <Button variant="text">Learn more</Button>
              <Button variant="text">Create one</Button>
            </>
          }
        >
          <Button variant="outlined" icon={<Icon name="info" />}>Subhead and two buttons</Button>
        </Tooltip>
        <Tooltip subhead="Offline mode" supporting="Recent files open without a connection.">
          <Button variant="outlined">Subhead only</Button>
        </Tooltip>
        <Tooltip supporting="Grouping keeps related tabs together." actions={<Button variant="text">Try it</Button>}>
          <Button variant="outlined">Text and one button</Button>
        </Tooltip>
        <Tooltip
          persistent
          subhead="New: quick filters"
          supporting="Pick a filter to narrow the list. This stays until you click elsewhere."
          actions={<Button variant="text">Got it</Button>}
        >
          <Button variant="tonal">Persistent (click)</Button>
        </Tooltip>
      </div>
    </>
  );
}
