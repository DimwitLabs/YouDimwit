import { LabelledDivider } from './Options';
import type { ReactNode } from 'react';
import { Divider } from '../../lib/components/divider/Divider';
import { Badge, BadgedIcon } from '../../lib/components/badge/Badge';
import { Icon } from '../../lib/components/icon/Icon';
import { Chip, ChipSet } from '../../lib/components/chip/Chip';
import { List, ListItem } from '../../lib/components/list/List';
import './small.css';

const avatar = (letter: string) => <span className="ydw-list-avatar" aria-hidden="true">{letter}</span>;

export function DividerDemo() {
  return (
    <>
      <p className="lead">A 1px line in outline variant. Full width between unrelated sections, inset between related items, vertical on wide layouts.</p>
      <h2>Full width and inset</h2>
      <div className="stage small-stage-tight">
        <div className="small-panel">
          <List aria-label="Inbox">
            <ListItem headline="Riya Shah" supporting="Lunch on Thursday?" leading={avatar('R')} trailingText="10:42" />
            <li role="presentation"><Divider inset="start" style={{ marginInlineStart: 68 }} /></li>
            <ListItem headline="Tomás García" supporting="Inset dividers line up with the text" leading={avatar('T')} trailingText="Mon" />
          </List>
          <Divider />
          <List aria-label="Archive">
            <ListItem headline="Archived" supporting="A full-width divider starts a new section" leading={<Icon name="archive" />} />
          </List>
          <Divider inset="start" />
          <List aria-label="Start inset">
            <ListItem headline="Inset at the start" supporting="16px from the leading edge" />
          </List>
          <Divider inset="both" />
          <List aria-label="Middle inset">
            <ListItem headline="Middle inset" supporting="16px from both edges" />
          </List>
        </div>
      </div>
      <h2>Inside content</h2>
      <div className="stage small-stage-tight">
        <article className="small-panel small-article">
          <h3 className="ydw-type-title-large">Field notes</h3>
          <p className="ydw-type-body-medium small-muted">
            Three weeks of sketches from the harbour, the hills and the market. An inset divider separates the text from the tags below it.
          </p>
          <Divider inset="both" />
          <ChipSet label="Topics">
            <Chip variant="filter" selected>Design</Chip>
            <Chip variant="filter">Research</Chip>
            <Chip variant="filter">Travel</Chip>
          </ChipSet>
        </article>
      </div>
      <h2>Vertical</h2>
      <p>On wider layouts a vertical divider splits one column from the next, such as figures that belong together.</p>
      <div className="stage small-stage-tight">
        <div className="small-panel small-stats">
          {[['Steps', '8,204'], ['Distance', '6.1 km'], ['Active', '47 min']].map(([label, value], i) => (
            <Stat key={label} label={label} value={value} divider={i > 0} />
          ))}
        </div>
      </div>
      <LabelledDivider />
    </>
  );
}

function Stat({ label, value, divider }: { label: string; value: string; divider: boolean }) {
  return (
    <>
      {divider && <Divider vertical />}
      <div className="small-stat">
        <span className="ydw-type-label-large small-muted">{label}</span>
        <span className="small-stat-value">{value}</span>
      </div>
    </>
  );
}

function Destination({ icon, label, badge, active }: { icon: string; label: string; badge: ReactNode; active?: boolean }) {
  return (
    <span className="small-nav-item" data-active={active || undefined}>
      <span className="small-nav-pill">
        <BadgedIcon icon={<Icon name={icon} filled={active} />} badge={badge} />
      </span>
      <span className="ydw-type-label-medium">{label}</span>
    </span>
  );
}

function Cell({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <span className="small-badge-cell">
      {children}
      <span className="ydw-type-label-medium">{caption}</span>
    </span>
  );
}

export function BadgeDemo() {
  return (
    <>
      <p className="lead">
        A small 6px dot for new activity, or a large badge with a count of up to four characters. Counts over the maximum show as 999+.
        Badges sit at the top trailing corner of an icon and keep the error colours.
      </p>
      <h2>Small and large</h2>
      <div className="stage small-badges">
        <Cell caption="Dot"><BadgedIcon icon={<Icon name="notifications" />} badge={<Badge label="New notifications" />} /></Cell>
        <Cell caption="One digit"><BadgedIcon icon={<Icon name="mail" />} badge={<Badge value={3} label="3 unread messages" />} /></Cell>
        <Cell caption="Two digits"><BadgedIcon icon={<Icon name="chat" />} badge={<Badge value={42} label="42 unread chats" />} /></Cell>
        <Cell caption="Over the max"><BadgedIcon icon={<Icon name="inbox" />} badge={<Badge value={1200} label="Over 999 items" />} /></Cell>
        <Cell caption="Short text"><BadgedIcon icon={<Icon name="campaign" />} badge={<Badge value="New" label="New announcements" />} /></Cell>
      </div>
      <h2>On navigation destinations</h2>
      <div className="stage small-stage-tight">
        <nav className="small-nav" aria-label="Badge example">
          <Destination icon="home" label="Home" active badge={<Badge label="Home has updates" />} />
          <Destination icon="mail" label="Mail" badge={<Badge value={8} label="8 unread" />} />
          <Destination icon="forum" label="Chat" badge={<Badge value={2400} label="Over 999 unread" />} />
          <Destination icon="person" label="You" badge={<Badge label="Profile needs attention" />} />
        </nav>
      </div>
      <h2>Next to text</h2>
      <p>When something follows the icon, put a large badge at the trailing edge instead, where it cannot collide.</p>
      <div className="stage small-stage-tight">
        <div className="small-panel">
          <List aria-label="Folders">
            <ListItem headline="Inbox" leading={<Icon name="inbox" />} trailing={<Badge value={12} label="12 unread" />} href="#badges" />
            <ListItem headline="Updates" leading={<Icon name="update" />} trailing={<Badge value={1500} label="Over 999 unread" />} href="#badges" />
            <ListItem headline="Sent" leading={<Icon name="send" />} href="#badges" />
          </List>
        </div>
      </div>
      <h2>Right to left</h2>
      <p>The badge follows the trailing corner, so in right-to-left layouts it moves to the icon's top left.</p>
      <div className="stage small-badges" dir="rtl">
        <Cell caption="Dot"><BadgedIcon icon={<Icon name="notifications" />} badge={<Badge label="New notifications" />} /></Cell>
        <Cell caption="Count"><BadgedIcon icon={<Icon name="mail" />} badge={<Badge value={3} label="3 unread messages" />} /></Cell>
        <Cell caption="Over the max"><BadgedIcon icon={<Icon name="inbox" />} badge={<Badge value={1200} label="Over 999 items" />} /></Cell>
      </div>
    </>
  );
}
