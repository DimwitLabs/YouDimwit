import { useState, type ReactNode } from 'react';
import { NavigationRail, NavigationRailItem, NavigationRailSection } from '../../lib/components/navigation-rail/NavigationRail';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Icon } from '../../lib/components/icon/Icon';
import { Fab } from '../../lib/components/fab/Fab';
import { Badge } from '../../lib/components/badge/Badge';
import { Switch } from '../../lib/components/switch/Switch';

const items: [string, string, ReactNode?][] = [
  ['inbox', 'Inbox', <Badge key="b" value={12} label="12 unread" />],
  ['send', 'Sent'],
  ['star', 'Starred', <Badge key="b" />],
  ['delete', 'Trash'],
];
const labels = ['Family', 'Travel', 'Receipts'];

function Frame({ children, page }: { children: ReactNode; page: string }) {
  return (
    <div className="stage" style={{ padding: 0, overflow: 'hidden', display: 'flex', height: 520 }}>
      {children}
      <div style={{ flex: 1, padding: 24 }} className="ydw-type-body-large">{page}</div>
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
      <div className="stage stage-row">
        <Switch label="Centre the destinations" checked={centered} onChange={(e) => setCentered(e.target.checked)} />
      </div>
      <Frame page={active}>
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
      <Frame page={`${active}. The modal rail covers the page, over a scrim, and closes on Esc, a scrim click or a choice.`}>
        <div style={{ padding: '44px 8px 0' }}>{menu(false, () => setModal(true))}</div>
        <NavigationRail aria-label="Mail" modal open={modal} onClose={() => setModal(false)} header={menu(true, () => setModal(false))}>
          {destinations(true, () => setModal(false))}
        </NavigationRail>
      </Frame>
      <h2>Hidden when collapsed</h2>
      <Frame page={`${active}. For immersive views: the rail is hidden until the menu button opens it.`}>
        {!immersive && <div style={{ padding: '44px 8px 0' }}>{menu(false, () => setImmersive(true))}</div>}
        <NavigationRail aria-label="Mail" expanded={immersive} hideWhenCollapsed header={menu(true, () => setImmersive(false))}>
          {destinations(true)}
        </NavigationRail>
      </Frame>
    </>
  );
}
