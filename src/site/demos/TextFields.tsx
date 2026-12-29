import { SoftAndStickerFields } from './Options';
import { useState } from 'react';
import { TextField } from '../../lib/components/text-field/TextField';
import { Icon } from '../../lib/components/icon/Icon';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Button } from '../../lib/components/button/Button';
import './textfields.css';

type Variant = 'filled' | 'outlined';

function Fields({ variant: v }: { variant: Variant }) {
  const [query, setQuery] = useState('');
  const [email, setEmail] = useState('ada@');
  const [code, setCode] = useState('YD42');
  const invalid = email.length > 0 && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  const codeOk = /^YD\d{2}$/.test(code);
  return (
    <>
      <span className="stage-label">States: empty, populated, disabled</span>
      <div className="tf-catalogue">
        <TextField variant={v} label="Name" />
        <TextField variant={v} label="City" defaultValue="Lisbon" />
        <TextField variant={v} label="Nickname" placeholder="Shown when focused" supporting="Placeholder text appears on focus" />
        <TextField variant={v} label="Plan" disabled />
        <TextField variant={v} label="Account ID" defaultValue="YD-2041" disabled supporting="Set by your admin" />
        <TextField variant={v} label="Member since" defaultValue="March 2021" readOnly supporting="Read only" />
      </div>
      <span className="stage-label">Icons</span>
      <div className="tf-catalogue">
        <TextField variant={v} label="Address" leading={<Icon name="location_on" />} />
        <TextField
          variant={v}
          label="Search"
          leading={<Icon name="search" />}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          trailing={query ? <IconButton icon={<Icon name="cancel" />} aria-label="Clear" onClick={() => setQuery('')} /> : <IconButton icon={<Icon name="mic" />} aria-label="Voice search" />}
          supporting="The clear icon appears once there is text"
        />
        <TextField variant={v} label="Country" defaultValue="Portugal" trailing={<Icon name="arrow_drop_down" />} readOnly />
        <TextField variant={v} label="Card number" inputMode="numeric" leading={<Icon name="credit_card" />} />
        <TextField variant={v} label="Date" placeholder="DD/MM/YYYY" trailing={<IconButton icon={<Icon name="calendar_today" />} aria-label="Open calendar" />} />
        <TextField
          variant={v}
          label="Invite code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          trailing={codeOk ? <Icon name="check_circle" style={{ color: 'var(--md-sys-color-primary)' }} /> : undefined}
          error={code && !codeOk ? 'Use YD and two digits' : undefined}
          supporting="YD and two digits"
        />
      </div>
      <span className="stage-label">Prefix, suffix, required, counter and error</span>
      <div className="tf-catalogue">
        <TextField variant={v} label="Price" prefix="£" inputMode="decimal" defaultValue="12.50" />
        <TextField variant={v} label="Weight" suffix="kg" inputMode="decimal" defaultValue="2.4" />
        <TextField variant={v} label="Username" suffix="@example.com" defaultValue="ada" />
        <TextField variant={v} label="Full name" required supporting="* marks a required field" />
        <TextField variant={v} label="Headline" maxLength={40} defaultValue="Analyst and writer" supporting="Shown under your name" />
        <TextField variant={v} label="Email" value={email} onChange={(e) => setEmail(e.target.value)} error={invalid ? 'Enter an address like name@example.com' : undefined} supporting="We never share it" />
      </div>
      <span className="stage-label">Multi-line and text area</span>
      <div className="tf-catalogue">
        <TextField variant={v} label="Comment" multiline supporting="Starts on one line and grows" />
        <TextField variant={v} label="Bio" multiline textArea maxLength={160} supporting="A fixed height that scrolls" />
      </div>
    </>
  );
}

function ShippingForm() {
  const [postcode, setPostcode] = useState('1100-148');
  const postcodeOk = /^\d{4}-\d{3}$/.test(postcode);
  return (
    <form className="tf-form" onSubmit={(e) => e.preventDefault()} aria-labelledby="tf-form-title">
      <div className="tf-form-head">
        <span className="tf-form-badge"><Icon name="local_shipping" /></span>
        <div>
          <div id="tf-form-title" className="ydw-type-title-large">Delivery address</div>
          <div className="ydw-type-body-medium" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>Where should we send your order?</div>
        </div>
      </div>
      <div className="tf-form-fields">
        <TextField variant="outlined" label="First name" defaultValue="Ada" autoComplete="given-name" />
        <TextField variant="outlined" label="Last name" defaultValue="Lovelace" autoComplete="family-name" />
        <TextField variant="outlined" className="tf-wide" label="Street address" leading={<Icon name="home" />} defaultValue="Rua Augusta 24" autoComplete="street-address" />
        <TextField variant="outlined" label="City" defaultValue="Lisbon" autoComplete="address-level2" />
        <TextField
          variant="outlined"
          label="Postcode"
          value={postcode}
          onChange={(e) => setPostcode(e.target.value)}
          autoComplete="postal-code"
          error={postcode && !postcodeOk ? 'Use the format 1234-567' : undefined}
          supporting="Format 1234-567"
        />
        <TextField variant="outlined" label="Phone" inputMode="tel" defaultValue="+351 912 345 678" autoComplete="tel-national" supporting="Only for the courier" />
        <TextField variant="outlined" label="Country" defaultValue="Portugal" trailing={<Icon name="arrow_drop_down" />} readOnly />
        <TextField variant="outlined" className="tf-wide" label="Delivery notes" multiline maxLength={120} supporting="Optional" />
      </div>
      <div className="tf-form-actions">
        <Button variant="text" type="button">Cancel</Button>
        <Button type="submit">Save address</Button>
      </div>
    </form>
  );
}

export function TextFieldsDemo() {
  return (
    <>
      <p className="lead">
        Filled fields have rounded top corners and an indicator line; outlined fields are rounded all round. Both work the same, so pick one per
        region and keep to it. The label floats on a fast spatial spring, and supporting and error text are tied to the input for screen readers.
      </p>
      <h2>In a form</h2>
      <div className="stage">
        <ShippingForm />
      </div>
      {(['filled', 'outlined'] as const).map((v) => (
        <section key={v}>
          <h2>{v === 'filled' ? 'Filled' : 'Outlined'}</h2>
          <div className="stage">
            <Fields variant={v} />
          </div>
        </section>
      ))}
      <SoftAndStickerFields />
    </>
  );
}
