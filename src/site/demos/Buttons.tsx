import { useState } from 'react';
import { Button, type ButtonSize, type ButtonVariant } from '../../lib/components/button/Button';
import { Icon } from '../../lib/components/icon/Icon';

const variants: ButtonVariant[] = ['filled', 'tonal', 'elevated', 'outlined', 'text'];
const sizes: ButtonSize[] = ['xs', 's', 'm', 'l', 'xl'];

export function ButtonsDemo() {
  const [on, setOn] = useState<Record<string, boolean>>({ tonal: true });
  return (
    <>
      <p className="lead">Five variants, five sizes, round or square. Pressing squeezes the corners; toggle buttons swap shape when selected.</p>
      <h2>Variants</h2>
      <div className="stage">
        <div className="stage-row">
          {variants.map((v) => (
            <Button key={v} variant={v}>{v[0].toUpperCase() + v.slice(1)}</Button>
          ))}
        </div>
        <div className="stage-row">
          {variants.map((v) => (
            <Button key={v} variant={v} icon={<Icon name="add" />}>With icon</Button>
          ))}
        </div>
        <div className="stage-row">
          {variants.map((v) => (
            <Button key={v} variant={v} disabled>Disabled</Button>
          ))}
        </div>
      </div>
      <h2>Toggle</h2>
      <div className="stage stage-row">
        {variants.filter((v) => v !== 'text').map((v) => (
          <Button key={v} variant={v} icon={<Icon name="bookmark" />} selected={!!on[v]} onClick={() => setOn((s) => ({ ...s, [v]: !s[v] }))}>
            {on[v] ? 'Saved' : 'Save'}
          </Button>
        ))}
      </div>
      <h2>Sizes</h2>
      <div className="stage stage-row">
        {sizes.map((s) => (
          <Button key={s} size={s} icon={<Icon name="send" />}>{s.toUpperCase()}</Button>
        ))}
      </div>
      <div className="stage stage-row">
        {sizes.map((s) => (
          <Button key={s} size={s} shape="square" variant="tonal">{s.toUpperCase()}</Button>
        ))}
      </div>
    </>
  );
}
