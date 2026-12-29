import { RailWithBrand } from './MoreOptions';
import { useState, type ReactNode } from 'react';
import { NavigationRail, NavigationRailItem, NavigationRailSection } from '../../lib/components/navigation-rail/NavigationRail';
import { NavigationBar, NavigationBarItem } from '../../lib/components/navigation-bar/NavigationBar';
import { TopAppBar } from '../../lib/components/app-bar/TopAppBar';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Icon } from '../../lib/components/icon/Icon';
import { Fab } from '../../lib/components/fab/Fab';
import { Badge } from '../../lib/components/badge/Badge';
import { List, ListItem } from '../../lib/components/list/List';
import { Frame, useWidth } from '../examples/Frame';
import { PhoneStatus } from './PhoneStatus';
import { href } from '../router';
import './navigation-rail.css';

const items: [string, string, ReactNode?][] = [
  ['inbox', 'Inbox', <Badge key="b" value={12} label="12 unread" />],
  ['send', 'Sent'],
  ['star', 'Starred', <Badge key="b" />],
  ['delete', 'Trash'],
];
const labels = ['Family', 'Travel'];

const mail: Record<string, [string, string, string][]> = {
  Inbox: [
    ['Ana Silva', 'Dinner on Friday? I booked the place by the harbour', '09:12'],
    ['Harbour Bank', 'Your statement for May is ready', '08:40'],
    ['Climbing crew', 'New route on the north wall', 'Tue'],
    ['Sam Okafor', 'Photos from the weekend', 'Mon'],
    ['Library', 'Your hold is ready to collect', 'Sun'],
    ['Mira Chen', 'Flat viewing on Saturday', 'Sat'],
    ['Jonas Berg', 'Train times for the 14th', 'Fri'],
  ],
  Sent: [['To Mira Chen', 'Re: flat viewing on Saturday', '07:58'], ['To Jonas Berg', 'Train times for the 14th', 'Tue']],
  Starred: [['Airline', 'Your booking is confirmed', 'Mon'], ['Mira Chen', 'Flat viewing on Saturday', 'Sun']],
  Trash: [['Newsletter', 'Ten ways to enjoy autumn', 'Sat']],
  Family: [['Mum', 'Sunday lunch at ours?', 'Sun']],
  Travel: [['Airline', 'Check-in is open for Lisbon', 'Mon'], ['Ryokan Yachiyo', 'We look forward to your stay', 'Apr']],
  Receipts: [['Harbour Bank', 'Card payment, €48.20', 'Tue'], ['Bookshop', 'Your order has shipped', 'Mon']],
};

function Messages({ active }: { active: string }) {
  return (
    <List aria-label={active}>
      {(mail[active] ?? []).map(([from, subject, when]) => (
        <ListItem
          key={from + subject}
          headline={from}
          supporting={subject}
          trailingText={when}
          leading={
            <span className="ydw-list-avatar" aria-hidden="true">
              {from.replace('To ', '')[0]}
            </span>
          }
        />
      ))}
    </List>
  );
}

const menuButton = (open: boolean, onClick: () => void) => (
  <IconButton icon={<Icon name={open ? 'menu_open' : 'menu'} />} aria-label={open ? 'Collapse navigation' : 'Expand navigation'} aria-expanded={open} onClick={onClick} />
);

/**
 * Mail as it adapts to the window: a rail from 600px that expands in place from 840px and opens as a modal below that,
 * and a navigation bar on compact windows.
 */
function MailWindow({ title, startExpanded, startWidth, align }: { title: string; startExpanded?: boolean; startWidth?: 'tablet'; align?: 'center' }) {
  const [ref, width] = useWidth();
  const [active, setActive] = useState('Inbox');
  const [expanded, setExpanded] = useState(!!startExpanded);
  const [modal, setModal] = useState(false);
  const compact = width < 600;
  const standardExpanded = expanded && width >= 840;
  const pick = (label: string) => {
    setActive(label);
    setModal(false);
  };
  const destinations = (withLabels: boolean) => (
    <>
      {items.map(([icon, label, badge]) => (
        <NavigationRailItem key={label} icon={<Icon name={icon} />} label={label} badge={badge} active={active === label} onClick={() => pick(label)} />
      ))}
      {withLabels && (
        <NavigationRailSection label="Labels">
          {labels.map((l) => (
            <NavigationRailItem key={l} icon={<Icon name="label" />} label={l} active={active === l} onClick={() => pick(l)} />
          ))}
        </NavigationRailSection>
      )}
    </>
  );
  const compose = (extended: boolean) => <Fab icon={<Icon name="edit" />} label="Compose" expanded={extended} lowered color="tertiary-container" />;

  return (
    <Frame title={title} edge startWidth={startWidth}>
      <div ref={ref} className="ex-window rail-window">
        <NavigationRail
          aria-label="Mail"
          className="ex-window-rail"
          expanded={standardExpanded}
          align={standardExpanded ? 'top' : align}
          header={
            <>
              {menuButton(standardExpanded, () => (width >= 840 ? setExpanded((e) => !e) : setModal(true)))}
              {compose(standardExpanded)}
            </>
          }
        >
          {destinations(standardExpanded)}
        </NavigationRail>
        <NavigationRail aria-label="Mail, all folders" modal contained open={modal} onClose={() => setModal(false)} header={<>{menuButton(true, () => setModal(false))}{compose(true)}</>}>
          {destinations(true)}
        </NavigationRail>
        <div className="ex-window-pane">
          <TopAppBar
            variant="small"
            title={active}
            leading={compact ? menuButton(false, () => setModal(true)) : undefined}
            trailing={<IconButton icon={<Icon name="search" />} aria-label="Search mail" />}
          />
          <div className="ex-window-scroll">
            <Messages active={active} />
          </div>
          {compact && (
            <NavigationBar aria-label="Mail">
              {items.map(([icon, label, badge]) => (
                <NavigationBarItem key={label} icon={<Icon name={icon} />} label={label} badge={badge} active={active === label} onClick={() => pick(label)} />
              ))}
            </NavigationBar>
          )}
        </div>
      </div>
    </Frame>
  );
}

function ReaderWindow() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('Inbox');
  return (
    <Frame title="Hidden until the menu button opens it" edge>
      <div className="ex-window">
        <NavigationRail aria-label="Mail" className="ex-window-rail" expanded={open} hideWhenCollapsed header={menuButton(true, () => setOpen(false))}>
          {items.map(([icon, label, badge]) => (
            <NavigationRailItem key={label} icon={<Icon name={icon} />} label={label} badge={badge} active={active === label} onClick={() => setActive(label)} />
          ))}
        </NavigationRail>
        <div className="ex-window-pane">
          <TopAppBar
            variant="small"
            title="Flat viewing on Saturday"
            subtitle="Mira Chen, 08:14"
            leading={open ? undefined : menuButton(false, () => setOpen(true))}
            trailing={
              <>
                <IconButton icon={<Icon name="archive" />} aria-label="Archive" />
                <IconButton icon={<Icon name="more_vert" />} aria-label="More" />
              </>
            }
          />
          <div className="ex-window-scroll rail-letter">
            <p>Hi! The agent can show us round at 11. It is the top floor, so lots of light, and the balcony faces the park.</p>
            <p>The kitchen was redone last year and the second bedroom would make a good study. Rent includes heating, and the landlord is happy with a twelve-month lease to start.</p>
            <p>Shall we meet at the café on the corner at 10:30 and walk over together? I will bring the list of questions we made.</p>
            <p>Mira</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

function RailPhone() {
  const [active, setActive] = useState('Inbox');
  const [modal, setModal] = useState(false);
  const pick = (label: string) => {
    setActive(label);
    setModal(false);
  };
  return (
    <figure className="phone">
      <figcaption className="stage-label">A navigation bar, and the modal rail from the menu button</figcaption>
      <div className="phone-screen rail-phone">
        <PhoneStatus />
        <TopAppBar variant="small" title={active} leading={menuButton(false, () => setModal(true))} trailing={<IconButton icon={<Icon name="search" />} aria-label="Search mail" />} />
        <div className="phone-scroll">
          <Messages active={active} />
        </div>
        <NavigationBar aria-label="Mail">
          {items.map(([icon, label, badge]) => (
            <NavigationBarItem key={label} icon={<Icon name={icon} />} label={label} badge={badge} active={active === label} onClick={() => pick(label)} />
          ))}
        </NavigationBar>
        <NavigationRail aria-label="Mail, all folders" modal contained open={modal} onClose={() => setModal(false)} header={menuButton(true, () => setModal(false))}>
          {items.map(([icon, label, badge]) => (
            <NavigationRailItem key={label} icon={<Icon name={icon} />} label={label} badge={badge} active={active === label} onClick={() => pick(label)} />
          ))}
          <NavigationRailSection label="Labels">
            {labels.map((l) => (
              <NavigationRailItem key={l} icon={<Icon name="label" />} label={l} active={active === l} onClick={() => pick(l)} />
            ))}
          </NavigationRailSection>
        </NavigationRail>
      </div>
    </figure>
  );
}

export function NavigationRailDemo() {
  return (
    <>
      <p className="lead">
        Collapsed or expanded; the expanded rail replaces the navigation drawer and can show secondary destinations, and its modal form overlays the page. The menu button switches between them, and a FAB sits at the top, growing into an extended FAB when expanded. This site's own navigation is one.
      </p>
      <h2>On wider windows</h2>
      <p>The rail sits on the leading edge of the window, outside the panes, with three to seven destinations.</p>
      <h3>Expanding in place</h3>
      <p>
        On wide windows the menu button expands the rail where it stands: the content narrows to make room, the FAB extends and secondary destinations appear. Press it
        again to collapse the rail. Switch the preview to tablet and the same button opens a modal rail instead; switch to phone and a{' '}
        <a href={href('navigation-bar')}>navigation bar</a> takes over.
      </p>
      <MailWindow title="Expands and collapses in place" startExpanded />
      <h3>Modal at medium widths</h3>
      <p>
        At medium widths there is room for a collapsed rail but not for an expanded one beside the content, so the menu button opens the expanded rail as a modal over a
        scrim. Esc, the scrim or a choice closes it. On tablets, centring the destinations brings them within reach of a thumb.
      </p>
      <MailWindow title="Collapsed rail, items centred" startWidth="tablet" align="center" />
      <h3>Hidden for immersive views</h3>
      <p>For reading or editing, the rail can stay hidden until the menu button brings it back; the content takes the room.</p>
      <ReaderWindow />
      <RailWithBrand />
      <h2>On a phone</h2>
      <p>Compact windows always use a navigation bar, never a standard rail. The modal rail can still open from a menu button to reach everything else.</p>
      <div className="phone-grid">
        <RailPhone />
      </div>
    </>
  );
}
