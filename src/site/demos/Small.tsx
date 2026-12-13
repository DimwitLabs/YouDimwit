import type { ReactNode } from 'react';
import { Divider } from '../../lib/components/divider/Divider';
import { Badge, BadgedIcon } from '../../lib/components/badge/Badge';
import { Icon } from '../../lib/components/icon/Icon';
import { Chip, ChipSet } from '../../lib/components/chip/Chip';
import { List, ListItem } from '../../lib/components/list/List';

const avatar = (letter: string) => <span className="ydw-list-avatar" aria-hidden="true">{letter}</span>;

export function DividerDemo() {
  return (
    <>
      <p className="lead">A 1px line in outline variant. Full width between unrelated sections, inset between related items, vertical on wide layouts.</p>
      <h2>Full width and inset</h2>
      <div className="stage" style={{ padding: 0, overflow: 'hidden', background: 'var(--md-sys-color-surface)' }}>
        <List aria-label="Inbox">
          <ListItem headline="Riya Shah" supporting="Lunch on Thursday?" leading={avatar('R')} />
          <li role="presentation"><Divider inset="start" style={{ marginInlineStart: 68 }} /></li>
          <ListItem headline="Tomás García" supporting="Inset dividers line up with the text" leading={avatar('T')} />
        </List>
        <Divider />
        <List aria-label="Archive">
          <ListItem headline="Archived" supporting="A full-width divider starts a new section" leading={<Icon name="archive" />} />
        </List>
        <Divider inset="start" />
        <List aria-label="Start inset">
          <ListItem headline="Inset at the start: 16px" />
        </List>
        <Divider inset="both" />
        <List aria-label="Middle inset">
          <ListItem headline="Middle inset: 16px on both sides" />
        </List>
      </div>
      <h2>Inside content</h2>
      <div className="stage" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <span className="ydw-type-body-medium">An inset divider can separate body text from the chips below it.</span>
        <Divider inset="both" style={{ marginBlock: 8 }} />
        <ChipSet label="Topics">
          <Chip variant="filter">Design</Chip>
          <Chip variant="filter">Research</Chip>
        </ChipSet>
      </div>
      <h2>Vertical</h2>
      <div className="stage stage-row" style={{ flexWrap: 'nowrap', alignItems: 'stretch', gap: 24 }}>
        <span className="ydw-type-body-medium" style={{ flex: 1 }}>On larger screens a vertical divider can split text from media, or one column from the next.</span>
        <Divider vertical />
        <span aria-hidden="true" style={{ flex: 1, minHeight: 96, borderRadius: 'var(--md-sys-shape-corner-large)', background: 'linear-gradient(135deg, var(--md-sys-color-tertiary-container), var(--md-sys-color-tertiary))' }} />
      </div>
    </>
  );
}

function Destination({ icon, label, badge, active }: { icon: string; label: string; badge: ReactNode; active?: boolean }) {
  return (
    <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, width: 80 }}>
      <span style={{ display: 'grid', placeItems: 'center', width: 56, height: 32, borderRadius: 16, background: active ? 'var(--md-sys-color-secondary-container)' : undefined }}>
        <BadgedIcon icon={<Icon name={icon} filled={active} />} badge={badge} />
      </span>
      <span className="ydw-type-label-medium">{label}</span>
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
      <div className="stage stage-row" style={{ gap: 32 }}>
        <BadgedIcon icon={<Icon name="notifications" />} badge={<Badge label="New notifications" />} />
        <BadgedIcon icon={<Icon name="mail" />} badge={<Badge value={3} label="3 unread messages" />} />
        <BadgedIcon icon={<Icon name="chat" />} badge={<Badge value={42} label="42 unread chats" />} />
        <BadgedIcon icon={<Icon name="inbox" />} badge={<Badge value={1200} label="Over 999 items" />} />
        <BadgedIcon icon={<Icon name="campaign" />} badge={<Badge value="New" label="New announcements" />} />
      </div>
      <h2>On navigation destinations</h2>
      <div className="stage stage-row" style={{ gap: 8 }}>
        <Destination icon="home" label="Home" active badge={<Badge label="Home has updates" />} />
        <Destination icon="mail" label="Mail" badge={<Badge value={8} label="8 unread" />} />
        <Destination icon="forum" label="Chat" badge={<Badge value={2400} label="Over 999 unread" />} />
        <Destination icon="person" label="You" badge={<Badge label="Profile needs attention" />} />
      </div>
      <h2>Next to text</h2>
      <p>When something follows the icon, put a large badge at the trailing edge instead, where it cannot collide.</p>
      <div className="stage" style={{ maxWidth: 360, padding: 8 }}>
        <List aria-label="Folders">
          <ListItem headline="Inbox" leading={<Icon name="inbox" />} trailing={<Badge value={12} label="12 unread" />} href="#badges" />
          <ListItem headline="Updates" leading={<Icon name="update" />} trailing={<Badge value={1500} label="Over 999 unread" />} href="#badges" />
        </List>
      </div>
      <h2>Right to left</h2>
      <div className="stage stage-row" dir="rtl" style={{ gap: 32 }}>
        <BadgedIcon icon={<Icon name="notifications" />} badge={<Badge label="New notifications" />} />
        <BadgedIcon icon={<Icon name="mail" />} badge={<Badge value={3} label="3 unread messages" />} />
      </div>
    </>
  );
}
