import { useState } from 'react';
import { Checkbox } from '../../lib/components/checkbox/Checkbox';
import { Radio } from '../../lib/components/radio/Radio';
import { Switch } from '../../lib/components/switch/Switch';

export function CheckboxDemo() {
  const [items, setItems] = useState([true, false, true]);
  const all = items.every(Boolean);
  const some = items.some(Boolean);
  return (
    <>
      <p className="lead">Native checkboxes, so forms, labels and keyboard work as the browser does them. A parent checkbox turns indeterminate when only some of its children are checked.</p>
      <div className="stage stage-col">
        <Checkbox label="All toppings" checked={all} indeterminate={some && !all} onChange={() => setItems(items.map(() => !all))} />
        <div style={{ paddingInlineStart: 32, display: 'flex', flexDirection: 'column' }}>
          {['Basil', 'Olives', 'Chilli'].map((t, i) => (
            <Checkbox key={t} label={t} checked={items[i]} onChange={() => setItems(items.map((v, j) => (j === i ? !v : v)))} />
          ))}
        </div>
      </div>
      <h2>States</h2>
      <div className="stage stage-row">
        <Checkbox aria-label="Unchecked" />
        <Checkbox aria-label="Checked" defaultChecked />
        <Checkbox aria-label="Indeterminate" indeterminate />
        <Checkbox aria-label="Error" error />
        <Checkbox aria-label="Checked error" error defaultChecked />
        <Checkbox aria-label="Indeterminate error" error indeterminate />
        <Checkbox aria-label="Disabled" disabled />
        <Checkbox aria-label="Disabled checked" disabled defaultChecked />
        <Checkbox aria-label="Disabled indeterminate" disabled indeterminate />
      </div>
    </>
  );
}

export function RadioDemo() {
  const [size, setSize] = useState('Medium');
  return (
    <>
      <p className="lead">Native radios: one tab stop per group, arrow keys move the selection.</p>
      <fieldset className="stage" style={{ border: 0 }}>
        <legend className="stage-label">Size</legend>
        <div className="stage-col" style={{ gap: 0 }}>
          {['Small', 'Medium', 'Large'].map((s) => (
            <Radio key={s} name="size" label={s} value={s} checked={size === s} onChange={() => setSize(s)} />
          ))}
          <Radio name="size" label="Extra large (sold out)" disabled />
        </div>
      </fieldset>
      <h2>States</h2>
      <div className="stage stage-row">
        <Radio name="states-a" aria-label="Unselected" />
        <Radio name="states-b" aria-label="Selected" defaultChecked />
        <Radio name="states-c" aria-label="Disabled" disabled />
        <Radio name="states-d" aria-label="Disabled selected" disabled defaultChecked />
      </div>
    </>
  );
}

export function SwitchDemo() {
  return (
    <>
      <p className="lead">For a single setting that applies at once. The handle grows when on and grows further while pressed, on a fast spatial spring.</p>
      <h2>Without icons</h2>
      <div className="stage stage-col" style={{ maxWidth: 360 }}>
        <Switch label="Wi-Fi" defaultChecked />
        <Switch label="Bluetooth" />
      </div>
      <h2>Icon when on</h2>
      <div className="stage stage-col" style={{ maxWidth: 360 }}>
        <Switch label="Auto-rotate" icons="selected" defaultChecked />
        <Switch label="Dark theme" icons="selected" />
      </div>
      <h2>Icons when on and off</h2>
      <div className="stage stage-col" style={{ maxWidth: 360 }}>
        <Switch label="Airplane mode" icons />
        <Switch label="Battery saver" icons defaultChecked />
      </div>
      <h2>Disabled</h2>
      <div className="stage stage-col" style={{ maxWidth: 360 }}>
        <Switch label="Location (managed)" disabled defaultChecked />
        <Switch label="Hotspot (unavailable)" disabled />
        <Switch label="Backup (managed)" icons disabled defaultChecked />
        <Switch label="Sync (unavailable)" icons disabled />
      </div>
    </>
  );
}
