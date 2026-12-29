import { BannerTones, ValueFirstStats } from './Options';
import { useRef, useState, type ReactNode } from 'react';
import { Button } from '../../lib/components/button/Button';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Icon } from '../../lib/components/icon/Icon';
import { TopAppBar } from '../../lib/components/app-bar/TopAppBar';
import { Chip, ChipSet } from '../../lib/components/chip/Chip';
import { List, ListItem } from '../../lib/components/list/List';
import { TextField } from '../../lib/components/text-field/TextField';
import { Card } from '../../lib/components/card/Card';
import { ShapeBadge } from '../../lib/components/shape-badge/ShapeBadge';
import { DataTable, type Column } from '../../lib/components/data-table/DataTable';
import { ThemeProvider, useTheme } from '../../lib/theme/ThemeProvider';
import { EmptyState } from '../../lib/components/empty-state/EmptyState';
import { Stat, StatGroup } from '../../lib/components/stat/Stat';
import { Banner } from '../../lib/components/banner/Banner';
import { DropZone } from '../../lib/components/drop-zone/DropZone';
import { ColourPicker } from '../../lib/components/colour-picker/ColourPicker';
import { Chat, ChatMessage, ChatSuggestions, ChatTyping } from '../../lib/components/chat/Chat';
import { MiddleTruncate } from '../../lib/components/middle-truncate/MiddleTruncate';
import { Switch } from '../../lib/components/switch/Switch';
import { DotGrid } from '../../lib/components/dot-grid/DotGrid';
import { PhoneStatus } from './PhoneStatus';
import { href } from '../router';
import './beyond.css';

function Phone({ label, children }: { label: string; children: ReactNode }) {
  return (
    <figure className="phone">
      <figcaption className="stage-label">{label}</figcaption>
      <div className="phone-screen">
        <PhoneStatus />
        {children}
      </div>
    </figure>
  );
}

function Window({ label, title, leading, trailing, children, className }: { label: string; title: ReactNode; leading?: ReactNode; trailing?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <figure className="by-figure">
      <figcaption className="stage-label">{label}</figcaption>
      <div className={`w2-window by-window ${className ?? ''}`}>
        <div className="by-window-bar">
          {leading}
          <span className="by-window-title">{title}</span>
          {trailing}
        </div>
        {children}
      </div>
    </figure>
  );
}

export function EmptyStateDemo() {
  const [filter, setFilter] = useState('Vegetarian');
  return (
    <>
      <p className="lead">
        Says why a space is empty and offers the one thing that fills it. The full form opens a screen or a pane; the inline form is a single quiet row inside a card
        or list, where a big badge would shout.
      </p>
      <h2>Full, on a first run and on no results</h2>
      <div className="w2-phones">
        <Phone label="First run: nothing made yet">
          <div className="phone-scroll by-fill">
            <TopAppBar title="Notes" trailing={<IconButton icon={<Icon name="search" />} aria-label="Search notes" />} />
            <EmptyState
              className="by-grow"
              icon="note_stack"
              shape="clover4Leaf"
              title="No notes yet"
              line="Notes you write, or clip from the web, land here and sync to your other devices."
              action={<Button icon={<Icon name="add" />}>New note</Button>}
            />
          </div>
        </Phone>
        <Phone label="A search with no results">
          <div className="phone-scroll by-fill">
            <TopAppBar title="Recipes" leading={<IconButton icon={<Icon name="arrow_back" />} aria-label="Back" />} subtitle="“saffron buns”" />
            <div className="by-pad">
              <ChipSet label="Diet">
                {['Vegetarian', 'Vegan', 'Any'].map((f) => (
                  <Chip key={f} variant="filter" selected={filter === f} onClick={() => setFilter(f)}>
                    {f}
                  </Chip>
                ))}
              </ChipSet>
            </div>
            {filter === 'Any' ? (
              <List aria-label="Results">
                <ListItem headline="Saffron buns" supporting="Lussekatter, 24 buns, 2 hours" leading={<ShapeBadge shape="sunny" icon="bakery_dining" size={40} />} />
                <ListItem headline="Saffron and cardamom buns" supporting="12 buns, 3 hours" leading={<ShapeBadge shape="flower" icon="bakery_dining" size={40} />} />
              </List>
            ) : (
              <EmptyState
                className="by-grow"
                icon="search_off"
                shape="cookie9Sided"
                title={`No ${filter.toLowerCase()} results`}
                line="Saffron buns are made with egg and butter. Search every recipe instead?"
                action={
                  <Button variant="tonal" onClick={() => setFilter('Any')}>
                    Search all recipes
                  </Button>
                }
              />
            )}
          </div>
        </Phone>
      </div>
      <h2>Inline, inside a card</h2>
      <Window label="A task's detail pane" title="Replace the shop's awning" trailing={<IconButton icon={<Icon name="close" />} aria-label="Close" />}>
        <div className="by-sections">
          <section className="by-section">
            <h3 className="by-section-title">Attachments</h3>
            <EmptyState inline icon="attach_file" title="No attachments" line="Quotes and photos for this task go here." action={<Button variant="text">Add</Button>} />
          </section>
          <section className="by-section">
            <h3 className="by-section-title">Subtasks</h3>
            <List aria-label="Subtasks">
              <ListItem headline="Measure the frame" supporting="Done on Monday" leading={<Icon name="check_circle" />} />
              <ListItem headline="Get three quotes" supporting="Two in so far" leading={<Icon name="radio_button_unchecked" />} />
            </List>
          </section>
          <section className="by-section">
            <h3 className="by-section-title">Comments</h3>
            <EmptyState inline icon="chat_bubble" title="No comments yet" action={<Button variant="text">Comment</Button>} />
          </section>
        </div>
      </Window>
    </>
  );
}

export function StatsDemo() {
  return (
    <>
      <p className="lead">
        A label, a figure and an optional line under it, in a list screen readers announce as terms and values. Three looks, each for a place figures really sit.
      </p>
      <Window label="A shop's dashboard" title="Hearth & Loaf" trailing={<IconButton icon={<Icon name="calendar_month" />} aria-label="Change period" />}>
        <div className="by-dash">
          <h2 className="by-h">Hero: the one number the screen is about</h2>
          <div className="by-hero">
            <StatGroup look="hero" label="This month">
              <Stat label="Sales this month" value="£18,240" />
              <Stat label="Orders" value="412" sub="+12% on November" tone="positive" />
              <Stat label="Average basket" value="£44.27" sub="£1.10 less" tone="negative" />
            </StatGroup>
          </div>
          <h2 className="by-h">Tiles: a row of measures to scan</h2>
          <StatGroup look="tiles" label="Traffic">
            <Stat icon="group" label="Visitors" value="9,812" sub="+4% on November" tone="positive" />
            <Stat icon="shopping_cart_checkout" label="Conversion" value="4.2%" sub="−0.3 points" tone="negative" />
            <Stat icon="assignment_return" label="Returns" value="9" sub="2.2% of orders" />
            <Stat icon="person_add" label="New customers" value="138" sub="since 1 December" />
          </StatGroup>
          <h2 className="by-h">Inline: facts inside a card</h2>
          <Card variant="outlined" className="by-order">
            <div className="by-order-head">
              <ShapeBadge shape="pill" icon="countertops" size={40} />
              <span className="by-order-name">
                Walnut cutting board
                <span className="by-muted">Order A-1046 · Mia D.</span>
              </span>
              <Button variant="tonal" size="s">Refund</Button>
            </div>
            <StatGroup look="inline" label="Order A-1046">
              <Stat label="Placed" value="8 Dec" />
              <Stat label="Items" value="1" />
              <Stat label="Total" value="£89.00" />
              <Stat label="Paid by" value="Card" />
            </StatGroup>
          </Card>
        </div>
      </Window>
      <ValueFirstStats />
    </>
  );
}

export function BannerDemo() {
  const [offline, setOffline] = useState(true);
  return (
    <>
      <p className="lead">
        A tinted strip inside a form, card or section: an icon, a bold line, a sentence and at most one action. Tones come from container roles: neutral for context,
        info on the secondary container, warning for what needs care, and error for what failed. Use a snackbar for passing news instead; a banner stays until its cause goes.
      </p>
      <Window label="Billing settings" title="Billing" leading={<IconButton icon={<Icon name="arrow_back" />} aria-label="Back" />}>
        <div className="by-form">
          <Banner tone="error" icon="credit_card_off" title="Your card expires this month" action={<Button>Update card</Button>}>
            Update it before 31 December so the plan keeps renewing.
          </Banner>
          <div className="by-form-row">
            <TextField label="Billing email" defaultValue="accounts@hearth.shop" />
            <TextField label="VAT number" defaultValue="GB 123 4567 89" />
          </div>
          <Banner tone="info" icon="receipt_long" title="Invoices now come as PDF" action={<Button>See one</Button>}>
            They go to the billing email on the first of each month.
          </Banner>
          {offline && (
            <Banner tone="neutral" icon="cloud_off" title="You're offline" action={<Button onClick={() => setOffline(false)}>Retry</Button>}>
              Changes save on this device and sync when you reconnect.
            </Banner>
          )}
        </div>
      </Window>
      <h2>Narrow: the action drops under the text</h2>
      <p>A container query, not the window width, decides, so a banner in a narrow column wraps on a wide screen too.</p>
      <div className="w2-phones">
        <Phone label="Error, in a phone's settings">
          <div className="phone-scroll">
            <TopAppBar title="Billing" leading={<IconButton icon={<Icon name="arrow_back" />} aria-label="Back" />} />
            <div className="by-form">
              <Banner tone="error" icon="credit_card_off" title="Your card expires this month" action={<Button>Update card</Button>}>
                Update it before 31 December so the plan keeps renewing.
              </Banner>
              <Banner tone="info" icon="receipt_long" title="Invoices now come as PDF">
                They go to the billing email on the first of each month.
              </Banner>
            </div>
          </div>
        </Phone>
      </div>
      <BannerTones />
    </>
  );
}

interface Imported {
  name: string;
  rows: number;
}

export function DropZoneDemo() {
  const [busy, setBusy] = useState(false);
  const [files, setFiles] = useState<Imported[]>([{ name: 'statement-current-account-2026-11.csv', rows: 214 }]);
  const timer = useRef(0);
  const take = (list: File[]) => {
    setBusy(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setBusy(false);
      setFiles((f) => [...list.map((x) => ({ name: x.name, rows: 40 + (x.size % 300) })), ...f]);
    }, 1600);
  };
  return (
    <>
      <p className="lead">
        A dashed area that takes a dropped file, or opens the chooser: it is a real file input, so Tab reaches it and Enter or Space opens it. Dragging a file over
        it is a state change, so the border firms up and the corners tighten on a spring. While a file is read, a loading indicator takes the icon's place.
      </p>
      <Window label="Importing bank statements" title="Import transactions">
        <div className="by-form">
          <DropZone
            title="Drop a statement here, or choose one"
            hint="CSV or OFX from your bank, up to 10 MB"
            accept=".csv,.ofx"
            multiple
            busy={busy}
            busyLabel="Reading the statement"
            onFiles={take}
          />
          <Button variant="outlined" icon={<Icon name="science" />} disabled={busy} onClick={() => take([new File(['x'.repeat(180)], 'sample-joint-account-export-december-2026.csv')])}>
            Try with a sample file
          </Button>
          <List aria-label="Imported">
            {files.map((f, i) => (
              <ListItem key={i} headline={<MiddleTruncate text={f.name} tail={10} />} supporting={`${f.rows} transactions`} leading={<Icon name="description" />} />
            ))}
          </List>
        </div>
      </Window>
    </>
  );
}

const labelColours = [
  { value: '#b3261e', name: 'Tomato' },
  { value: '#8b5000', name: 'Amber' },
  { value: '#386a20', name: 'Basil' },
  { value: '#006a6a', name: 'Teal' },
  { value: '#0061a4', name: 'Blueberry' },
  { value: '#6750a4', name: 'Grape' },
  { value: '#7d5260', name: 'Mauve' },
  { value: '#5b5f71', name: 'Graphite' },
];

const calendarColours = labelColours.slice(1, 7);

const cardFaces = [
  { value: 'metal', swatch: 'linear-gradient(135deg, #d7dade, #8d939b)', name: 'Metal' },
  { value: 'rose', swatch: 'linear-gradient(135deg, #f2cfc2, #b9806c)', name: 'Rose gold' },
  { value: '#1b1b1f', name: 'Black' },
];

function LabelPreview({ seed, name }: { seed: string; name: string }) {
  const site = useTheme();
  return (
    <ThemeProvider {...site} seed={seed} className="by-label-preview">
      <span className="by-label-chip">
        <Icon name="label" size={18} />
        {name || 'Untitled'}
      </span>
      <span className="by-muted">How it shows on a message</span>
    </ThemeProvider>
  );
}

export function ColourPickerDemo() {
  const [colour, setColour] = useState('#006a6a');
  const [name, setName] = useState('Suppliers');
  const [face, setFace] = useState('metal');
  const [calendar, setCalendar] = useState('#0061a4');
  return (
    <>
      <p className="lead">
        Swatches as one radio group: Tab reaches the chosen swatch, arrow keys move the choice, and the custom swatch opens the system colour chooser. The chosen
        swatch squares its corners on a spring. The site's theme sheet uses this same picker for its seed colours.
      </p>
      <div className="by-split">
        <Window label="Labels in a mail app, with a custom colour" title="New label" trailing={<Button variant="text">Save</Button>}>
          <div className="by-form">
            <TextField label="Name" value={name} onChange={(e) => setName(e.target.value)} />
            <div>
              <span className="by-field-label">Colour</span>
              <ColourPicker label="Label colour" colours={labelColours} custom value={colour} onChange={setColour} />
            </div>
            <LabelPreview seed={colour} name={name} />
          </div>
        </Window>
        <Phone label="A fixed set, for a calendar">
          <div className="phone-scroll">
            <TopAppBar title="Work calendar" leading={<IconButton icon={<Icon name="close" />} aria-label="Close" />} />
            <div className="by-form">
              <span className="by-field-label">Colour</span>
              <ColourPicker label="Calendar colour" colours={calendarColours} value={calendar} onChange={setCalendar} />
              <ThemeProvider {...useTheme()} seed={calendar} className="by-event">
                <span className="by-event-time">09:30</span>
                <span>Stand-up with the bakery team</span>
              </ThemeProvider>
            </div>
          </div>
        </Phone>
      </div>
      <h2>Swatches that are not a plain colour</h2>
      <p>Give a colour a <code>swatch</code> to draw any CSS background in place of its value, such as a metal finish.</p>
      <div className="stage">
        <ColourPicker label="Card face" colours={cardFaces} value={face} onChange={setFace} />
      </div>
      <p>The site's theme sheet, behind the paint icon in the top bar, uses the same picker for seed colours, with the custom swatch.</p>
    </>
  );
}

interface Line {
  from: 'mine' | 'theirs';
  text: string;
  meta?: string;
}

const answers: Record<string, string[]> = {
  'Which ones are vegan?': ['The rye and the seeded spelt are both vegan.', 'The brioche has butter and egg, so not that one.'],
  'Can I collect on Saturday?': ['Yes, Saturday collection runs 8 till 1.', 'Order by 6pm Friday and it’s ready when we open.'],
  'Do you deliver?': ['Within three miles, on Tuesdays and Fridays, for £3.'],
};

function Assistant() {
  const [lines, setLines] = useState<Line[]>([
    { from: 'theirs', text: 'Morning! This week’s loaves are rye, seeded spelt and a brioche.' },
    { from: 'theirs', text: 'Anything I can help with?' },
  ]);
  const [typing, setTyping] = useState(false);
  const [asked, setAsked] = useState<string[]>([]);
  const ask = (q: string) => {
    setAsked((a) => [...a, q]);
    setLines((l) => [...l, { from: 'mine', text: q }]);
    setTyping(true);
    window.setTimeout(() => {
      setTyping(false);
      setLines((l) => [...l, ...answers[q].map((text) => ({ from: 'theirs' as const, text }))]);
    }, 1400);
  };
  const avatar = <ShapeBadge shape="cookie6Sided" icon="bakery_dining" size={32} tone="strong" />;
  return (
    <div className="by-chat-screen">
      <TopAppBar title="Hearth & Loaf" subtitle="Usually replies at once" leading={<IconButton icon={<Icon name="arrow_back" />} aria-label="Back" />} />
      <Chat label="Messages with Hearth & Loaf" className="by-chat">
        {lines.map((l, i) => (
          <ChatMessage key={i} from={l.from} avatar={l.from === 'theirs' ? avatar : undefined}>
            {l.text}
          </ChatMessage>
        ))}
        {typing && <ChatTyping label="Hearth & Loaf is typing" avatar={avatar} />}
        {!typing && <ChatSuggestions suggestions={Object.keys(answers).filter((q) => !asked.includes(q))} onPick={ask} />}
      </Chat>
      <div className="by-compose">
        <span className="by-compose-field">Message</span>
        <IconButton variant="filled" icon={<Icon name="send" />} aria-label="Send" disabled />
      </div>
    </div>
  );
}

function Thread() {
  return (
    <div className="by-chat-screen">
      <TopAppBar title="Ada Reyes" leading={<IconButton icon={<Icon name="arrow_back" />} aria-label="Back" />} />
      <Chat label="Messages with Ada Reyes" className="by-chat">
        <ChatMessage from="theirs" avatar={<span className="ydw-list-avatar">A</span>}>Sketches for the cover are in</ChatMessage>
        <ChatMessage from="theirs" avatar={<span className="ydw-list-avatar">A</span>}>Three directions, the second is my favourite</ChatMessage>
        <ChatMessage from="theirs" avatar={<span className="ydw-list-avatar">A</span>} meta="10:02">
          Can you look before Friday?
        </ChatMessage>
        <ChatMessage from="mine">Oh, the second one is lovely</ChatMessage>
        <ChatMessage from="mine">Could the title sit a little lower?</ChatMessage>
        <ChatMessage from="mine" meta="Read 10:14">
          I'll send notes tonight
        </ChatMessage>
        <ChatMessage from="theirs" avatar={<span className="ydw-list-avatar">A</span>}>Perfect, thank you!</ChatMessage>
      </Chat>
    </div>
  );
}

export function ChatDemo() {
  return (
    <>
      <p className="lead">
        Bubbles on each side of a thread. A run of messages from one side joins up, with tight corners where they meet and the last one pointing at its sender. The
        thread is a live log that keeps to its newest message. Their side typing shows a loading indicator; suggested replies sit on your side as suggestion chips.
      </p>
      <div className="w2-phones">
        <Phone label="An assistant, with suggested replies">
          <Assistant />
        </Phone>
        <Phone label="A conversation, grouped into runs">
          <Thread />
        </Phone>
      </div>
      <p>
        The <a href={href('snackbar')}>snackbar demo</a>'s chat phone uses it too.
      </p>
    </>
  );
}

interface Doc {
  name: string;
  owner: string;
  size: string;
}

const docs: Doc[] = [
  { name: 'Quarterly letter, final draft with Mia’s edits (v7).docx', owner: 'Mia Chen', size: '84 KB' },
  { name: 'IMG_20261203_091544_harbour_wide_panorama.jpg', owner: 'Ada Reyes', size: '6.1 MB' },
  { name: 'invoice-2026-12-hearth-and-loaf-0042.pdf', owner: 'You', size: '212 KB' },
  { name: 'Notes.txt', owner: 'Tom Okafor', size: '3 KB' },
  { name: 'press-schedule-january-through-march-2027-revised.xlsx', owner: 'You', size: '41 KB' },
];

const docColumns: Column<Doc>[] = [
  { key: 'name', header: 'Name', width: '45%', sortBy: (d) => d.name, cell: (d) => <MiddleTruncate text={d.name} tail={12} className="by-doc-name" /> },
  { key: 'owner', header: 'Owner', sortBy: (d) => d.owner },
  { key: 'size', header: 'Size', numeric: true },
];

export function MiddleTruncateDemo() {
  return (
    <>
      <p className="lead">
        Long names cut in the middle, the way file managers do, so both the start and the end stay readable: two files that differ only in their date or extension
        still look different. Screen readers get the full text, and hovering a cut name shows it whole.
      </p>
      <h2>In a table column</h2>
      <div className="stage stage-plain">
        <DataTable label="Shared files" title="Shared with you" rows={docs} columns={docColumns} rowKey={(d) => d.name} />
      </div>
      <h2>In a list on a phone</h2>
      <div className="w2-phones">
        <Phone label="Downloads">
          <div className="phone-scroll">
            <TopAppBar title="Downloads" />
            <List aria-label="Downloads">
              {docs.map((d) => (
                <ListItem key={d.name} headline={<MiddleTruncate text={d.name} tail={10} />} supporting={`${d.size} · from ${d.owner}`} leading={<Icon name="draft" />} />
              ))}
            </List>
          </div>
        </Phone>
      </div>
    </>
  );
}

const notes = [
  { title: 'Open late on Fridays', line: 'Till 9 from January', icon: 'schedule', x: 8, y: 12 },
  { title: 'New rye starter', line: 'Feed it twice a day', icon: 'bakery_dining', x: 52, y: 8 },
  { title: 'Fix the awning', line: 'Three quotes by the 20th', icon: 'construction', x: 30, y: 52 },
];

export function DotGridDemo() {
  const [spotlight, setSpotlight] = useState(false);
  return (
    <>
      <p className="lead">
        A dot grid, like squared paper, for canvases and boards. The dots come from the outline variant role, so they follow the theme and dark mode. It is still by
        default and scrolls with the content.
      </p>
      <Window label="A planning board" title="Shop plans" trailing={<IconButton icon={<Icon name="add" />} variant="tonal" aria-label="Add a note" />}>
        <DotGrid className="by-board" spotlight={spotlight}>
          {notes.map((n) => (
            <Card key={n.title} variant="outlined" offset onClick={() => undefined} className="by-note" style={{ insetInlineStart: `${n.x}%`, top: `${n.y * 4}px` }}>
              <Icon name={n.icon} />
              <span className="by-note-title">{n.title}</span>
              <span className="by-muted">{n.line}</span>
            </Card>
          ))}
        </DotGrid>
      </Window>
      <div className="stage stage-row">
        <Switch label="Spotlight" checked={spotlight} onChange={(e) => setSpotlight(e.target.checked)} />
      </div>
      <p>
        <code>spotlight</code> shows stronger dots in a circle round a mouse pointer. It is off unless you ask for it, the one pointer-following
        effect in the library, and it stays off on touch screens and when reduced motion is set.
      </p>
      <h2>Tones</h2>
      <p>Faint behind text, default for a canvas, strong where the grid is something to line things up against.</p>
      <div className="by-tones">
        {(['faint', 'default', 'strong'] as const).map((t) => (
          <figure key={t} className="by-figure">
            <figcaption className="stage-label">{t}</figcaption>
            <DotGrid tone={t} className="by-tone" />
          </figure>
        ))}
      </div>
      <p>
        The <a href={href('toolbars')}>toolbars demo</a> draws its canvases on it.
      </p>
    </>
  );
}
