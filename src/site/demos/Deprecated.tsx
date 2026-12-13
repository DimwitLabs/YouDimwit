import { useState } from 'react';
import { SegmentedButton } from '../../lib/components/segmented-button/SegmentedButton';
import { BottomAppBar } from '../../lib/components/bottom-app-bar/BottomAppBar';
import { NavigationDrawer, NavigationDrawerItem, NavigationDrawerSection } from '../../lib/components/navigation-drawer/NavigationDrawer';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Fab } from '../../lib/components/fab/Fab';
import { Button } from '../../lib/components/button/Button';
import { Icon } from '../../lib/components/icon/Icon';
import { href } from '../router';

function Replaced({ by, name }: { by: string; name: string }) {
  return (
    <p className="replaced-note">
      <Icon name="info" />
      <span>
        Not recommended in M3 Expressive. Use the <a href={href(by)}>{name}</a> for new work; this one is here for apps still on the earlier Material 3.
      </span>
    </p>
  );
}

export function SegmentedButtonsDemo() {
  const [view, setView] = useState('week');
  const [sizes, setSizes] = useState<string[]>(['m']);
  return (
    <>
      <Replaced by="button-groups" name="connected button group" />
      <p className="lead">Two to five options in one outlined row. A selected segment fills with secondary container and shows a check.</p>
      <h2>Single select</h2>
      <div className="stage">
        <SegmentedButton
          aria-label="Calendar view"
          value={view}
          onChange={setView}
          segments={[
            { value: 'day', label: 'Day', icon: <Icon name="calendar_view_day" /> },
            { value: 'week', label: 'Week', icon: <Icon name="calendar_view_week" /> },
            { value: 'month', label: 'Month', icon: <Icon name="calendar_view_month" /> },
          ]}
        />
      </div>
      <h2>Multi-select</h2>
      <div className="stage">
        <SegmentedButton
          aria-label="Sizes"
          multiple
          value={sizes}
          onChange={setSizes}
          segments={['xs', 's', 'm', 'l', 'xl'].map((v) => ({ value: v, label: v.toUpperCase(), disabled: v === 'xs' }))}
        />
      </div>
    </>
  );
}

export function BottomAppBarDemo() {
  return (
    <>
      <Replaced by="toolbars" name="docked toolbar" />
      <p className="lead">Up to four actions along the bottom edge of a phone screen, with an optional FAB at the end.</p>
      <div className="stage" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ height: 160 }} />
        <BottomAppBar aria-label="Note actions" fab={<Fab lowered color="secondary-container" icon={<Icon name="add" />} aria-label="New note" />}>
          {['check_box', 'brush', 'mic', 'image'].map((i) => (
            <IconButton key={i} icon={<Icon name={i} />} aria-label={i.replace('_', ' ')} />
          ))}
        </BottomAppBar>
      </div>
    </>
  );
}

const folders = [
  ['inbox', 'Inbox', '24'],
  ['send', 'Outbox', ''],
  ['favorite', 'Favourites', ''],
  ['delete', 'Trash', ''],
];

export function NavigationDrawerDemo() {
  const [active, setActive] = useState('Inbox');
  const [open, setOpen] = useState(false);
  const items = (
    <>
      <NavigationDrawerSection label="Folders">
        {folders.map(([icon, label, badge]) => (
          <NavigationDrawerItem key={label} icon={<Icon name={icon} />} label={label} badge={badge || undefined} active={active === label} onClick={() => { setActive(label); setOpen(false); }} />
        ))}
      </NavigationDrawerSection>
      <NavigationDrawerSection label="Labels">
        {['Family', 'School', 'Work'].map((l) => (
          <NavigationDrawerItem key={l} icon={<Icon name="label" />} label={l} active={active === l} onClick={() => { setActive(l); setOpen(false); }} />
        ))}
      </NavigationDrawerSection>
    </>
  );
  return (
    <>
      <Replaced by="navigation-rail" name="expanded navigation rail" />
      <p className="lead">A 360px panel of destinations. Standard drawers sit beside the content; modal ones slide over it behind a scrim.</p>
      <h2>Standard</h2>
      <div className="stage" style={{ padding: 0, overflow: 'hidden', display: 'flex', height: 520 }}>
        <NavigationDrawer aria-label="Mail" headline="Mail">{items}</NavigationDrawer>
        <div style={{ flex: 1, padding: 24 }} className="ydw-type-body-large">{active}</div>
      </div>
      <h2>Modal</h2>
      <div className="stage">
        <Button variant="tonal" icon={<Icon name="menu" />} onClick={() => setOpen(true)}>Open drawer</Button>
      </div>
      <NavigationDrawer modal open={open} onClose={() => setOpen(false)} aria-label="Mail, modal" headline="Mail">{items}</NavigationDrawer>
    </>
  );
}
