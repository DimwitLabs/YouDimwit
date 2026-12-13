import { useState } from 'react';
import { List, ListItem } from '../../lib/components/list/List';
import { Icon } from '../../lib/components/icon/Icon';
import { Checkbox } from '../../lib/components/checkbox/Checkbox';
import { Switch } from '../../lib/components/switch/Switch';

const avatar = (letter: string) => (
  <span style={{ width: 40, height: 40, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'var(--md-sys-color-primary-container)', color: 'var(--md-sys-color-on-primary-container)', fontWeight: 500 }}>{letter}</span>
);

export function ListsDemo() {
  const [selected, setSelected] = useState('Inbox');
  const [done, setDone] = useState<Record<string, boolean>>({ Milk: true });
  return (
    <>
      <p className="lead">One, two and three line items with leading and trailing content. The Expressive segmented style separates items into rounded segments.</p>
      <h2>Standard</h2>
      <div className="stage" style={{ padding: 0, overflow: 'hidden' }}>
        <List aria-label="Messages">
          <ListItem headline="Riya Shah" supporting="Lunch on Thursday?" leading={avatar('R')} trailingText="10:42" href="#lists" />
          <ListItem overline="Project" headline="Quarterly review" supporting="Slides are in the shared folder" leading={avatar('Q')} href="#lists" />
          <ListItem threeLine headline="Tomás García" supporting="The venue confirmed the booking, so we can send invitations this week and order the catering." leading={avatar('T')} trailingText="Mon" href="#lists" />
        </List>
      </div>
      <h2>Segmented, selectable</h2>
      <div className="stage">
        <List segmented aria-label="Folders">
          {[['inbox', 'Inbox', '24'], ['send', 'Sent', ''], ['drafts', 'Drafts', '2'], ['delete', 'Trash', '']].map(([icon, label, count]) => (
            <ListItem key={label} headline={label} leading={<Icon name={icon} />} trailingText={count} selected={selected === label} onClick={() => setSelected(label)} />
          ))}
        </List>
      </div>
      <h2>With controls</h2>
      <div className="stage">
        <List segmented aria-label="Shopping">
          {['Milk', 'Bread', 'Apples'].map((item) => (
            <ListItem key={item} headline={item} trailing={<Checkbox aria-label={item} checked={!!done[item]} onChange={() => setDone((d) => ({ ...d, [item]: !d[item] }))} />} />
          ))}
          <ListItem headline="Notify when delivered" supporting="Sends one notification" trailing={<Switch aria-label="Notify when delivered" defaultChecked />} />
        </List>
      </div>
    </>
  );
}
