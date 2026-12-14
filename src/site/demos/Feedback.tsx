import { useState, type ReactNode } from 'react';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Icon } from '../../lib/components/icon/Icon';
import { List, ListItem } from '../../lib/components/list/List';
import { Fab } from '../../lib/components/fab/Fab';
import { TopAppBar } from '../../lib/components/app-bar/TopAppBar';
import { SnackbarHost, useSnackbar } from '../../lib/components/snackbar/Snackbar';
import './feedback.css';

function Phone({ label, children }: { label: string; children: ReactNode }) {
  return (
    <figure className="phone">
      <figcaption className="stage-label">{label}</figcaption>
      <div className="phone-screen fb-screen">
        <div className="phone-status" aria-hidden="true">
          <span>9:41</span>
          <span className="phone-status-icons">
            <Icon name="signal_cellular_alt" size={16} />
            <Icon name="wifi" size={16} />
            <Icon name="battery_full" size={16} />
          </span>
        </div>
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
      <div className="fb-bubbles">
        {messages.map((m, i) => (
          <p key={i} className="fb-bubble">{m}</p>
        ))}
      </div>
      <div className="fb-compose">
        <span className="fb-field">On my way now</span>
        <IconButton variant="filled" icon={<Icon name="send" />} aria-label="Send" onClick={send} />
      </div>
    </div>
  );
}

export function SnackbarDemo() {
  return (
    <>
      <p className="lead">
        Brief messages at the bottom of the window, one at a time. Plain ones leave after four seconds, so on the web say the same thing inline too; ones with an action stay until acted on or closed.
        Each phone below has its own snackbar host, so its messages stay inside it.
      </p>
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
      </div>
    </>
  );
}
