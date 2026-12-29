import { Fragment, useState, type ComponentType, type ReactNode } from 'react';
import { Avatar } from '../../lib/components/avatar/Avatar';
import { Button } from '../../lib/components/button/Button';
import { CopyButton } from '../../lib/components/copy-button/CopyButton';
import { FieldGroup } from '../../lib/components/field-group/FieldGroup';
import { Icon } from '../../lib/components/icon/Icon';
import { IconPicker } from '../../lib/components/icon-picker/IconPicker';
import { Menu, MenuItem } from '../../lib/components/menu/Menu';
import { PageHeader } from '../../lib/components/page-header/PageHeader';
import { SegmentedButton } from '../../lib/components/segmented-button/SegmentedButton';
import { SettingsLayout } from '../../lib/components/settings-layout/SettingsLayout';
import { StatusLine } from '../../lib/components/status-line/StatusLine';
import { Stepper } from '../../lib/components/stepper/Stepper';
import { Switch } from '../../lib/components/switch/Switch';
import { TextField } from '../../lib/components/text-field/TextField';
import { TopNavigation, TopNavigationItem } from '../../lib/components/top-navigation/TopNavigation';
import { WeekdayPicker } from '../../lib/components/weekday-picker/WeekdayPicker';
import './fitted.css';

const Star = () => (
  <svg viewBox="0 0 24 24">
    <path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z" />
  </svg>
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

const sections = [
  { id: 'general', label: 'General', icon: <Icon name="tune" /> },
  { id: 'people', label: 'People', icon: <Icon name="group" /> },
  { id: 'billing', label: 'Billing', icon: <Icon name="credit_card" /> },
];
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
