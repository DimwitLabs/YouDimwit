import { Fragment, useState, type CSSProperties } from 'react';
import { Checkbox } from '../../lib/components/checkbox/Checkbox';
import { Link } from '../../lib/components/link/Link';
import { href } from '../router';
import { Radio } from '../../lib/components/radio/Radio';
import { Switch } from '../../lib/components/switch/Switch';
import './selection.css';

const toppings = ['Basil', 'Olives', 'Chilli', 'Mushrooms'];

export function CheckboxDemo() {
  const [items, setItems] = useState([true, false, true, false]);
  const [terms, setTerms] = useState(false);
  const [tried, setTried] = useState(true);
  const all = items.every(Boolean);
  const some = items.some(Boolean);
  return (
    <>
      <p className="lead">Native checkboxes, so forms, labels and keyboard work as the browser does them. A parent checkbox turns indeterminate when only some of its children are checked. For a softer look, Beyond M3 has a <Link href={href('round-checkbox')}>round checkbox</Link>.</p>
      <div className="stage sel-grid">
        <section className="sel-panel" aria-labelledby="cb-toppings">
          <h3 id="cb-toppings" className="sel-panel-title">Toppings</h3>
          <span className="sel-muted">Pick as many as you like</span>
          <Checkbox label="All toppings" checked={all} indeterminate={some && !all} onChange={() => setItems(items.map(() => !all))} />
          <div className="sel-nested">
            {toppings.map((t, i) => (
              <Checkbox key={t} label={t} checked={items[i]} onChange={() => setItems(items.map((v, j) => (j === i ? !v : v)))} />
            ))}
          </div>
        </section>
        <section className="sel-panel" aria-labelledby="cb-checkout">
          <h3 id="cb-checkout" className="sel-panel-title">Before you order</h3>
          <span className="sel-muted">A few last choices</span>
          <Checkbox label="Email me the receipt" defaultChecked />
          <Checkbox label="Save as a favourite" />
          <Checkbox label="Leave at the door" disabled />
          <Checkbox
            label="I accept the terms"
            checked={terms}
            error={tried && !terms}
            aria-describedby={tried && !terms ? 'cb-terms-error' : undefined}
            onChange={(e) => {
              setTerms(e.target.checked);
              setTried(true);
            }}
          />
          {tried && !terms && <span id="cb-terms-error" className="sel-error">Accept the terms to continue</span>}
        </section>
      </div>
      <h2>States</h2>
      <div className="stage">
        <div className="sel-matrix" style={{ '--cols': 3 } as CSSProperties}>
          <span />
          <span>Unchecked</span>
          <span>Checked</span>
          <span>Indeterminate</span>
          {(['Enabled', 'Error', 'Disabled'] as const).map((row) => {
            const props = { error: row === 'Error', disabled: row === 'Disabled' };
            return (
              <Fragment key={row}>
                <span className="sel-matrix-row">{row}</span>
                <Checkbox aria-label={`${row}, unchecked`} {...props} />
                <Checkbox aria-label={`${row}, checked`} defaultChecked {...props} />
                <Checkbox aria-label={`${row}, indeterminate`} indeterminate {...props} />
              </Fragment>
            );
          })}
        </div>
      </div>
    </>
  );
}

const speeds = [
  ['Standard', '3 to 5 days · Free'],
  ['Express', 'Next working day · £4.99'],
  ['Same day', 'Order by noon · £9.99'],
];

export function RadioDemo() {
  const [size, setSize] = useState('Medium');
  const [speed, setSpeed] = useState('Standard');
  return (
    <>
      <p className="lead">Native radios: one tab stop per group, arrow keys move the selection.</p>
      <div className="stage sel-grid">
        <div className="sel-panel" role="radiogroup" aria-labelledby="rb-size">
          <span id="rb-size" className="sel-panel-title">Size</span>
          <span className="sel-muted">Prices include the base</span>
          {['Small', 'Medium', 'Large'].map((s) => (
            <Radio key={s} name="size" label={s} value={s} checked={size === s} onChange={() => setSize(s)} />
          ))}
          <Radio name="size" label="Extra large (sold out)" disabled />
        </div>
        <div className="sel-panel" role="radiogroup" aria-labelledby="rb-speed">
          <span id="rb-speed" className="sel-panel-title">Delivery</span>
          <span className="sel-muted">Arrives at your door</span>
          {speeds.map(([s, note]) => (
            <Radio
              key={s}
              name="speed"
              value={s}
              checked={speed === s}
              onChange={() => setSpeed(s)}
              label={
                <span>
                  {s}
                  <span className="sel-muted">{note}</span>
                </span>
              }
            />
          ))}
        </div>
      </div>
      <h2>States</h2>
      <div className="stage">
        <div className="sel-matrix" style={{ '--cols': 2 } as CSSProperties}>
          <span />
          <span>Unselected</span>
          <span>Selected</span>
          <span className="sel-matrix-row">Enabled</span>
          <Radio name="states-a" aria-label="Unselected" />
          <Radio name="states-b" aria-label="Selected" defaultChecked />
          <span className="sel-matrix-row">Disabled</span>
          <Radio name="states-c" aria-label="Disabled, unselected" disabled />
          <Radio name="states-d" aria-label="Disabled, selected" disabled defaultChecked />
        </div>
      </div>
    </>
  );
}

function Setting({ title, note }: { title: string; note?: string }) {
  return (
    <span>
      {title}
      {note && <span className="sel-muted">{note}</span>}
    </span>
  );
}

export function SwitchDemo() {
  return (
    <>
      <p className="lead">For a single setting that applies at once. The handle grows when on and grows further while pressed, on a fast spatial spring.</p>
      <div className="stage sel-grid">
        <section className="sel-panel" aria-labelledby="sw-plain">
          <h3 id="sw-plain" className="sel-panel-title">Without icons</h3>
          <Switch label={<Setting title="Wi-Fi" note="Home network" />} defaultChecked />
          <Switch label={<Setting title="Bluetooth" note="Off" />} />
        </section>
        <section className="sel-panel" aria-labelledby="sw-on">
          <h3 id="sw-on" className="sel-panel-title">Icon when on</h3>
          <Switch label={<Setting title="Auto-rotate" note="Follows how you hold it" />} icons="selected" defaultChecked />
          <Switch label={<Setting title="Dark theme" note="Easier on the eyes at night" />} icons="selected" />
        </section>
        <section className="sel-panel" aria-labelledby="sw-both">
          <h3 id="sw-both" className="sel-panel-title">Icons when on and off</h3>
          <Switch label={<Setting title="Airplane mode" note="Turns off all radios" />} icons />
          <Switch label={<Setting title="Battery saver" note="Limits background work" />} icons defaultChecked />
        </section>
        <section className="sel-panel" aria-labelledby="sw-disabled">
          <h3 id="sw-disabled" className="sel-panel-title">Disabled</h3>
          <Switch label={<Setting title="Location" note="Managed by your organisation" />} disabled defaultChecked />
          <Switch label={<Setting title="Hotspot" note="Not available on this plan" />} disabled />
          <Switch label={<Setting title="Backup" note="Managed by your organisation" />} icons disabled defaultChecked />
          <Switch label={<Setting title="Sync" note="Sign in to turn on" />} icons disabled />
        </section>
      </div>
      <p>Put the label first and the switch at the trailing edge, and keep the label naming the setting rather than its state.</p>
    </>
  );
}
