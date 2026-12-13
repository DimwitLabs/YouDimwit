import { Fragment, useState, type CSSProperties } from 'react';
import { IconButton, type IconButtonVariant } from '../../lib/components/icon-button/IconButton';
import type { ButtonSize } from '../../lib/components/button/Button';
import { Icon } from '../../lib/components/icon/Icon';
import { Tooltip } from '../../lib/components/tooltip/Tooltip';
import './iconbuttons.css';

const variants: IconButtonVariant[] = ['filled', 'tonal', 'outlined', 'standard'];
const sizes: ButtonSize[] = ['xs', 's', 'm', 'l', 'xl'];
const widths = ['narrow', 'default', 'wide'] as const;
const sizeNames: Record<ButtonSize, string> = { xs: 'XS · 32', s: 'S · 40', m: 'M · 56', l: 'L · 96', xl: 'XL · 136' };
const title = (v: string) => v[0].toUpperCase() + v.slice(1);
const cols = (n: number) => ({ '--cols': n }) as CSSProperties;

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
        <div className="ib-matrix" style={cols(variants.length)}>
          <span />
          {variants.map((v) => <span key={v}>{title(v)}</span>)}
          <span className="ib-matrix-row">Enabled</span>
          {variants.map((v) => (
            <Tooltip key={v} text="Settings">
              <IconButton variant={v} icon={<Icon name="settings" />} aria-label="Settings" />
            </Tooltip>
          ))}
          <span className="ib-matrix-row">Disabled</span>
          {variants.map((v) => <IconButton key={v} variant={v} icon={<Icon name="settings" />} aria-label="Settings" disabled />)}
        </div>
      </div>
      <p>Listed from most to least emphasis. Standard has no container, so it suits colourful surfaces and quiet actions.</p>

      <h2>Toggle</h2>
      <div className="stage">
        <div className="ib-matrix" style={cols(variants.length)}>
          <span />
          {variants.map((v) => <span key={v}>{title(v)}</span>)}
          <span className="ib-matrix-row">Enabled</span>
          {variants.map((v) => (
            <Tooltip key={v} text={fav[v] ? 'Remove from favourites' : 'Add to favourites'}>
              <IconButton variant={v} icon={<Icon name="favorite" />} aria-label="Favourite" selected={!!fav[v]} onClick={() => setFav((s) => ({ ...s, [v]: !s[v] }))} />
            </Tooltip>
          ))}
          <span className="ib-matrix-row">Disabled, off</span>
          {variants.map((v) => <IconButton key={v} variant={v} icon={<Icon name="favorite" />} aria-label="Favourite" selected={false} disabled />)}
          <span className="ib-matrix-row">Disabled, on</span>
          {variants.map((v) => <IconButton key={v} variant={v} icon={<Icon name="favorite" />} aria-label="Favourite" selected disabled />)}
        </div>
      </div>
      <p>Tap the top row to toggle. Only make it a toggle when the action has an on state. A menu or overflow button should stay a default icon button.</p>

      <h2>Shape</h2>
      <div className="stage ib-cells">
        {(['round', 'square'] as const).map((shape) => (
          <span key={shape} className="ib-cell">
            <IconButton
              variant="tonal"
              size="m"
              shape={shape}
              icon={<Icon name="push_pin" />}
              aria-label={`Pin, ${shape}`}
              selected={!!pinned[shape]}
              onClick={() => setPinned((s) => ({ ...s, [shape]: !s[shape] }))}
            />
            <span className="ydw-type-label-medium">{title(shape)}{pinned[shape] ? ', selected' : ''}</span>
          </span>
        ))}
      </div>
      <p>Pressing squeezes both shapes to the same radius. When selected, round turns square and square turns round.</p>

      <h2>Sizes and widths</h2>
      <div className="stage">
        <div className="ib-matrix" style={cols(sizes.length)}>
          <span />
          {sizes.map((s) => <span key={s}>{sizeNames[s]}</span>)}
          {widths.map((w) => (
            <Fragment key={w}>
              <span className="ib-matrix-row">{title(w)}</span>
              {sizes.map((s) => <IconButton key={s} variant="tonal" size={s} width={w} icon={<Icon name="edit" />} aria-label={`Edit, ${s}, ${w}`} />)}
            </Fragment>
          ))}
          <span className="ib-matrix-row">Square</span>
          {sizes.map((s) => <IconButton key={s} variant="filled" size={s} shape="square" icon={<Icon name="edit" />} aria-label={`Edit, ${s}, square`} />)}
          <span className="ib-matrix-row">Outlined</span>
          {sizes.map((s) => <IconButton key={s} variant="outlined" size={s} icon={<Icon name="edit" />} aria-label={`Edit, ${s}, outlined`} />)}
        </div>
      </div>
      <p>Heights run 32, 40, 56, 96 and 136dp. Use a bigger or wider button for the main action and keep equal actions the same size. Extra small and small ones keep a 48dp touch target.</p>

      <h2>As a link</h2>
      <p>Give it an href and it renders a link, with the same states.</p>
      <div className="stage stage-row">
        <Tooltip text="Open the M3 page">
          <IconButton variant="outlined" href="https://m3.material.io/components/icon-buttons/overview" target="_blank" rel="noreferrer" icon={<Icon name="open_in_new" />} aria-label="Open the M3 page" />
        </Tooltip>
      </div>
    </>
  );
}
