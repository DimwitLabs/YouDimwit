import { useState } from 'react';
import { Dialog } from '../../lib/components/dialog/Dialog';
import { Button } from '../../lib/components/button/Button';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Icon } from '../../lib/components/icon/Icon';
import { Menu, MenuGroup, MenuItem } from '../../lib/components/menu/Menu';
import { useSnackbar } from '../../lib/components/snackbar/Snackbar';
import { Tooltip } from '../../lib/components/tooltip/Tooltip';

export function DialogsDemo() {
  const [basic, setBasic] = useState(false);
  const [destructive, setDestructive] = useState(false);
  return (
    <>
      <p className="lead">Native modal dialogs: focus moves in and returns, Esc and the back gesture close them, and the page behind is inert.</p>
      <div className="stage stage-row">
        <Button onClick={() => setBasic(true)}>Basic dialog</Button>
        <Button variant="tonal" onClick={() => setDestructive(true)}>With icon</Button>
      </div>
      <Dialog
        open={basic}
        onClose={() => setBasic(false)}
        headline="Use location service?"
        actions={
          <>
            <Button variant="text" onClick={() => setBasic(false)}>Disagree</Button>
            <Button variant="text" autoFocus onClick={() => setBasic(false)}>Agree</Button>
          </>
        }
      >
        <p>Apps can use your location to show nearby places. Your location is never shared outside this device.</p>
      </Dialog>
      <Dialog
        open={destructive}
        onClose={() => setDestructive(false)}
        icon={<Icon name="delete" />}
        headline="Delete 3 photos?"
        actions={
          <>
            <Button variant="text" autoFocus onClick={() => setDestructive(false)}>Cancel</Button>
            <Button variant="text" onClick={() => setDestructive(false)}>Delete</Button>
          </>
        }
      >
        <p>They move to the bin and are deleted for good after 30 days.</p>
      </Dialog>
    </>
  );
}

export function MenusDemo() {
  const [view, setView] = useState('Grid');
  return (
    <>
      <p className="lead">Menus are popovers anchored to their button. Arrow keys, Home, End and typing a letter move between items; Esc and clicking outside close.</p>
      <div className="stage stage-row">
        <Menu aria-label="More options" trigger={(p) => <IconButton {...p} icon={<Icon name="more_vert" />} aria-label="More options" />}>
          <MenuItem label="Rename" icon={<Icon name="edit" />} />
          <MenuItem label="Duplicate" icon={<Icon name="content_copy" />} trailingText="Ctrl D" />
          <MenuItem label="Move to folder" icon={<Icon name="drive_file_move" />} />
          <MenuItem label="Delete" icon={<Icon name="delete" />} disabled />
        </Menu>
        <Menu aria-label="View" trigger={(p) => <Button {...p} variant="outlined" icon={<Icon name="expand_more" />} trailingIcon>View: {view}</Button>}>
          <MenuGroup label="Layout">
            {['Grid', 'List', 'Columns'].map((v) => (
              <MenuItem key={v} label={v} selected={view === v} onSelect={() => setView(v)} />
            ))}
          </MenuGroup>
          <MenuGroup label="More">
            <MenuItem label="Sort by date" supporting="Newest first" icon={<Icon name="sort" />} />
          </MenuGroup>
        </Menu>
        <Menu aria-label="Share" vibrant trigger={(p) => <Button {...p} variant="tonal" icon={<Icon name="share" />}>Share</Button>}>
          <MenuItem label="Copy link" icon={<Icon name="link" />} />
          <MenuItem label="Email" icon={<Icon name="mail" />} />
        </Menu>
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
