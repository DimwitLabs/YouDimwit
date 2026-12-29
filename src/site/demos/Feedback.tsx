import { SnackbarFromAnywhere } from './MoreOptions';
import { useState, type ReactNode } from 'react';
import { Button } from '../../lib/components/button/Button';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Icon } from '../../lib/components/icon/Icon';
import { List, ListItem } from '../../lib/components/list/List';
import { Chip, ChipSet } from '../../lib/components/chip/Chip';
import { Fab } from '../../lib/components/fab/Fab';
import { TopAppBar } from '../../lib/components/app-bar/TopAppBar';
import { SnackbarHost, useSnackbar } from '../../lib/components/snackbar/Snackbar';
import { Tooltip } from '../../lib/components/tooltip/Tooltip';
import { PhoneStatus } from './PhoneStatus';
import { Frame } from '../examples/Frame';
import { Chat as ChatThread, ChatMessage } from '../../lib/components/chat/Chat';
import './feedback.css';
import { WindowRail } from '../examples/WindowRail';

function Phone({ label, children }: { label: string; children: ReactNode }) {
  return (
    <figure className="phone">
      <figcaption className="stage-label">{label}</figcaption>
      <div className="phone-screen fb-screen">
        <PhoneStatus />
        <SnackbarHost>{children}</SnackbarHost>
      </div>
    </figure>
  );
}

const threads = [
  { id: 'a', from: 'Ada Reyes', text: 'Sketches for the cover are in', letter: 'A' },
  { id: 'b', from: 'Tom Okafor', text: 'Lunch on Thursday?', letter: 'T' },
  { id: 'c', from: 'Print shop', text: 'Your proof is ready to check', letter: 'P' },
  { id: 'd', from: 'Mia Chen', text: 'Notes from the review', letter: 'M' },
];

function Inbox() {
  const show = useSnackbar();
  const [list, setList] = useState(threads);
  const archive = (id: string) => {
    const index = list.findIndex((t) => t.id === id);
    const thread = list[index];
    setList((l) => l.filter((t) => t.id !== id));
    show('Conversation archived', {
      action: 'Undo',
      onAction: () => setList((l) => (l.some((t) => t.id === id) ? l : [...l.slice(0, index), thread, ...l.slice(index)])),
    });
  };
  return (
    <div className="phone-scroll">
      <TopAppBar title="Inbox" trailing={<IconButton icon={<Icon name="refresh" />} aria-label="Refresh" onClick={() => setList(threads)} />} />
      <List aria-label="Conversations">
        {list.map((t) => (
          <ListItem
            key={t.id}
            headline={t.from}
            supporting={t.text}
            leading={<span className="ydw-list-avatar" aria-hidden="true">{t.letter}</span>}
            trailing={<IconButton icon={<Icon name="archive" />} aria-label={`Archive ${t.from}`} onClick={() => archive(t.id)} />}
          />
        ))}
      </List>
      {!list.length && <p className="fb-empty">All caught up. Refresh to bring them back.</p>}
    </div>
  );
}

const photos = ['primary', 'tertiary', 'secondary', 'primary', 'secondary', 'tertiary'] as const;

function Photos() {
  const show = useSnackbar();
  const [shared, setShared] = useState(false);
  return (
    <>
      <div className="phone-scroll">
        <TopAppBar
          title="Summer trip"
          trailing={
            <>
              <IconButton
                icon={<Icon name={shared ? 'group' : 'person_add'} />}
                aria-label="Share album"
                onClick={() => {
                  setShared(true);
                  show('This album is now shared with your whole team, including new members.', { action: 'Change who can see it', actionOnNewLine: true });
                }}
              />
              <IconButton icon={<Icon name="cloud_upload" />} aria-label="Upload" onClick={() => ['Uploading 1 of 3', 'Uploading 2 of 3', 'Uploaded 3 photos'].forEach((m) => show(m, { duration: 1400 }))} />
            </>
          }
        />
        <div className="fb-photos">
          {photos.map((tone, i) => (
            <span key={i} className={`fb-photo fb-photo-${tone}`} aria-hidden="true" />
          ))}
        </div>
      </div>
      <Fab className="fb-fab" icon={<Icon name="download" />} aria-label="Save all" onClick={() => show('Six photos saved to this device')} />
    </>
  );
}

function Chat() {
  const show = useSnackbar();
  const [messages, setMessages] = useState(['Running ten minutes late', 'Order me a flat white?']);
  const [online, setOnline] = useState(true);
  const send = () => {
    const text = 'On my way now';
    show('Sending…', { duration: 0, dismissible: false });
    setTimeout(() => {
      setMessages((m) => [...m, text]);
      show(online ? 'Message sent' : 'Saved. It sends when you reconnect.', { replace: true });
    }, 1100);
  };
  return (
    <div className="phone-scroll fb-chat">
      <TopAppBar
        title="Sam"
        trailing={
          <IconButton
            icon={<Icon name={online ? 'wifi' : 'wifi_off'} />}
            aria-label={online ? 'Go offline' : 'Go online'}
            onClick={() => {
              setOnline(!online);
              show(online ? 'Offline. Messages send when you reconnect.' : 'Back online', online ? { duration: 0 } : { replace: true });
            }}
          />
        }
      />
      <ChatThread label="Messages with Sam" className="fb-thread">
        <ChatMessage from="theirs" avatar={<span className="ydw-list-avatar">S</span>}>Are you still coming at ten?</ChatMessage>
        {messages.map((m, i) => (
          <ChatMessage key={i} from="mine">{m}</ChatMessage>
        ))}
      </ChatThread>
      <div className="fb-compose">
        <span className="fb-field">On my way now</span>
        <IconButton variant="filled" icon={<Icon name="send" />} aria-label="Send" onClick={send} />
      </div>
    </div>
  );
}

const deskThreads = [
  ...threads,
  { id: 'e', from: 'Climbing crew', text: 'New route on the north wall', letter: 'C' },
  { id: 'f', from: 'Harbour Bank', text: 'Your statement for May is ready', letter: 'H' },
  { id: 'g', from: 'Library', text: 'Your hold is ready to collect', letter: 'L' },
];

function DeskInbox() {
  const show = useSnackbar();
  const [list, setList] = useState(deskThreads);
  const archive = (id: string) => {
    const index = list.findIndex((t) => t.id === id);
    const thread = list[index];
    setList((l) => l.filter((t) => t.id !== id));
    show(`Conversation with ${thread.from} archived`, {
      action: 'Undo',
      onAction: () => setList((l) => (l.some((t) => t.id === id) ? l : [...l.slice(0, index), thread, ...l.slice(index)])),
    });
  };
  return (
    <>
      <TopAppBar
        title="Inbox"
        trailing={
          <>
            <IconButton icon={<Icon name="mark_email_read" />} aria-label="Mark all as read" onClick={() => show('All 7 conversations marked as read')} />
            <IconButton icon={<Icon name="refresh" />} aria-label="Refresh" onClick={() => setList(deskThreads)} />
          </>
        }
      />
      <List aria-label="Conversations" className="fb-desk-list">
        {list.map((t) => (
          <ListItem
            key={t.id}
            headline={t.from}
            supporting={t.text}
            leading={<span className="ydw-list-avatar" aria-hidden="true">{t.letter}</span>}
            trailing={<IconButton icon={<Icon name="archive" />} aria-label={`Archive ${t.from}`} onClick={() => archive(t.id)} />}
          />
        ))}
      </List>
      {!list.length && <p className="fb-empty">All caught up. Refresh to bring them back.</p>}
    </>
  );
}

function DeskWindow() {
  const [at, setAt] = useState('Inbox');
  return (
    <Frame title="Mail: archive a conversation, then undo" edge>
      <div className="ex-window">
        <WindowRail
          label="Mail"
          items={[['inbox', 'Inbox'], ['send', 'Sent'], ['star', 'Starred'], ['archive', 'Archive']]}
          at={at}
          onPick={setAt}
          fab={<Fab icon={<Icon name="edit" />} aria-label="Compose" lowered color="tertiary-container" />}
        />
        <div className="ex-window-pane fb-desk">
          <SnackbarHost>
            <DeskInbox />
          </SnackbarHost>
        </div>
      </div>
    </Frame>
  );
}

function Tones() {
  const show = useSnackbar();
  return (
    <div className="stage-col fb-tones">
      <Button variant="tonal" onClick={() => show('Saved', { tone: 'success' })}>Success</Button>
      <Button variant="tonal" onClick={() => show('Could not save', { tone: 'error' })}>Error, stays until closed</Button>
      <Button variant="tonal" onClick={() => show('Saving your notes', { tone: 'loading' })}>Loading</Button>
      <Button variant="tonal" onClick={() => show('Saved', { tone: 'success', shape: 'pill' })}>Success, as a pill</Button>
      <Button variant="tonal" onClick={() => show('Saved', { tone: 'success', icon: false })}>Success, no icon</Button>
    </div>
  );
}

export function SnackbarDemo() {
  return (
    <>
      <p className="lead">
        Brief messages at the bottom of the window, one at a time. Plain ones leave after four seconds, so on the web say the same thing inline too; ones with an action stay until acted on or closed.
        Each preview below has its own snackbar host, so its messages stay inside it.
      </p>
      <h2>On wider windows</h2>
      <p>
        On tablets and desktops a snackbar grows sideways to keep its message on one line, up to 672px, and sits at the bottom of the pane, here at the leading
        edge, always in the same spot. Archive a conversation to see it, then switch the preview to phone: it spans the screen and wraps to two lines instead.
      </p>
      <DeskWindow />
      <h2>On a phone</h2>
      <div className="w2-phones">
        <Phone label="Archive a conversation, then undo">
          <Inbox />
        </Phone>
        <Phone label="Save, share with a long action, queue uploads">
          <Photos />
        </Phone>
        <Phone label="Replace an outdated message, stay while offline">
          <Chat />
        </Phone>
        <Phone label="Tones and the pill shape">
          <Tones />
        </Phone>
      </div>
      <SnackbarFromAnywhere />
    </>
  );
}

const format = [
  ['format_bold', 'Bold', 'Ctrl B'],
  ['format_italic', 'Italic', 'Ctrl I'],
  ['format_underlined', 'Underline', 'Ctrl U'],
  ['link', 'Insert link', 'Ctrl K'],
] as const;

export function TooltipsDemo() {
  const [style, setStyle] = useState<Record<string, boolean>>({ Bold: true });
  const [filters, setFilters] = useState<Record<string, boolean>>({});
  return (
    <>
      <p className="lead">
        Plain tooltips label icon-only controls on hover, keyboard focus or long press. Rich tooltips add a subhead and up to two text buttons and stay open while you use them. Both leave 1.5 seconds after the pointer does, and only one shows at a time.
      </p>

      <h2>Plain, on an editor</h2>
      <p>Hover or tab through the controls. Tooltips in the top bar open below it; the rest open above.</p>
      <div className="w2-window fb-editor">
        <div className="fb-editor-bar">
          <Tooltip text="Back to documents" placement="below">
            <IconButton icon={<Icon name="arrow_back" />} aria-label="Back" />
          </Tooltip>
          <span className="fb-doc-title">Quarterly letter</span>
          <Tooltip text="Version history" placement="below">
            <IconButton icon={<Icon name="history" />} aria-label="Version history" />
          </Tooltip>
          <Tooltip text="Comments" placement="below">
            <IconButton icon={<Icon name="comment" />} aria-label="Comments" />
          </Tooltip>
          <Button variant="tonal" icon={<Icon name="share" />}>Share</Button>
        </div>
        <div className="fb-page">
          <p className="fb-page-title">Dear readers,</p>
          <p>
            Three months in, the new press is running every weekday. We printed more pages in October than in the whole of last spring, and the queue for
            proofs is down to a day.
          </p>
          <p className="fb-muted">Next we want to bring the binding in-house…</p>
        </div>
        <div className="fb-format" role="toolbar" aria-label="Formatting">
          {format.map(([icon, label, keys]) => (
            <Tooltip key={label} text={`${label} (${keys})`}>
              <IconButton
                icon={<Icon name={icon} />}
                aria-label={label}
                variant="standard"
                selected={label === 'Insert link' ? undefined : !!style[label]}
                onClick={() => label !== 'Insert link' && setStyle((s) => ({ ...s, [label]: !s[label] }))}
              />
            </Tooltip>
          ))}
          <span className="fb-format-gap" />
          <Tooltip text="Undo (Ctrl Z)">
            <IconButton icon={<Icon name="undo" />} aria-label="Undo" />
          </Tooltip>
          <Tooltip text="Redo (Ctrl Y)">
            <IconButton icon={<Icon name="redo" />} aria-label="Redo" />
          </Tooltip>
        </div>
      </div>

      <h2>Rich, explaining what a control means</h2>
      <div className="fb-cards">
        <section className="fb-card">
          <div className="fb-card-head">
            <span className="fb-card-label">Active readers</span>
            <Tooltip subhead="Who counts as active" supporting="Anyone who opened a letter in the last 28 days, counted once however many devices they use.">
              <IconButton icon={<Icon name="info" />} aria-label="About active readers" size="xs" />
            </Tooltip>
          </div>
          <span className="fb-metric">12,480</span>
          <span className="fb-delta">
            <Icon name="trending_up" size={18} />8% on last month
          </span>
        </section>
        <section className="fb-card">
          <div className="fb-card-head">
            <span className="fb-card-label">Storage</span>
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
              <IconButton icon={<Icon name="help" />} aria-label="About shared drives" size="xs" />
            </Tooltip>
          </div>
          <span className="fb-metric">68 GB</span>
          <span className="fb-delta fb-muted">of 100 GB, 41 GB in shared drives</span>
        </section>
        <section className="fb-card fb-card-wide">
          <div className="fb-card-head">
            <span className="fb-card-label">Letters</span>
            <Tooltip
              persistent
              subhead="New: quick filters"
              supporting="Pick a filter to narrow the list. This stays until you click elsewhere."
              actions={<Button variant="text">Got it</Button>}
            >
              <Button variant="tonal" size="xs" icon={<Icon name="auto_awesome" />}>What's new</Button>
            </Tooltip>
          </div>
          <ChipSet label="Filters">
            {['Drafts', 'Scheduled', 'Sent', 'Mine'].map((f) => (
              <Chip key={f} variant="filter" selected={!!filters[f]} onClick={() => setFilters((s) => ({ ...s, [f]: !s[f] }))}>
                {f}
              </Chip>
            ))}
          </ChipSet>
        </section>
      </div>
    </>
  );
}
