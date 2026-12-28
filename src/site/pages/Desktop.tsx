import { useEffect, useRef, useState } from 'react';
import { ListDetail, SupportingPane } from '../../lib/components/panes/Panes';
import { List, ListItem } from '../../lib/components/list/List';
import { TopAppBar } from '../../lib/components/app-bar/TopAppBar';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { DataTable, type Column } from '../../lib/components/data-table/DataTable';
import { Button } from '../../lib/components/button/Button';
import { Chip } from '../../lib/components/chip/Chip';
import { Icon } from '../../lib/components/icon/Icon';
import { Card } from '../../lib/components/card/Card';
import { ThemeProvider, useTheme, type Density } from '../../lib/theme/ThemeProvider';
import { Frame } from '../examples/Frame';
import { href } from '../router';
import './desktop.css';

const mail: { from: string; subject: string; when: string; body: string[]; file: [string, string] }[] = [
  {
    from: 'Ana Silva', subject: 'Dinner on Friday?', when: '09:12',
    body: ['I booked the place by the harbour for eight. Bring the others if they are free.', 'They only hold tables for fifteen minutes, so tell me if you are running late and I will order for you.'], file: ['map', 'Harbour table map'],
  },
  {
    from: 'Mira Chen', subject: 'Flat viewing on Saturday', when: '08:14',
    body: ['The agent can show us round at 11. It is the top floor, so lots of light, and the balcony faces the park.', 'Shall we meet at the café on the corner at 10:30 and walk over together?'], file: ['image', 'Balcony.jpg'],
  },
  {
    from: 'Jonas Berg', subject: 'Train times for the 14th', when: 'Tue',
    body: ['The 07:42 gets in before nine. The next one is too late for the meeting, so I have booked us both on the early one.', 'Seats are in coach four. I will send the tickets tonight.'], file: ['confirmation_number', 'Tickets.pdf'],
  },
  {
    from: 'Library', subject: 'Your hold is ready', when: 'Mon',
    body: ['The book you asked for is at the front desk and will be kept until the end of next week.', 'Bring your card, or the number on the back of it.'], file: ['event', 'Pick-up reminder'],
  },
];

function MailPanes() {
  const [selected, setSelected] = useState(0);
  const [detailOpen, setDetailOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const message = mail[selected];
  // A narrow window hides the pane that had focus, so send focus to where the reader went.
  const swapped = useRef(false);
  useEffect(() => {
    if (!swapped.current) return;
    root.current?.querySelector<HTMLElement>(detailOpen ? '.desk-back' : '[aria-pressed="true"]')?.focus();
  }, [detailOpen]);
  const show = (open: boolean) => {
    swapped.current = true;
    setDetailOpen(open);
  };
  return (
    <div ref={root} className="desk-root">
      <ListDetail
        className="desk-window"
        detailOpen={detailOpen}
        list={
          <div className="desk-pane">
            <TopAppBar title="Inbox" trailing={<IconButton icon={<Icon name="search" />} aria-label="Search mail" />} />
            <List aria-label="Inbox">
              {mail.map((m, i) => (
                <ListItem
                  key={m.from}
                  headline={m.from}
                  supporting={m.subject}
                  trailingText={m.when}
                  leading={
                    <span className="ydw-list-avatar" aria-hidden="true">
                      {m.from[0]}
                    </span>
                  }
                  selected={selected === i}
                  onClick={() => {
                    setSelected(i);
                    show(true);
                  }}
                />
              ))}
            </List>
          </div>
        }
        detail={
          <div className="desk-pane">
            <TopAppBar
              title={message.subject}
              leading={<IconButton className="desk-back" icon={<Icon name="arrow_back" />} aria-label="Back to inbox" onClick={() => show(false)} />}
              trailing={
                <>
                  <IconButton icon={<Icon name="archive" />} aria-label="Archive" />
                  <IconButton icon={<Icon name="more_vert" />} aria-label="More" />
                </>
              }
            />
            <List aria-label="Sender">
              <ListItem
                headline={message.from}
                supporting="to me"
                trailingText={message.when}
                leading={
                  <span className="ydw-list-avatar" aria-hidden="true">
                    {message.from[0]}
                  </span>
                }
              />
            </List>
            <div className="desk-body">
              {message.body.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <div className="desk-row">
                <Chip icon={<Icon name={message.file[0]} />}>{message.file[1]}</Chip>
              </div>
              <div className="desk-row">
                <Button variant="tonal" icon={<Icon name="reply" />}>Reply</Button>
                <Button variant="outlined" icon={<Icon name="forward" />}>Forward</Button>
              </div>
            </div>
          </div>
        }
      />
    </div>
  );
}

const days: [string, [string, string, string, string][]][] = [
  ['Fri 14', [['flight_land', 'Land in Lisbon', 'Terminal 1', '09:20'], ['directions_walk', 'Walk up through Alfama', 'Before it gets hot', '11:00'], ['restaurant', 'Dinner by the harbour', 'Table for four', '20:00']]],
  ['Sat 15', [['tram', 'Tram to Belém', 'Line 15 from the square', '08:30'], ['bakery_dining', 'Pastries by the river', 'Expect a queue', '10:00'], ['museum', 'Tile museum', 'If there is time', '15:00']]],
  ['Sun 16', [['beach_access', 'Beach at Cascais', 'Train from Cais do Sodré', '10:00'], ['local_bar', 'Rooftop at sunset', 'Nothing booked', '19:00'], ['luggage', 'Pack', 'Flight home on Monday', '22:00']]],
];

function TripPanes() {
  const [day, setDay] = useState(0);
  return (
    <SupportingPane
      className="desk-window"
      supporting={
        <div className="desk-pane">
          <TopAppBar title="Bookings" />
          <List aria-label="Bookings">
            <ListItem leading={<Icon name="flight" />} headline="Flight" supporting="Lisbon, 14 June, 09:20" trailing={<Icon name="check_circle" />} />
            <ListItem leading={<Icon name="hotel" />} headline="Hotel" supporting="Three nights by the river" trailing={<Icon name="check_circle" />} />
            <ListItem leading={<Icon name="restaurant" />} headline="Dinner" supporting="Friday at eight" trailing={<Icon name="check_circle" />} />
          </List>
        </div>
      }
    >
      <div className="desk-pane">
        <TopAppBar title="Lisbon in June" trailing={<IconButton icon={<Icon name="edit" />} aria-label="Edit plan" />} />
        <div className="desk-body">
          <div className="desk-row">
            {days.map(([label], i) => (
              <Chip key={label} variant="filter" selected={day === i} onClick={() => setDay(i)}>
                {label}
              </Chip>
            ))}
          </div>
        </div>
        <List aria-label={`Plan for ${days[day][0]}`}>
          {days[day][1].map(([icon, what, note, when]) => (
            <ListItem key={what} leading={<Icon name={icon} />} headline={what} supporting={note} trailingText={when} />
          ))}
        </List>
      </div>
    </SupportingPane>
  );
}

const swaps: [string, string, string, string][] = [
  ['Navigation bar', 'Navigation rail, expanded on the widest windows', 'navigation-rail', 'Navigation rail'],
  ['Modal bottom sheet', 'Side sheet or dialog', 'bottom-sheets', 'Bottom sheet, adaptive'],
  ['Press-and-hold menu', 'Right-click context menu', 'menus', 'Context menu'],
  ['Tools in a full-screen page', 'Side sheet with no scrim', 'side-sheets', 'Side sheet, modal auto'],
  ['Swipe-only carousel', 'Previous and next buttons', 'carousel', 'Carousel'],
];

const swapColumns: Column<(typeof swaps)[number]>[] = [
  { key: 'phone', header: 'On a phone', cell: (r) => r[0], width: '28%' },
  { key: 'desktop', header: 'On desktop', cell: (r) => r[1], width: '36%' },
  { key: 'here', header: 'In this kit', cell: (r) => <a href={href(r[2])}>{r[3]}</a> },
];

const densities: Density[] = [0, -1, -2, -3];

function DensityDemo() {
  const theme = useTheme();
  const [density, setDensity] = useState<Density>(-2);
  return (
    <Card variant="outlined" className="desk-density">
      <div className="desk-row" role="group" aria-label="Density">
        {densities.map((d) => (
          <Chip key={d} variant="filter" selected={d === density} onClick={() => setDensity(d)}>
            {d === 0 ? 'Default' : String(d)}
          </Chip>
        ))}
      </div>
      <ThemeProvider {...theme} density={density}>
        <div className="desk-row">
          <Button>Save</Button>
          <Button variant="tonal">Share</Button>
          <IconButton icon={<Icon name="more_vert" />} aria-label="More" />
          <Chip icon={<Icon name="event" />}>Today</Chip>
        </div>
        <List aria-label="Files">
          <ListItem headline="Budget.xlsx" supporting="Edited yesterday" leading={<Icon name="table" />} />
          <ListItem headline="Itinerary.pdf" supporting="Edited on Monday" leading={<Icon name="description" />} />
          <ListItem headline="Photos" supporting="48 items" leading={<Icon name="folder" />} />
        </List>
      </ThemeProvider>
    </Card>
  );
}

export function DesktopPage() {
  return (
    <>
      <p className="lead">
        A wide window is not a big phone. Show more at once, let people do two things side by side, and treat the mouse and keyboard as well as touch. Narrow the previews to watch each layout fold.
      </p>
      <h2>Panes</h2>
      <p>
        Wider windows add panes; they do not stretch one. <code>ListDetail</code> puts a 360px list beside a detail that takes the rest (412px once the panes are 1200px wide), and below the expanded breakpoint shows whichever one <code>detailOpen</code> names. The panes measure their own width, so the layout also folds inside a narrow region of a wide page.
      </p>
      <pre>
        <code>{`<ListDetail
  detailOpen={detailOpen}
  list={<Inbox onOpen={open} />}
  detail={<Message id={selected} onBack={close} />}
/>`}</code>
      </pre>
      <Frame title="List and detail" edge>
        <MailPanes />
      </Frame>
      <p>
        <code>SupportingPane</code> keeps secondary content beside the main pane and moves it underneath when there is no room. A feed needs no component: a grid with <code>repeat(auto-fill, minmax(280px, 1fr))</code> adds columns as the window grows.
      </p>
      <pre>
        <code>{`<SupportingPane supporting={<Bookings />}>
  <Plan />
</SupportingPane>`}</code>
      </pre>
      <Frame title="Supporting pane" edge>
        <TripPanes />
      </Frame>
      <h2>One pane, kept narrow</h2>
      <p>
        When a page stays as one pane, cap its width and centre it so lines stay readable. Buttons and text fields keep their own width too: a full-width button suits a thumb, not a pointer.
      </p>
      <h2>Phone patterns and their desktop forms</h2>
      <DataTable label="Phone patterns and their desktop forms" rows={swaps} columns={swapColumns} rowKey={(r) => r[0]} />
      <h2>Density</h2>
      <p>
        <code>ThemeProvider</code> takes a <code>density</code> from <code>0</code> to <code>-3</code>, M3's own scale. Each step takes 4px off the height of buttons, chips, text fields, list items, tabs and table rows. Menus, dialogs and snackbars keep their size, as M3 asks: a choice in front of you should stay easy to hit. Set it on the whole app, or nest a provider round the one dense region; a nested provider starts from the defaults, so spread <code>useTheme()</code> into it to carry the rest of the theme through. Buttons, icon buttons and chips keep a 48px touch target whatever their visible size. List items, tabs and table rows do get smaller, so keep the lower densities for screens used with a pointer.
      </p>
      <DensityDemo />
      <h2>Motion</h2>
      <p>
        Pick the spring by how far and how much moves. Small things over short distances take the <code>fast</code> spatial spring; a pane crossing the window takes <code>slow</code>, or simply fades. The six springs are on the <a href={href('motion')}>Motion</a> page.
      </p>
      <h2>Pointer and keyboard</h2>
      <p>
        Every component already has hover, focus and pressed <a href={href('interaction')}>states</a>, a visible focus ring and keyboard handling. Add <a href={href('tooltips')}>tooltips</a> to icon-only actions, since a pointer can hover where a finger cannot.
      </p>
    </>
  );
}
