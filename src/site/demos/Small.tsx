import { Divider } from '../../lib/components/divider/Divider';
import { Badge, BadgedIcon } from '../../lib/components/badge/Badge';
import { Icon } from '../../lib/components/icon/Icon';
import { List, ListItem } from '../../lib/components/list/List';

export function DividerDemo() {
  return (
    <>
      <p className="lead">A thin line in outline variant, full width or inset.</p>
      <div className="stage" style={{ padding: 0, overflow: 'hidden' }}>
        <List>
          <ListItem headline="Full width below" />
        </List>
        <Divider />
        <List>
          <ListItem headline="Inset below" leading={<Icon name="mail" />} />
        </List>
        <Divider inset="start" />
        <List>
          <ListItem headline="Inset on both sides below" />
        </List>
        <Divider inset="both" />
        <div className="stage-row" style={{ padding: 16, height: 72 }}>
          <span>Left</span>
          <Divider vertical />
          <span>Right</span>
        </div>
      </div>
    </>
  );
}

export function BadgeDemo() {
  return (
    <>
      <p className="lead">A small dot for new activity, or a count. Counts over the maximum show as 999+.</p>
      <div className="stage stage-row" style={{ gap: 32 }}>
        <BadgedIcon icon={<Icon name="notifications" />} badge={<Badge label="New notifications" />} />
        <BadgedIcon icon={<Icon name="mail" />} badge={<Badge value={3} label="3 unread messages" />} />
        <BadgedIcon icon={<Icon name="chat" />} badge={<Badge value={42} label="42 unread chats" />} />
        <BadgedIcon icon={<Icon name="inbox" />} badge={<Badge value={1200} label="Over 999 items" />} />
      </div>
    </>
  );
}
