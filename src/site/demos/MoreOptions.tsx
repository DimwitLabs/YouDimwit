import { useState } from 'react';
import { Avatar } from '../../lib/components/avatar/Avatar';
import { Button } from '../../lib/components/button/Button';
import { ChoiceCard, ChoiceGroup } from '../../lib/components/choice-card/ChoiceCard';
import { DataTable, type Column } from '../../lib/components/data-table/DataTable';
import { Dialog } from '../../lib/components/dialog/Dialog';
import { Icon } from '../../lib/components/icon/Icon';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { List, ListItem } from '../../lib/components/list/List';
import { Select, type SelectOption } from '../../lib/components/menu/Select';
import { NavigationRail, NavigationRailItem } from '../../lib/components/navigation-rail/NavigationRail';
import { SecretField } from '../../lib/components/secret-field/SecretField';
import { ShapeBadge } from '../../lib/components/shape-badge/ShapeBadge';
import { snackbar } from '../../lib/components/snackbar/Snackbar';
import { Tag } from '../../lib/components/tag/Tag';
import { TextField } from '../../lib/components/text-field/TextField';

/** More sections for options that go beyond M3, each shown on the page of the component it belongs to. */
const models: SelectOption[] = [
  { value: 'small', label: 'Small', supporting: 'Quick, for short notes', group: 'Recommended', badge: 'Cheap' },
  { value: 'large', label: 'Large', supporting: 'Slower, for long documents', group: 'Recommended', badge: 'Best' },
  ...['Birch', 'Cedar', 'Elm', 'Hazel', 'Larch', 'Maple', 'Oak', 'Pine', 'Rowan', 'Willow', 'Yew'].map((label) => ({ value: label, label, group: 'Everything else' })),
];
const kinds: SelectOption[] = [
  { value: 'equity', label: 'Equity', icon: <Icon name="show_chart" /> },
  { value: 'deposit', label: 'Deposit', icon: <Icon name="account_balance" /> },
  { value: 'gold', label: 'Gold', icon: <Icon name="savings" /> },
];

export function SoftAndSearchableSelects() {
  const [kind, setKind] = useState('equity');
  const [model, setModel] = useState('large');
  return (
    <>
      <h2>Soft, and with a search box</h2>
      <p>Not in M3. The soft look matches the soft text field. Past 12 options a search box appears at the top of the menu; set <code>search</code> to choose for yourself. An option can carry a badge, and a group's heading a colour.</p>
      <div className="stage">
        <div className="stage-col">
          <Select variant="soft" label="Kind" options={kinds} value={kind} onChange={setKind} supporting="What the holding is" />
          <Select variant="soft" label="Model" options={models} value={model} onChange={setModel} groupTone={{ Recommended: 'primary' }} />
        </div>
      </div>
    </>
  );
}

export function SecretFieldDemo() {
  const [saved, setSaved] = useState(true);
  const [value, setValue] = useState('');
  return (
    <>
      <p className="lead">A key or token that is stored but never shown again. It says one is saved, and lets a person replace it or remove it. Try both, then save.</p>
      <div className="stage">
        <div className="stage-col">
          <SecretField label="API key" saved={saved} value={value} onChange={setValue} onRemove={() => setSaved(false)} supporting="Sealed once saved, and never shown again" />
          <Button disabled={!value} onClick={() => { setSaved(true); setValue(''); }}>Save</Button>
        </div>
      </div>
      <h2>Disabled</h2>
      <div className="stage">
        <div className="stage-col">
          <SecretField label="Backup token" saved value="" onChange={() => {}} disabled />
        </div>
      </div>
    </>
  );
}

export function ToggleCards() {
  const [on, setOn] = useState(['Deposits']);
  const flip = (t: string) => setOn(on.includes(t) ? on.filter((x) => x !== t) : [...on, t]);
  return (
    <>
      <h3 className="ex-question">What do you want to track?</h3>
      <ChoiceGroup columns={{ compact: 1, medium: 2 }} aria-label="What to track">
        <ChoiceCard size="s" leading={<ShapeBadge shape="circle" icon="savings" size={40} />} title="Mutual funds" note="Units and NAV" trailing={<Tag size="s">12</Tag>} pressed={on.includes('Mutual funds')} onClick={() => flip('Mutual funds')} />
        <ChoiceCard size="s" leading={<ShapeBadge shape="circle" icon="account_balance" size={40} />} title="Deposits" note="Rate and term" pressed={on.includes('Deposits')} onClick={() => flip('Deposits')} />
        <ChoiceCard size="s" look="add" leading={<ShapeBadge shape="circle" icon="add" size={40} />} title="Something else" note="Name it yourself" onClick={() => snackbar('This would open a form')} />
      </ChoiceGroup>
    </>
  );
}

const steps = ['Kind', 'Details', 'Check'];
export function DialogWithSteps() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const close = () => setOpen(false);
  return (
    <>
      <h2>Full screen, with steps and a footer</h2>
      <p>Not in M3. <code>steps</code> numbers a longer task, and <code>footer</code> holds its buttons at the bottom while the body scrolls. On a phone only the current step shows its name.</p>
      <div className="stage stage-row">
        <Button variant="tonal" onClick={() => { setStep(0); setOpen(true); }}>Add a deposit</Button>
      </div>
      <Dialog
        fullScreen
        open={open}
        onClose={close}
        headline="Add a deposit"
        steps={steps}
        step={step}
        footer={
          <>
            <Button variant="text" tone="danger" style={{ marginInlineEnd: 'auto' }} onClick={close}>Remove</Button>
            <Button variant="text" disabled={step === 0} onClick={() => setStep(step - 1)}>Back</Button>
            <Button onClick={() => (step === 2 ? close() : setStep(step + 1))}>{step === 2 ? 'Save' : 'Next'}</Button>
          </>
        }
      >
        <div style={{ display: 'grid', gap: 16 }}>
          <TextField variant="soft" label="Bank" defaultValue="Harbour Bank" />
          <TextField variant="soft" label="Amount" defaultValue="£1,000" />
        </div>
      </Dialog>
    </>
  );
}

export function SnackbarFromAnywhere() {
  const make = () => {
    const s = snackbar('Reading the video', { tone: 'loading' });
    setTimeout(() => s.update('Course ready', { tone: 'success' }), 2000);
  };
  return (
    <>
      <h2>From anywhere</h2>
      <p>
        <code>snackbar()</code> is a plain function, so a fetch helper can call it without a hook. It returns a handle that updates or closes that message. These show in this site's own host, at the bottom of the window, or inside a modal dialog while one is open, so their buttons keep working. One shows at a time; <code>max</code> on the host lets more show together.
      </p>
      <div className="stage stage-row">
        <Button variant="tonal" onClick={make}>One that updates</Button>
        <Button variant="tonal" onClick={() => snackbar('Copied to your notebook', { tone: 'info' })}>Info</Button>
        <Button variant="tonal" onClick={() => snackbar('You are offline', { tone: 'warning' })}>Warning</Button>
        <Button variant="tonal" onClick={() => snackbar('The key was refused', { tone: 'error', action: { label: 'Get started', href: '/get-started' } })}>With a link</Button>
      </div>
    </>
  );
}

export function ListValues() {
  return (
    <>
      <h2>Two-line values and new tabs</h2>
      <p>Not in M3: <code>trailingSupporting</code> puts a second line under the trailing text, for an amount and its change. <code>target</code> opens a linked item in a new tab.</p>
      <div className="stage">
        <List segmented aria-label="Holdings">
          <ListItem headline="Index fund" supporting="412 units" leading={<Icon name="show_chart" />} trailingText="£3,200" trailingSupporting="+21%" href="/lists" />
          <ListItem headline="Gold bonds" supporting="18 grams" leading={<Icon name="savings" />} trailingText="£1,100" trailingSupporting="+9%" href="/lists" />
          <ListItem headline="The kit's code" supporting="Opens in a new tab" leading={<Icon name="code" />} trailing={<Icon name="open_in_new" />} href="https://github.com/DimwitLabs/YouDimwit" target="_blank" rel="noreferrer" />
        </List>
      </div>
    </>
  );
}

export function RailWithBrand() {
  const [at, setAt] = useState('Assets');
  const [expanded, setExpanded] = useState(true);
  return (
    <>
      <h2>Brand and footer</h2>
      <p>Not in M3: <code>brand</code> sits above everything, and <code>footer</code> stays at the foot of the rail, for an account or a status. Give a collapsed rail the short form of each.</p>
      <div className="stage" style={{ display: 'flex', height: 480, padding: 0, overflow: 'hidden' }}>
        <NavigationRail
          aria-label="Example with a brand"
          expanded={expanded}
          brand={<><Icon name="savings" filled />{expanded && 'Ledger'}</>}
          footer={<><Avatar name="Ada Lovelace" size={32} />{expanded && 'Ada Lovelace'}</>}
        >
          {[['home', 'Home'], ['pie_chart', 'Assets'], ['receipt_long', 'Expenses']].map(([icon, label]) => (
            <NavigationRailItem key={label} icon={<Icon name={icon} />} label={label} active={at === label} onClick={() => setAt(label)} />
          ))}
        </NavigationRail>
        <div style={{ padding: 24 }}>
          <Button variant="tonal" onClick={() => setExpanded(!expanded)}>{expanded ? 'Collapse' : 'Expand'}</Button>
        </div>
      </div>
    </>
  );
}

const payments = [
  { id: 'a', payee: 'Bakery', on: '12 Dec', amount: '£4.20', from: 'Travel card', kind: 'Food' },
  { id: 'b', payee: 'Train ticket', on: '11 Dec', amount: '£31.50', from: 'Current account', kind: 'Travel' },
  { id: 'c', payee: 'Books', on: '9 Dec', amount: '£18.60', from: 'Travel card', kind: 'Leisure' },
];
const paymentColumns: Column<(typeof payments)[number]>[] = [
  { key: 'payee', header: 'Payee', role: 'title' },
  { key: 'on', header: 'Date', role: 'meta' },
  { key: 'from', header: 'Paid from' },
  { key: 'kind', header: 'Kind' },
  { key: 'amount', header: 'Amount', numeric: true, role: 'value' },
  { key: 'edit', header: 'Edit', role: 'actions', cell: (p) => <Button size="xs" variant="text" onClick={() => snackbar(`Editing ${p.payee}`)}>Edit</Button> },
];
export function TableAsCards() {
  const [picked, setPicked] = useState<ReadonlySet<string>>(new Set(['a']));
  return (
    <>
      <h2>Cards on a phone</h2>
      <p>With <code>narrow="cards"</code>, a table under 600px wide turns each row into a card that opens to show the rest and its buttons, and the selection bar stays at the bottom of the screen. The first table here is held to a phone's width.</p>
      {[360, undefined].map((maxWidth) => (
        <div key={maxWidth ?? 'wide'} className="stage stage-plain" style={{ maxWidth }}>
          <DataTable
            narrow="cards"
            label={maxWidth ? 'Payments, on a phone' : 'Payments'}
            title="Payments"
            rows={payments}
            columns={paymentColumns}
            rowKey={(p) => p.id}
            selected={picked}
            onSelectedChange={setPicked}
            selectionActions={<IconButton icon={<Icon name="delete" />} aria-label="Delete" onClick={() => snackbar(`${picked.size} deleted`)} />}
          />
        </div>
      ))}
    </>
  );
}
