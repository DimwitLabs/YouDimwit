import { useState } from 'react';
import { List, ListGroup, ListItem } from '../../lib/components/list/List';
import { Icon } from '../../lib/components/icon/Icon';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Checkbox } from '../../lib/components/checkbox/Checkbox';
import { Radio } from '../../lib/components/radio/Radio';
import { Switch } from '../../lib/components/switch/Switch';
import { Divider } from '../../lib/components/divider/Divider';
import { NavigationRail, NavigationRailItem } from '../../lib/components/navigation-rail/NavigationRail';
import { TopAppBar } from '../../lib/components/app-bar/TopAppBar';
import { Fab } from '../../lib/components/fab/Fab';
import { Frame, useWidth } from '../examples/Frame';
import './lists.css';

const avatar = (letter: string) => <span className="ydw-list-avatar" aria-hidden="true">{letter}</span>;
const swatch = (hue: string, cls = 'ydw-list-image') => (
  <span className={cls} aria-hidden="true" style={{ display: 'grid', placeItems: 'center', color: 'var(--md-sys-color-on-primary)', background: `linear-gradient(135deg, var(--md-sys-color-${hue}), var(--md-sys-color-${hue}-container))` }}>
    {cls === 'ydw-list-video' && <Icon name="play_arrow" filled />}
  </span>
);
const half = { display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))' } as const;

const contacts: [string, string, string, string][] = [
  ['Ana Silva', 'Product designer', 'ana@example.com', 'Lisbon'],
  ['Ben Okafor', 'Climbing partner', 'ben@example.com', 'Leeds'],
  ['Chloé Martin', 'Neighbour, flat 4', 'chloe@example.com', 'Lyon'],
  ['Daniel Berg', 'Brother', 'daniel@example.com', 'Oslo'],
  ['Emi Tanaka', 'Book club', 'emi@example.com', 'Kyoto'],
  ['Farah Haddad', 'Dentist', 'farah@example.com', 'Beirut'],
  ['Gus Reyes', 'Football on Thursdays', 'gus@example.com', 'Oaxaca'],
];

function ContactsWindow() {
  const [ref, width] = useWidth();
  const [picked, setPicked] = useState<string | null>(null);
  const [at, setAt] = useState('Contacts');
  const twoPane = width >= 840;
  const shown = picked ?? (twoPane ? contacts[0][0] : null);
  const contact = contacts.find((c) => c[0] === shown);
  const list = (
    <div className="ex-window-pane ls-list-pane">
      <TopAppBar variant="small" title="Contacts" trailing={<IconButton icon={<Icon name="search" />} aria-label="Search contacts" />} />
      <List aria-label="Contacts" className="ls-list">
        {contacts.map(([name, role]) => (
          <ListItem key={name} headline={name} supporting={role} leading={avatar(name[0])} selected={twoPane && shown === name} onClick={() => setPicked(name)} />
        ))}
      </List>
    </div>
  );
  const detail = contact && (
    <div className="ex-window-pane ls-detail-pane">
      <TopAppBar
        variant="small"
        title=""
        leading={twoPane ? undefined : <IconButton icon={<Icon name="arrow_back" />} aria-label="Back to contacts" onClick={() => setPicked(null)} />}
        trailing={
          <>
            <IconButton icon={<Icon name="edit" />} aria-label="Edit" />
            <IconButton icon={<Icon name="more_vert" />} aria-label="More" />
          </>
        }
      />
      <div className="ls-detail">
        <span className="ls-detail-avatar" aria-hidden="true">{contact[0][0]}</span>
        <p className="ls-detail-name">{contact[0]}</p>
        <p className="ls-detail-role">{contact[1]}</p>
      </div>
      <List aria-label={`${contact[0]}, details`}>
        <ListItem headline={contact[2]} supporting="Email" leading={<Icon name="mail" />} />
        <ListItem headline="+44 20 7946 0321" supporting="Mobile" leading={<Icon name="call" />} />
        <ListItem headline={contact[3]} supporting="Home" leading={<Icon name="location_on" />} />
      </List>
    </div>
  );
  return (
    <Frame title="Contacts: list and detail side by side" edge>
      <div ref={ref} className="ex-window">
        <NavigationRail
          aria-label="People"
          className="ex-window-rail"
          header={
            <>
              <IconButton icon={<Icon name="menu" />} aria-label="Menu" />
              <Fab icon={<Icon name="person_add" />} aria-label="New contact" lowered color="tertiary-container" />
            </>
          }
        >
          {[['contacts', 'Contacts'], ['star', 'Favourites'], ['group', 'Groups']].map(([icon, label]) => (
            <NavigationRailItem key={label} icon={<Icon name={icon} />} label={label} active={at === label} onClick={() => setAt(label)} />
          ))}
        </NavigationRail>
        {twoPane ? (
          <>
            {list}
            {detail}
          </>
        ) : (
          (shown && detail) || list
        )}
      </div>
    </Frame>
  );
}

export function ListsDemo() {
  const [folder, setFolder] = useState('Inbox');
  const [done, setDone] = useState<Record<string, boolean>>({ Milk: true });
  const [ring, setRing] = useState('Chime');
  const [starred, setStarred] = useState<Record<string, boolean>>({ 'Trip photos': true });
  return (
    <>
      <p className="lead">
        Expressive lists come in two styles. Standard items sit flat on the page; segmented items are separate rounded segments with a 2px gap.
        Either way an item rounds fully when pressed, focused or selected.
      </p>

      <h2>On wider windows</h2>
      <p>
        On a phone a list runs edge to edge and choosing an item opens its details on a page of their own. From the expanded size the list and the details sit side by
        side in two panes, and the chosen item stays selected. Switch the preview to tablet or phone and they go back to one pane at a time, with a back button.
      </p>
      <ContactsWindow />

      <h2>Standard and segmented</h2>
      <div className="stage" style={half}>
        <div>
          <span className="stage-label">Standard</span>
          <List aria-label="Folders, standard">
            {[['inbox', 'Inbox', '24'], ['send', 'Sent', ''], ['drafts', 'Drafts', '2']].map(([icon, label, count]) => (
              <ListItem key={label} headline={label} leading={<Icon name={icon} />} trailingText={count} selected={folder === label} onClick={() => setFolder(label)} />
            ))}
          </List>
        </div>
        <div>
          <span className="stage-label">Segmented</span>
          <List segmented aria-label="Folders, segmented">
            {[['inbox', 'Inbox', '24'], ['send', 'Sent', ''], ['drafts', 'Drafts', '2']].map(([icon, label, count]) => (
              <ListItem key={label} headline={label} leading={<Icon name={icon} />} trailingText={count} selected={folder === label} onClick={() => setFolder(label)} />
            ))}
          </List>
        </div>
      </div>

      <h2>Leading content and line counts</h2>
      <p>An item grows to 56, 72 or 88px with its text. Three-line items align their content to the top.</p>
      <div className="stage" style={half}>
        <List segmented aria-label="Leading content">
          <ListItem headline="Text only" />
          <ListItem headline="Leading icon" supporting="Gives a quick visual cue" leading={<Icon name="lightbulb" />} />
          <ListItem headline="Riya Shah" supporting="Avatar for a person" leading={avatar('R')} trailingText="10:42" />
        </List>
        <List segmented aria-label="Media and three lines">
          <ListItem overline="Gallery" headline="Leading image" supporting="56px square, small corners" leading={swatch('tertiary')} />
          <ListItem headline="Leading video" supporting="A wider thumbnail" leading={swatch('secondary', 'ydw-list-video')} trailingText="3:24" />
          <ListItem
            threeLine
            headline="Three lines"
            supporting="Two lines of text make it 88px tall, with its icons pinned to the top."
            leading={avatar('T')}
            trailing={<Icon name="lock" />}
          />
        </List>
      </div>

      <h2>Selection modes</h2>
      <p>A list uses one mode at a time. In selection lists the whole item is the label, so a tap anywhere on it toggles the control.</p>
      <div className="stage" style={half}>
        <div>
          <span className="stage-label">Single action: each item is a link</span>
          <List segmented aria-label="Settings sections">
            {[['wifi', 'Network'], ['notifications', 'Notifications'], ['palette', 'Display']].map(([icon, label]) => (
              <ListItem key={label} headline={label} leading={<Icon name={icon} />} trailing={<Icon name="chevron_right" />} href="#lists" />
            ))}
          </List>
        </div>
        <div>
          <span className="stage-label">Single select: radios</span>
          <List segmented aria-label="Ringtone">
            {['Chime', 'Marimba', 'Pulse'].map((r) => (
              <ListItem key={r} control headline={r} leading={<Radio name="ring" value={r} checked={ring === r} onChange={() => setRing(r)} />} />
            ))}
            <ListItem control headline="Classic" supporting="Not downloaded" leading={<Radio name="ring" value="Classic" disabled />} />
          </List>
        </div>
        <div>
          <span className="stage-label">Multi select: checkboxes</span>
          <List segmented aria-label="Shopping">
            {['Milk', 'Bread', 'Apples'].map((item) => (
              <ListItem key={item} control headline={item} trailing={<Checkbox checked={!!done[item]} onChange={() => setDone((d) => ({ ...d, [item]: !d[item] }))} />} />
            ))}
            <ListItem control headline="Coffee" supporting="Out of stock" trailing={<Checkbox disabled defaultChecked />} />
          </List>
        </div>
        <div>
          <span className="stage-label">Multi select: switches</span>
          <List segmented aria-label="Notifications">
            <ListItem control headline="Delivery updates" leading={<Icon name="local_shipping" />} trailing={<Switch defaultChecked />} />
            <ListItem control headline="Offers" supporting="At most one a week" leading={<Icon name="sell" />} trailing={<Switch />} />
            <ListItem control headline="Account alerts" supporting="Always on" leading={<Icon name="shield" />} trailing={<Switch defaultChecked disabled />} />
          </List>
        </div>
        <div>
          <span className="stage-label">Multi action: icon buttons</span>
          <List segmented aria-label="Albums">
            {['Trip photos', 'Garden', 'Old phone'].map((a, i) => (
              <ListItem
                key={a}
                headline={a}
                supporting={`${[128, 42, 903][i]} items`}
                leading={swatch(['primary', 'tertiary', 'secondary'][i])}
                href="#lists"
                actions={
                  <>
                    <IconButton icon={<Icon name="star" filled={!!starred[a]} />} aria-label={`Star ${a}`} selected={!!starred[a]} onClick={() => setStarred((s) => ({ ...s, [a]: !s[a] }))} />
                    <IconButton icon={<Icon name="more_vert" />} aria-label={`More options for ${a}`} />
                  </>
                }
              />
            ))}
          </List>
        </div>
        <div>
          <span className="stage-label">Non-interactive</span>
          <List segmented aria-label="Opening hours">
            {[['Monday to Friday', '8:00–18:00'], ['Saturday', '9:00–14:00'], ['Sunday', 'Closed']].map(([d, h]) => (
              <ListItem key={d} headline={d} trailingText={h} />
            ))}
          </List>
        </div>
      </div>

      <h2>Expand and collapse</h2>
      <div className="stage" style={half}>
        <List segmented aria-label="Storage">
          <ListGroup headline="Photos" supporting="12.4 GB" leading={<Icon name="photo_library" />} defaultOpen>
            <ListItem headline="Camera" trailingText="9.1 GB" href="#lists" />
            <ListItem headline="Screenshots" trailingText="2.0 GB" href="#lists" />
            <ListItem headline="Downloads" trailingText="1.3 GB" href="#lists" />
          </ListGroup>
          <ListGroup headline="Apps" supporting="6.8 GB" leading={<Icon name="apps" />}>
            <ListItem headline="Maps" trailingText="2.2 GB" href="#lists" />
            <ListItem headline="Music" trailingText="4.6 GB" href="#lists" />
          </ListGroup>
        </List>
      </div>

      <h2>States</h2>
      <div className="stage" style={half}>
        <List segmented aria-label="States">
          <ListItem headline="Enabled" leading={<Icon name="circle" />} onClick={() => {}} />
          <ListItem headline="Selected" leading={<Icon name="check_circle" />} onClick={() => {}} selected />
          <ListItem headline="Disabled" leading={<Icon name="block" />} onClick={() => {}} disabled />
          <ListItem headline="Selected and disabled" leading={<Icon name="block" />} onClick={() => {}} selected disabled />
        </List>
      </div>

      <h2>Dividers</h2>
      <p>Gaps separate items in contained lists; keep dividers for uncontained lists that need a stronger break.</p>
      <div className="stage" style={{ padding: 8 }}>
        <div style={{ borderRadius: 20, overflow: 'hidden', background: 'var(--md-sys-color-surface)' }}>
        <List aria-label="Messages">
          <ListItem headline="Riya Shah" supporting="Lunch on Thursday?" leading={avatar('R')} trailingText="10:42" href="#lists" />
          <li role="presentation"><Divider inset="start" style={{ marginInlineStart: 68 }} /></li>
          <ListItem headline="Tomás García" supporting="Invitations go out this week" leading={avatar('T')} trailingText="Mon" href="#lists" />
          <li role="presentation"><Divider inset="start" style={{ marginInlineStart: 68 }} /></li>
          <ListItem headline="Quarterly review" supporting="Slides are in the shared folder" leading={avatar('Q')} trailingText="Sep 3" href="#lists" />
        </List>
        </div>
      </div>
    </>
  );
}
