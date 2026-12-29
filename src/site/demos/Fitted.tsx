import { Fragment, useState, type ComponentType, type ReactNode } from 'react';
import { Avatar } from '../../lib/components/avatar/Avatar';
import { Button } from '../../lib/components/button/Button';
import { FieldGroup } from '../../lib/components/field-group/FieldGroup';
import { Icon } from '../../lib/components/icon/Icon';
import { Menu, MenuItem } from '../../lib/components/menu/Menu';
import { PageHeader } from '../../lib/components/page-header/PageHeader';
import { SegmentedButton } from '../../lib/components/segmented-button/SegmentedButton';
import { SettingsLayout } from '../../lib/components/settings-layout/SettingsLayout';
import { Switch } from '../../lib/components/switch/Switch';
import { TopNavigation, TopNavigationItem } from '../../lib/components/top-navigation/TopNavigation';
import { WeekdayPicker } from '../../lib/components/weekday-picker/WeekdayPicker';
import './fitted.css';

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
  'page-header': [{ title: 'Title and actions', text: 'The buttons move under the title when the header is narrow.', Sample: PageHeaderSample }],
  'settings-layout': [{ title: 'Sections', text: 'A list down the side from 840px, tabs across the top under it. Sections with an href become links.', Sample: SettingsSample }],
  'field-group': [{ title: 'Around any control', text: 'Turn both days off to see the error take over from the hint.', Sample: WeekdaySample }],
  'weekday-picker': [{ title: 'Pick days', text: 'The week starts on Monday unless firstDayOfWeek says otherwise, and the letters follow the language.', Sample: WeekdaySample }],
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
  'weekday-picker': lead('Which days something repeats on. For dates use a date picker.'),
};
