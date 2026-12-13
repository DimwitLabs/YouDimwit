import { useState } from 'react';
import { TextField } from '../../lib/components/text-field/TextField';
import { Icon } from '../../lib/components/icon/Icon';
import { IconButton } from '../../lib/components/icon-button/IconButton';

export function TextFieldsDemo() {
  const [email, setEmail] = useState('ada@');
  const invalid = email.length > 0 && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  return (
    <>
      <p className="lead">Filled and outlined. The label floats on a fast spatial spring; supporting text and errors are tied to the input for screen readers.</p>
      {(['filled', 'outlined'] as const).map((v) => (
        <section key={v}>
          <h2>{v === 'filled' ? 'Filled' : 'Outlined'}</h2>
          <div className="stage stage-grid">
            <TextField variant={v} label="Name" />
            <TextField variant={v} label="Search" leading={<Icon name="search" />} trailing={<IconButton icon={<Icon name="mic" />} aria-label="Voice search" />} />
            <TextField variant={v} label="Email" value={email} onChange={(e) => setEmail(e.target.value)} error={invalid ? 'Enter an address like name@example.com' : undefined} supporting="We never share it" />
            <TextField variant={v} label="Price" prefix="£" suffix="per month" inputMode="decimal" />
            <TextField variant={v} label="Bio" multiline maxLength={160} supporting="Shown on your profile" />
            <TextField variant={v} label="Account ID" defaultValue="YD-2041" disabled />
          </div>
        </section>
      ))}
    </>
  );
}
