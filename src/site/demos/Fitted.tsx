import { Fragment, useState, type ComponentType, type ReactNode } from 'react';
import { Avatar } from '../../lib/components/avatar/Avatar';
import { Banner } from '../../lib/components/banner/Banner';
import { Button } from '../../lib/components/button/Button';
import { Card } from '../../lib/components/card/Card';
import { Checkbox } from '../../lib/components/checkbox/Checkbox';
import { Chip } from '../../lib/components/chip/Chip';
import { CopyButton } from '../../lib/components/copy-button/CopyButton';
import { Dialog } from '../../lib/components/dialog/Dialog';
import { DropZone } from '../../lib/components/drop-zone/DropZone';
import { EmptyState } from '../../lib/components/empty-state/EmptyState';
import { FieldGroup } from '../../lib/components/field-group/FieldGroup';
import { FoldCard } from '../../lib/components/fold-card/FoldCard';
import { HeroCard } from '../../lib/components/hero-card/HeroCard';
import { Icon } from '../../lib/components/icon/Icon';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { IconPicker } from '../../lib/components/icon-picker/IconPicker';
import { Link } from '../../lib/components/link/Link';
import { ListItem } from '../../lib/components/list/List';
import { LoadingIndicator } from '../../lib/components/loading-indicator/LoadingIndicator';
import { Menu, MenuItem } from '../../lib/components/menu/Menu';
import { PageHeader } from '../../lib/components/page-header/PageHeader';
import { Radio } from '../../lib/components/radio/Radio';
import { SegmentedButton } from '../../lib/components/segmented-button/SegmentedButton';
import { SettingsLayout } from '../../lib/components/settings-layout/SettingsLayout';
import { SideSheet } from '../../lib/components/side-sheet/SideSheet';
import { Stat, StatGroup } from '../../lib/components/stat/Stat';
import { StatusLine } from '../../lib/components/status-line/StatusLine';
import { Stepper } from '../../lib/components/stepper/Stepper';
import { Switch } from '../../lib/components/switch/Switch';
import { Tabs } from '../../lib/components/tabs/Tabs';
import { Tag } from '../../lib/components/tag/Tag';
import { TextField } from '../../lib/components/text-field/TextField';
import { Tooltip } from '../../lib/components/tooltip/Tooltip';
import { TopNavigation, TopNavigationItem } from '../../lib/components/top-navigation/TopNavigation';
import { WeekdayPicker } from '../../lib/components/weekday-picker/WeekdayPicker';
import './fitted.css';

const Star = () => (
  <svg viewBox="0 0 24 24">
    <path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z" />
  </svg>
);

function LoadingButtons() {
  const [busy, setBusy] = useState(false);
  const save = () => {
    setBusy(true);
    setTimeout(() => setBusy(false), 2500);
  };
  return (
    <div className="stage-row">
      <Button loading={busy} onClick={save}>Save changes</Button>
      <Button variant="tonal" loading icon={<Icon name="sync" />}>Syncing</Button>
      <Button variant="outlined" loading>Judging</Button>
    </div>
  );
}

const grouped = (v: string) => (/^\d+$/.test(v) ? Number(v).toLocaleString('en-IN') : v);
function FieldOptions() {
  const [amount, setAmount] = useState('1250000');
  const [find, setFind] = useState('rent');
  const [note, setNote] = useState('Paid by bank transfer, June');
  return (
    <div className="stage-col">
      <TextField variant="soft" label="Amount" prefix="₹" inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value)} format={grouped} supporting="Digits group themselves once you leave the field" />
      <TextField variant="soft" label="Note" maxLength={32} counter="near-limit" value={note} onChange={(e) => setNote(e.target.value)} />
      <TextField variant="soft" compact hideLabel label="Search entries" placeholder="Search entries" leading={<Icon name="search" />} value={find} onChange={(e) => setFind(e.target.value)} onClear={() => setFind('')} />
    </div>
  );
}

function FieldValidation() {
  return (
    <form
      className="stage-col"
      onSubmit={(e) => {
        e.preventDefault();
        e.currentTarget.reset();
      }}
    >
      <TextField variant="soft" label="Email" type="email" required showValidation />
      <Button type="submit">Send link</Button>
    </form>
  );
}

function ControlNotes() {
  return (
    <div className="stage-col">
      <Checkbox label="Upgrade automatically" supporting="New versions install overnight." defaultChecked />
      <Switch label="Weekly summary" supporting="An email every Monday morning." defaultChecked />
      <Radio name="fitted-plan" label="Monthly" supporting="Stop whenever you like." defaultChecked />
      <Radio name="fitted-plan" label="Yearly" supporting="Two months free." />
    </div>
  );
}

function SortTrack() {
  const [sort, setSort] = useState('value');
  const [up, setUp] = useState(false);
  const [view, setView] = useState('list');
  const arrow = <Icon name={up ? 'arrow_upward' : 'arrow_downward'} />;
  return (
    <div className="stage-col">
      <SegmentedButton
        aria-label="Sort by"
        variant="track"
        thumb="inset"
        size="s"
        value={sort}
        onChange={(v) => (v === sort ? setUp(!up) : setSort(v))}
        segments={[{ value: 'name', label: 'Name' }, { value: 'value', label: 'Value' }, { value: 'date', label: 'Date' }].map((s) => ({ ...s, trailingIcon: s.value === sort ? arrow : undefined }))}
      />
      <SegmentedButton
        aria-label="View"
        variant="track"
        thumb="inset"
        layout="stacked"
        value={view}
        onChange={setView}
        segments={[{ value: 'list', label: 'List', icon: <Icon name="list" /> }, { value: 'board', label: 'Board', icon: <Icon name="view_kanban" /> }, { value: 'map', label: 'Map', icon: <Icon name="map" /> }]}
      />
      <SegmentedButton aria-label="Range" variant="track" thumb="raised" size="xs" value="month" onChange={() => {}} segments={[{ value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }, { value: 'year', label: 'Year' }]} />
      <SegmentedButton aria-label="Locked while saving" variant="track" thumb="inset" size="s" disabled value="own" onChange={() => {}} segments={[{ value: 'own', label: 'Own key' }, { value: 'shared', label: 'Shared' }]} />
    </div>
  );
}

function PlainBanners() {
  return (
    <div className="stage-col">
      <Banner tone="info">Prices are from the close of the last trading day.</Banner>
      <Banner tone="warning" icon="label_off" action={<Button>Fix</Button>}>Two entries have no category.</Banner>
      <Banner tone="warning" icon="label_off" action={<Button variant="filled">Fix</Button>}>The same, with a solid button.</Banner>
      <Banner tone="warning" icon="label_off" action={<Button variant="text">Fix</Button>}>The same, with a text button.</Banner>
    </div>
  );
}

function StatActions() {
  return (
    <StatGroup look="box" columns={2}>
      <Stat label="Saved" value="₹42,000" sub="8% more than May" tone="success" valueTone="tertiary" />
      <Stat label="Spent" value="₹61,300" sub="12% over budget" tone="error" trend="up" action={<IconButton size="xs" icon={<Icon name="edit" />} aria-label="Edit budget" />} />
    </StatGroup>
  );
}

function HeroOptions() {
  return (
    <div className="stage-col">
      <HeroCard
        icon="credit_card"
        title="Card bill"
        meta="Statement of 4 June, 23 entries"
        figure="₹18,240"
        trend="Due 21 June"
        trendIcon="event"
        trendTone="warning"
        stats={[{ label: 'Minimum due', sub: 'by 21 June', value: '₹912' }, { label: 'Late fee', sub: 'after that', value: '₹500', tone: 'error' }]}
        foot="Updated today"
        hideFootWhenNarrow
      />
    </div>
  );
}

function FoldOptions() {
  return (
    <div className="stage-col">
      <FoldCard icon="tune" title="Filters" summary="A longer summary can take a second line when one is not enough to say what is inside this card." summaryLines={2} flush lazy>
        <TextField variant="soft" label="Name contains" style={{ width: '100%' }} />
      </FoldCard>
      <FoldCard icon="history" title="Past reports" summary="Opens its own page" href="#past-reports" />
    </div>
  );
}

function TwoActions() {
  return <EmptyState icon="receipt_long" title="No entries yet" line="Add one by hand, or bring in a statement." action={<><Button>Add entry</Button><Button variant="outlined">Import</Button></>} />;
}

function OneFile() {
  const [name, setName] = useState('');
  return <DropZone title={name || 'Drop your statement'} hint="One CSV file" accept=".csv" onFile={(f) => setName(f.name)} />;
}

function DangerDialog() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="tonal" tone="danger" onClick={() => setOpen(true)}>Delete account</Button>
      {/* Dropped, not closed: the exit still plays and focus still returns. */}
      {open && (
        <Dialog
          open
          tone="danger"
          icon={<Icon name="delete" />}
          headline="Delete this account?"
          onClose={() => setOpen(false)}
          actions={
            <>
              <Button variant="text" autoFocus onClick={() => setOpen(false)}>Keep it</Button>
              <Button tone="danger" onClick={() => setOpen(false)}>Delete</Button>
            </>
          }
        >
          Its entries and files go with it. This cannot be undone.
        </Dialog>
      )}
    </>
  );
}

function TooltipTargets() {
  return (
    <div className="stage-row">
      <Tooltip text="Add an entry first" wrap>
        <Button disabled>Export</Button>
      </Tooltip>
      <Tooltip text="The model replies in a fixed shape" wrap>
        <Tag tone="info">JSON mode</Tag>
      </Tooltip>
      <Tooltip text="12 June 2026, 14:05">2 hours ago</Tooltip>
    </div>
  );
}

const InstantTooltips = () => (
  <div className="stage-row">
    <Tooltip instant text="Archive"><IconButton icon={<Icon name="archive" />} aria-label="Archive" /></Tooltip>
    <Tooltip instant text="Delete"><IconButton icon={<Icon name="delete" />} aria-label="Delete" /></Tooltip>
  </div>
);

function AccountMenu({ size = 40 }: { size?: number }) {
  const [mode, setMode] = useState('light');
  return (
    <Menu
      aria-label="Account"
      width={272}
      trigger={(t) => <Avatar {...t} name="Ada Lovelace" size={size} aria-label="Account" />}
      header={
        <div className="fit-account">
          <strong>Ada Lovelace</strong>
          <span>ada@example.com</span>
        </div>
      }
      footer={<SegmentedButton aria-label="Theme" variant="track" thumb="inset" size="s" value={mode} onChange={setMode} segments={[{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }]} />}
    >
      <MenuItem label="Settings" icon={<Icon name="settings" />} href="#settings" />
      <MenuItem label="Log out" icon={<Icon name="logout" />} tone="danger" />
    </Menu>
  );
}

function NotesSheet() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="tonal" onClick={() => setOpen(true)}>Open notes</Button>
      <SideSheet open={open} onClose={() => setOpen(false)} title="Notes" subtitle="Linear algebra, 4 pages" headerActions={<IconButton icon={<Icon name="download" />} aria-label="Export notes" />}>
        <p>A vector space is closed under addition and scaling.</p>
      </SideSheet>
    </>
  );
}

const sections = [
  { id: 'general', label: 'General', icon: <Icon name="tune" /> },
  { id: 'people', label: 'People', icon: <Icon name="group" /> },
  { id: 'billing', label: 'Billing', icon: <Icon name="credit_card" /> },
];
function QuestionDialog() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="tonal" onClick={() => setOpen(true)}>Leave the page</Button>
      <Dialog
        open={open}
        close="end"
        icon={<Icon name="edit" />}
        headline="Leave without saving?"
        onClose={() => setOpen(false)}
        actions={
          <>
            <Button variant="text" onClick={() => setOpen(false)}>Stay</Button>
            <Button onClick={() => setOpen(false)}>Leave</Button>
          </>
        }
      >
        Your changes to this page are lost.
      </Dialog>
    </>
  );
}

const states = ['Draft', 'In review', 'Published'];

function PressableTag() {
  const [state, setState] = useState(states[0]);
  return (
    <div className="stage-row">
      <Menu aria-label="State" trigger={(p) => <Tag {...p} tone="info">{state}</Tag>}>
        {states.map((s) => <MenuItem key={s} label={s} selected={s === state} onSelect={() => setState(s)} />)}
      </Menu>
      <Tag href="/tag" shape="square">Release notes</Tag>
    </div>
  );
}

function PlainBadges() {
  return (
    <div className="stage-col">
      <EmptyState badge="tile" icon="receipt_long" title="No entries yet" line="A rounded square." />
      <EmptyState badge="none" icon="receipt_long" title="No entries yet" line="Only the icon." />
    </div>
  );
}

const manyTabs = ['Overview', 'Spending', 'Income', 'Savings', 'Budgets', 'Statements', 'Reports', 'Settings'].map((label) => ({ id: label, label }));

function ManualTabs() {
  const [tab, setTab] = useState('Overview');
  return <div className="fit-narrow"><Tabs idBase="fit-manual" aria-label="Money" tabs={manyTabs} value={tab} onChange={setTab} activation="manual" scrollable flush fade /></div>;
}

function EdgeTabs() {
  const [tab, setTab] = useState('Overview');
  return <div className="fit-narrow"><Tabs idBase="fit-edges" aria-label="Money, with buttons" tabs={manyTabs} value={tab} onChange={setTab} scrollable="auto" arrows /></div>;
}

function TabOptions() {
  const [tab, setTab] = useState('general');
  return (
    <div className="stage-col fit-wide">
      <Tabs idBase="fit-beside" aria-label="Icons beside labels" tabs={sections} value={tab} onChange={setTab} iconPosition="beside" scrollable flush />
      <Tabs idBase="fit-side" aria-label="Down the side" tabs={sections} value={tab} onChange={setTab} vertical />
    </div>
  );
}

function LoneRow() {
  return <ListItem as="div" leading={<Icon name="description" />} headline="June statement" supporting="PDF, 240 KB" href="/logo.svg" download trailing={<Icon name="download" />} />;
}

function SmallLoading() {
  return (
    <div className="stage-row">
      <LoadingIndicator size={16} aria-label="Loading" />
      <LoadingIndicator size={20} aria-label="Loading" />
      <LoadingIndicator size={24} aria-label="Loading" />
    </div>
  );
}

function CardTokens() {
  return (
    <div className="stage-row" style={{ ['--ydw-card-corner' as string]: '28px', ['--ydw-card-shadow' as string]: '0 8px 24px rgb(from var(--md-sys-color-shadow) r g b / 0.12)' }}>
      <Card variant="elevated" className="fit-card">Rounder, with a softer lift</Card>
      <Card variant="filled" className="fit-card">The same corner, filled</Card>
    </div>
  );
}

function ExtraColours() {
  return (
    <div className="fit-colours">
      <div>
        <h3>Warning</h3>
        <p>For what needs care but has not failed. M3 only has error.</p>
        <p className="fit-warning">Your card expires this month.</p>
      </div>
      <div>
        <h3>Faint text</h3>
        <p>A third, quieter level, for small print.</p>
        <p className="fit-levels">
          <span>₹18,240</span>
          <span>Card bill</span>
          <span>Updated 2 hours ago</span>
        </p>
      </div>
    </div>
  );
}

const pages = [
  ['Home', 'Your recent courses'],
  ['Notebook', 'All your courses'],
  ['Graph', 'How ideas connect'],
];
export function TopNavigationSample({ brand = 'Your app', phone }: { brand?: string; phone?: boolean }) {
  const [at, setAt] = useState('Home');
  return (
    <div className="fit-window" data-phone={phone || undefined}>
      <TopNavigation contained aria-label={`${brand} pages`} brand={brand} brandHref="#home" foldBelow={phone ? 9999 : 0} trailing={<AccountMenu size={36} />}>
        {pages.map(([label, supporting]) => (
          <TopNavigationItem key={label} label={label} supporting={supporting} active={at === label} onClick={() => setAt(label)} />
        ))}
      </TopNavigation>
      <p>{at}</p>
    </div>
  );
}
const TopNavigationWide = () => <TopNavigationSample />;
const TopNavigationPhone = () => <TopNavigationSample phone />;

function StepperSample() {
  const [step, setStep] = useState(1);
  return (
    <div className="stage-col fit-wide">
      <Stepper steps={['Details', 'Accounts', 'Review']} step={step} onStep={setStep} />
      <div className="stage-row">
        <Button variant="outlined" disabled={!step} onClick={() => setStep(step - 1)}>Back</Button>
        <Button disabled={step === 2} onClick={() => setStep(step + 1)}>Next</Button>
      </div>
    </div>
  );
}

const PageHeaderSample = () => (
  <div className="fit-wide">
    <PageHeader title="Your courses" subtitle="Pick up where you left off." actions={<><Button variant="outlined">Import</Button><Button icon={<Icon name="add" />}>New course</Button></>} />
  </div>
);

function SettingsSample() {
  const [at, setAt] = useState('general');
  return (
    <div className="fit-wide">
      <SettingsLayout aria-label="Settings" sections={sections} value={at} onChange={setAt}>
        <Switch label="Weekly summary" supporting={`In ${at}.`} defaultChecked />
      </SettingsLayout>
    </div>
  );
}

function WeekdaySample() {
  const [days, setDays] = useState([1, 3]);
  return (
    <FieldGroup label="Repeat on" hint="Pick at least one day" error={days.length ? undefined : 'Pick at least one day'}>
      <WeekdayPicker aria-label="Repeat on" value={days} onChange={setDays} />
    </FieldGroup>
  );
}

function IconSample() {
  const [icon, setIcon] = useState('home');
  return (
    <div className="stage-col">
      <IconPicker aria-label="Section icon" value={icon} onChange={setIcon} icons={['home', 'savings', 'work', 'school', 'flight', 'restaurant', 'pets', 'directions_car', { value: 'star', label: 'sparkle', icon: <Star /> }]} />
    </div>
  );
}

const CopySample = () => (
  <TextField variant="soft" label="Instance address" readOnly value="https://learn.example.com" trailing={<CopyButton value="https://learn.example.com" aria-label="Copy address" />} />
);

const StatusSample = () => (
  <div className="stage-col">
    <StatusLine tone="success">Running, up to date</StatusLine>
    <StatusLine tone="warning">Running, update waiting</StatusLine>
    <StatusLine tone="error">Stopped</StatusLine>
    <StatusLine>Never started</StatusLine>
  </div>
);

export interface FittedSection {
  title: string;
  text: ReactNode;
  Sample: ComponentType;
}

/** Options that came from fitting the kit to two finished apps, by the page they sit on. */
export const fitted: Record<string, FittedSection[]> = {
  'top-navigation': [
    { title: 'With room', text: 'The name leads home, the pages follow, and the account sits at the end.', Sample: TopNavigationWide },
    { title: 'Folded', text: 'Under 600px the pages move into a menu, where each one has room to say what it is for. foldBelow moves that point.', Sample: TopNavigationPhone },
  ],
  stepper: [{ title: 'Going back', text: 'With onStep, a finished step is a button. Try Back and Next, then press a step.', Sample: StepperSample }],
  'page-header': [{ title: 'Title and actions', text: 'The buttons move under the title when the header is narrow.', Sample: PageHeaderSample }],
  'settings-layout': [{ title: 'Sections', text: 'A list down the side from 840px, tabs across the top under it. Sections with an href become links.', Sample: SettingsSample }],
  'field-group': [{ title: 'Around any control', text: 'Turn both days off to see the error take over from the hint.', Sample: WeekdaySample }],
  'weekday-picker': [{ title: 'Pick days', text: 'The week starts on Monday unless firstDayOfWeek says otherwise, and the letters follow the language.', Sample: WeekdaySample }],
  'icon-picker': [{ title: 'Pick an icon', text: 'You choose the list: any Material Symbols names, your own drawings, or both. The last one here is a drawing.', Sample: IconSample }],
  'copy-button': [{ title: 'Beside what it copies', text: 'Press it: the check stays for two seconds and is read out.', Sample: CopySample }],
  'status-line': [{ title: 'Four tones', text: 'The words carry the state; the dot only repeats it.', Sample: StatusSample }],
  buttons: [{ title: 'Loading', text: 'The button keeps its width and its focus, and ignores presses. Press Save changes.', Sample: LoadingButtons }],
  link: [{ title: 'As a button', text: 'With onClick and no href, a link is a button that looks like one.', Sample: () => <Link onClick={() => {}}>Sign out instead</Link> }],
  chips: [{ title: 'Links, and long labels', text: 'A chip takes an href. A label too long for its place is cut, and shows in full on hover.', Sample: () => <div className="stage-row fit-narrow"><Chip href="#recipes" icon={<Icon name="open_in_new" />}>Recipes</Chip><Chip>Everything saved since the start of the year</Chip></div> }],
  'text-fields': [
    { title: 'Grouped digits, counters, compact', text: 'How a value reads at rest is up to you: this one groups digits the Indian way with toLocaleString(\'en-IN\'). A counter can wait until the limit is near, and a compact field can hide its label and carry a clear button.', Sample: FieldOptions },
    { title: 'The browser’s own messages', text: 'showValidation puts them under the field. Send it empty, then with half an address.', Sample: FieldValidation },
  ],
  checkbox: [{ title: 'With a line under the label', text: 'The same on checkboxes, switches and radio buttons. A screen reader hears it as a description, after the name.', Sample: ControlNotes }],
  'segmented-buttons': [{ title: 'Sort arrows, stacked, three sizes', text: 'A segment takes an icon after its label. A track can stack icons over labels, always or only under 600px, and comes 28, 34 and 48px high.', Sample: SortTrack }],
  banner: [{ title: 'One plain sentence', text: 'Leave out the title, the icon, or both. The icon can be any Material Symbols name, or your own. A button is outlined unless you ask for a solid one, which stands out more, or a text one, which stays quiet.', Sample: PlainBanners }],
  stats: [{ title: 'With an action', text: 'A figure can hold a small button, and take one of four colours.', Sample: StatActions }],
  'hero-card': [{ title: 'A pill that is not a trend', text: 'trendIcon and trendTone make it a due date, or a rise that is bad news. Boxes take a second line.', Sample: HeroOptions }],
  'fold-card': [{ title: 'Full width, two lines, a link', text: 'flush gives a form the whole width, lazy draws the body only when open, and href makes a card that leads somewhere.', Sample: FoldOptions }],
  'empty-state': [{ title: 'Two actions', text: 'Pass both in a fragment, the main one first.', Sample: TwoActions }, { title: 'Without the shape', text: 'badge is a rounded square with tile, or the bare icon with none. A drop zone takes it too.', Sample: PlainBadges }],
  'drop-zone': [{ title: 'One file', text: 'onFile hands over a single file, with no list to unwrap.', Sample: OneFile }],
  dialogs: [{ title: 'Deleting something', text: 'tone="danger" turns the icon red. This dialog is dropped by its parent rather than closed, and still leaves properly.', Sample: DangerDialog }, { title: 'A close button', text: 'close="end" puts the icon, the headline and a close button on one line.', Sample: QuestionDialog }],
  tooltips: [{ title: 'On things that cannot take focus', text: 'Plain text gets a wrapper that can. Add wrap for a tag, or for a button that may be disabled.', Sample: TooltipTargets }, { title: 'Without the wait', text: 'M3 waits half a second before showing one. instant shows and hides it with the pointer.', Sample: InstantTooltips }],
  menus: [{ title: 'An account menu', text: 'A header and a footer around the items, a set width, and items that are links.', Sample: AccountMenu }],
  'side-sheets': [{ title: 'Two-line title and header buttons', text: 'The title is any content, with a quieter line under it.', Sample: NotesSheet }],
  tabs: [{ title: 'Icons beside labels, and down the side', text: 'flush drops the 52px indent. Tabs with an href become links to pages.', Sample: TabOptions }, { title: 'Many tabs, opened by Enter', text: 'fade shows that a scrolling edge has more behind it. With activation="manual", arrow keys only move, and Enter opens.', Sample: ManualTabs }, { title: 'Buttons at the edges', text: 'arrows adds a button where more tabs are hidden, for a mouse with no sideways wheel. With scrollable="auto" the tabs share the width until they stop fitting.', Sample: EdgeTabs }],
  tag: [{ title: 'Pressable', text: 'With onClick, an href or a menu’s trigger props, a tag is a button or a link.', Sample: PressableTag }],
  lists: [{ title: 'One row on its own', text: 'as="div" lets a row stand outside a list, and download saves its file.', Sample: LoneRow }],
  'loading-indicator': [{ title: 'Small', text: '16 and 20px, for inside a row or a field.', Sample: SmallLoading }],
  color: [{ title: 'Two colours M3 does not have', text: 'M3 names a colour for each job, such as primary for the main button and error for a failure. Two jobs have no name there, so the kit adds them.', Sample: ExtraColours }],
  cards: [{ title: 'Your own corner and shadow', text: 'Set --ydw-card-corner and --ydw-card-shadow once, on the theme or a section.', Sample: CardTokens }],
};

export function Fitted({ id }: { id: string }) {
  return fitted[id]?.map(({ title, text, Sample }) => (
    <Fragment key={title}>
      <h2>{title}</h2>
      <p>{text}</p>
      <div className="stage">
        <Sample />
      </div>
    </Fragment>
  ));
}

const lead = (text: string) => () => <p className="lead">{text}</p>;

/** The opening line of each page that is made of fitted sections alone. */
export const leads: Record<string, ComponentType> = {
  'top-navigation': lead('A bar across the top for a website-like app with two to five pages. It holds what a top app bar does not: links to pages.'),
  'settings-layout': lead('The frame around a settings page: its sections, and the one that is open.'),
  'page-header': lead('The top of a page inside an app. For a large opening statement use a display header.'),
  'field-group': lead('For controls with no label or error of their own: choice cards, a slider, days of the week. A text field already has them.'),
  'stepper': lead('Where a person is in a form with several steps. Full-screen dialogs draw one from their steps. For a job that runs by itself use step progress.'),
  'weekday-picker': lead('Which days something repeats on. For dates use a date picker.'),
  'icon-picker': lead('Choosing the icon that stands for a section, a category or a card.'),
  'copy-button': lead('An icon button for a link, an address or a key.'),
  'status-line': lead('Whether a thing is up, inside running text. For a label with a fill use a tag.'),
};
