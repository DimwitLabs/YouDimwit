import { useState } from 'react';
import { IconButton, type IconButtonVariant } from '../../lib/components/icon-button/IconButton';
import type { ButtonSize } from '../../lib/components/button/Button';
import { Icon } from '../../lib/components/icon/Icon';
import { Tooltip } from '../../lib/components/tooltip/Tooltip';

const variants: IconButtonVariant[] = ['filled', 'tonal', 'outlined', 'standard'];
const sizes: ButtonSize[] = ['xs', 's', 'm', 'l', 'xl'];
const widths = ['narrow', 'default', 'wide'] as const;

export function IconButtonsDemo() {
  const [fav, setFav] = useState<Record<string, boolean>>({ filled: true });
  const [pinned, setPinned] = useState<Record<string, boolean>>({});
  return (
    <>
      <p className="lead">
        An icon standing in for an action. Four colour styles, five sizes, three widths and two shapes. Hover one for its tooltip; tap a toggle to fill its
        icon and change its shape.
      </p>

      <h2>Colour styles</h2>
      <div className="stage">
        <div className="stage-row">
          {variants.map((v) => (
            <Tooltip key={v} text="Settings">
              <IconButton variant={v} icon={<Icon name="settings" />} aria-label="Settings" />
            </Tooltip>
          ))}
        </div>
        <div className="stage-row">
          {variants.map((v) => <IconButton key={v} variant={v} icon={<Icon name="settings" />} aria-label="Settings" disabled />)}
        </div>
      </div>
      <p>Listed from most to least emphasis. Standard has no container, so it suits colourful surfaces and quiet actions.</p>

      <h2>Toggle</h2>
      <div className="stage">
        <span className="stage-label">Outlined icon when off, filled when on</span>
        <div className="stage-row">
          {variants.map((v) => (
            <Tooltip key={v} text={fav[v] ? 'Remove from favourites' : 'Add to favourites'}>
              <IconButton variant={v} icon={<Icon name="favorite" />} aria-label="Favourite" selected={!!fav[v]} onClick={() => setFav((s) => ({ ...s, [v]: !s[v] }))} />
            </Tooltip>
          ))}
        </div>
        <span className="stage-label" style={{ marginTop: 16 }}>Disabled, unselected and selected</span>
        <div className="stage-row">
          {variants.map((v) => <IconButton key={v} variant={v} icon={<Icon name="favorite" />} aria-label="Favourite" selected={false} disabled />)}
          {variants.map((v) => <IconButton key={v + 's'} variant={v} icon={<Icon name="favorite" />} aria-label="Favourite" selected disabled />)}
        </div>
      </div>
      <p>Only make it a toggle when the action has an on state. A menu or overflow button should stay a default icon button.</p>

      <h2>Shape</h2>
      <div className="stage stage-row">
        {(['round', 'square'] as const).map((shape) => (
          <IconButton
            key={shape}
            variant="tonal"
            size="m"
            shape={shape}
            icon={<Icon name="push_pin" />}
            aria-label={`Pin, ${shape}`}
            selected={!!pinned[shape]}
            onClick={() => setPinned((s) => ({ ...s, [shape]: !s[shape] }))}
          />
        ))}
      </div>
      <p>Pressing squeezes both shapes to the same radius. When selected, round turns square and square turns round.</p>

      <h2>Sizes and widths</h2>
      <div className="stage stage-col">
        {widths.map((w) => (
          <div key={w} className="stage-row">
            <span className="stage-label" style={{ width: 64 }}>{w}</span>
            {sizes.map((s) => <IconButton key={s} variant="tonal" size={s} width={w} icon={<Icon name="edit" />} aria-label={`Edit, ${s}`} />)}
          </div>
        ))}
        <div className="stage-row">
          <span className="stage-label" style={{ width: 64 }}>square</span>
          {sizes.map((s) => <IconButton key={s} variant="filled" size={s} shape="square" icon={<Icon name="edit" />} aria-label={`Edit, ${s}`} />)}
        </div>
        <div className="stage-row">
          <span className="stage-label" style={{ width: 64 }}>outlined</span>
          {sizes.map((s) => <IconButton key={s} variant="outlined" size={s} icon={<Icon name="edit" />} aria-label={`Edit, ${s}`} />)}
        </div>
      </div>
      <p>Heights run 32, 40, 56, 96 and 136dp. Use a bigger or wider button for the main action and keep equal actions the same size. Extra small and small ones keep a 48dp touch target.</p>

      <h2>As a link</h2>
      <div className="stage stage-row">
        <Tooltip text="Open the M3 page">
          <IconButton variant="outlined" href="https://m3.material.io/components/icon-buttons/overview" target="_blank" rel="noreferrer" icon={<Icon name="open_in_new" />} aria-label="Open the M3 page" />
        </Tooltip>
      </div>
    </>
  );
}
