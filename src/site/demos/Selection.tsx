import { useState } from 'react';
import { Checkbox } from '../../lib/components/checkbox/Checkbox';
import { Radio } from '../../lib/components/radio/Radio';

export function CheckboxDemo() {
  const [items, setItems] = useState([true, false, true]);
  const all = items.every(Boolean);
  const some = items.some(Boolean);
  return (
    <>
      <p className="lead">Native checkboxes, so forms, labels and keyboard work as the browser does them.</p>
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
        <Checkbox aria-label="Disabled" disabled />
        <Checkbox aria-label="Disabled checked" disabled defaultChecked />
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
    </>
  );
}
