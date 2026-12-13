import { useState } from 'react';
import { IconButton, type IconButtonVariant } from '../../lib/components/icon-button/IconButton';
import type { ButtonSize } from '../../lib/components/button/Button';
import { Icon } from '../../lib/components/icon/Icon';

const variants: IconButtonVariant[] = ['standard', 'filled', 'tonal', 'outlined'];
const sizes: ButtonSize[] = ['xs', 's', 'm', 'l', 'xl'];

export function IconButtonsDemo() {
  const [fav, setFav] = useState<Record<string, boolean>>({ filled: true });
  return (
    <>
      <p className="lead">Four variants in five sizes and three widths. Toggles fill their icon and swap round for square.</p>
      <h2>Variants</h2>
      <div className="stage">
        <div className="stage-row">
          {variants.map((v) => <IconButton key={v} variant={v} icon={<Icon name="settings" />} aria-label={`${v} settings`} />)}
          {variants.map((v) => <IconButton key={v + 'd'} variant={v} icon={<Icon name="settings" />} aria-label={`${v} disabled`} disabled />)}
        </div>
      </div>
      <h2>Toggle</h2>
      <div className="stage stage-row">
        {variants.map((v) => (
          <IconButton key={v} variant={v} icon={<Icon name="favorite" />} aria-label="Favourite" selected={!!fav[v]} onClick={() => setFav((s) => ({ ...s, [v]: !s[v] }))} />
        ))}
      </div>
      <h2>Sizes and widths</h2>
      <div className="stage stage-col">
        {(['narrow', 'default', 'wide'] as const).map((w) => (
          <div key={w} className="stage-row">
            <span className="stage-label" style={{ width: 64 }}>{w}</span>
            {sizes.map((s) => <IconButton key={s} variant="tonal" size={s} width={w} icon={<Icon name="edit" />} aria-label={`Edit, ${s}`} />)}
          </div>
        ))}
        <div className="stage-row">
          <span className="stage-label" style={{ width: 64 }}>square</span>
          {sizes.map((s) => <IconButton key={s} variant="filled" size={s} shape="square" icon={<Icon name="edit" />} aria-label={`Edit, ${s}`} />)}
        </div>
      </div>
    </>
  );
}
