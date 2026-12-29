import { useState } from 'react';
import { Button } from '../../lib/components/button/Button';
import { ChoiceCard, ChoiceGroup } from '../../lib/components/choice-card/ChoiceCard';
import { Dialog } from '../../lib/components/dialog/Dialog';
import { Icon } from '../../lib/components/icon/Icon';
import { Select, type SelectOption } from '../../lib/components/menu/Select';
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

