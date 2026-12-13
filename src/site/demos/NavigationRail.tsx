import { useState } from 'react';
import { NavigationRail, NavigationRailItem } from '../../lib/components/navigation-rail/NavigationRail';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Icon } from '../../lib/components/icon/Icon';

const items = [
  ['inbox', 'Inbox'],
  ['send', 'Sent'],
  ['star', 'Starred'],
  ['delete', 'Trash'],
];

export function NavigationRailDemo() {
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState('Inbox');
  return (
    <>
      <p className="lead">Collapsed or expanded; the expanded rail replaces the navigation drawer, and its modal form overlays the page. This site's own navigation is one.</p>
      <div className="stage" style={{ padding: 0, overflow: 'hidden', display: 'flex', height: 480 }}>
        <NavigationRail
          aria-label="Mail"
          expanded={expanded}
          header={<IconButton icon={<Icon name={expanded ? 'menu_open' : 'menu'} />} aria-label={expanded ? 'Collapse' : 'Expand'} onClick={() => setExpanded((e) => !e)} />}
        >
          {items.map(([icon, label]) => (
            <NavigationRailItem key={label} icon={<Icon name={icon} />} label={label} active={active === label} onClick={() => setActive(label)} />
          ))}
        </NavigationRail>
        <div style={{ flex: 1, padding: 24 }} className="ydw-type-body-large">{active}</div>
      </div>
    </>
  );
}
