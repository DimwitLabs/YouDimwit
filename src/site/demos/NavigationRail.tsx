import { useState, type ReactNode } from 'react';
import { NavigationRail, NavigationRailItem, NavigationRailSection } from '../../lib/components/navigation-rail/NavigationRail';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Icon } from '../../lib/components/icon/Icon';
import { Fab } from '../../lib/components/fab/Fab';
import { Badge } from '../../lib/components/badge/Badge';
import { Switch } from '../../lib/components/switch/Switch';
import { List, ListItem } from '../../lib/components/list/List';
import './navigation-rail.css';

const items: [string, string, ReactNode?][] = [
  ['inbox', 'Inbox', <Badge key="b" value={12} label="12 unread" />],
  ['send', 'Sent'],
  ['star', 'Starred', <Badge key="b" />],
  ['delete', 'Trash'],
];
const labels = ['Family', 'Travel', 'Receipts'];

const mail: Record<string, [string, string, string][]> = {
  Inbox: [['Ana Silva', 'Dinner on Friday?', '09:12'], ['Harbour Bank', 'Your statement is ready', '08:40'], ['Climbing crew', 'New route on the north wall', 'Tue'], ['Sam Okafor', 'Photos from the weekend', 'Mon'], ['Library', 'Your hold is ready to collect', 'Sun']],
  Sent: [['To Mira Chen', 'Re: flat viewing on Saturday', '07:58'], ['To Jonas Berg', 'Train times for the 14th', 'Tue']],
  Starred: [['Airline', 'Your booking is confirmed', 'Mon'], ['Mira Chen', 'Flat viewing on Saturday', 'Sun']],
  Trash: [['Newsletter', 'Ten ways to enjoy autumn', 'Sat']],
};

function Frame({ children, active, note }: { children: ReactNode; active: string; note?: string }) {
  const rows = mail[active] ?? [['Nothing here yet', `Messages labelled ${active} show up here`, '']];
  return (
    <div className="rail-window">
      {children}
      <section className="rail-pane" aria-label={active}>
        <h3 className="ydw-type-title-large">{active}</h3>
        {note && <p className="rail-note">{note}</p>}
        <List>
          {rows.map(([from, subject, when]) => (
            <ListItem key={from + subject} headline={from} supporting={subject} trailingText={when} leading={<span className="ydw-list-avatar" aria-hidden="true">{from.replace('To ', '')[0]}</span>} />
          ))}
        </List>
      </section>
    </div>
  );
}

export function NavigationRailDemo() {
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState('Inbox');
  const [centered, setCentered] = useState(false);
  const [modal, setModal] = useState(false);
  const [immersive, setImmersive] = useState(false);

  const destinations = (withSecondary: boolean, onPick?: () => void) => (
    <>
      {items.map(([icon, label, badge]) => (
        <NavigationRailItem
          key={label}
          icon={<Icon name={icon} />}
          label={label}
          badge={badge}
          active={active === label}
          onClick={() => {
            setActive(label);
            onPick?.();
          }}
        />
      ))}
      {withSecondary && (
        <NavigationRailSection label="Labels">
          {labels.map((l) => (
            <NavigationRailItem key={l} icon={<Icon name="label" />} label={l} active={active === l} onClick={() => { setActive(l); onPick?.(); }} />
          ))}
        </NavigationRailSection>
      )}
    </>
  );

  const menu = (open: boolean, onClick: () => void) => (
    <IconButton icon={<Icon name={open ? 'menu_open' : 'menu'} />} aria-label={open ? 'Collapse navigation' : 'Expand navigation'} aria-expanded={open} onClick={onClick} />
  );

  return (
    <>
      <p className="lead">
        Collapsed or expanded; the expanded rail replaces the navigation drawer and can show secondary destinations, and its modal form overlays the page. The menu button switches between them, and a FAB sits at the top, growing into an extended FAB when expanded. This site's own navigation is one.
      </p>
      <h2>Collapsed and expanded</h2>
      <div className="rail-controls">
        <Switch label="Centre the destinations" checked={centered} onChange={(e) => setCentered(e.target.checked)} />
      </div>
      <Frame active={active}>
        <NavigationRail
          aria-label="Mail"
          expanded={expanded}
          align={centered ? 'center' : 'top'}
          divider
          header={
            <>
              {menu(expanded, () => setExpanded((e) => !e))}
              <Fab icon={<Icon name="edit" />} label="Compose" expanded={expanded} lowered color="tertiary-container" />
            </>
          }
        >
          {destinations(expanded)}
        </NavigationRail>
      </Frame>
      <h2>Modal</h2>
      <Frame active={active} note="The modal rail covers the page, over a scrim, and closes on Esc, a scrim click or a choice.">
        <div className="rail-menu">{menu(false, () => setModal(true))}</div>
        <NavigationRail aria-label="Mail" modal open={modal} onClose={() => setModal(false)} header={menu(true, () => setModal(false))}>
          {destinations(true, () => setModal(false))}
        </NavigationRail>
      </Frame>
      <h2>Hidden when collapsed</h2>
      <Frame active={active} note="For immersive views: the rail is hidden until the menu button opens it.">
        {!immersive && <div className="rail-menu">{menu(false, () => setImmersive(true))}</div>}
        <NavigationRail aria-label="Mail" expanded={immersive} hideWhenCollapsed header={menu(true, () => setImmersive(false))}>
          {destinations(true)}
        </NavigationRail>
      </Frame>
    </>
  );
}
