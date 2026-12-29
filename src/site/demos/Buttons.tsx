import { DangerButtons, LinkButtons } from './Options';
import { useState } from 'react';
import { Button, type ButtonSize, type ButtonVariant } from '../../lib/components/button/Button';
import { Icon } from '../../lib/components/icon/Icon';

const variants: ButtonVariant[] = ['elevated', 'filled', 'tonal', 'outlined', 'text'];
const toggles = variants.filter((v) => v !== 'text');
const sizes: ButtonSize[] = ['xs', 's', 'm', 'l', 'xl'];
const sizeNames: Record<ButtonSize, string> = { xs: 'Extra small · 32', s: 'Small · 40', m: 'Medium · 56', l: 'Large · 96', xl: 'Extra large · 136' };
const title = (v: string) => v[0].toUpperCase() + v.slice(1);

export function ButtonsDemo() {
  const [on, setOn] = useState<Record<string, boolean>>({ tonal: true });
  const [square, setSquare] = useState(false);
  const flip = (k: string) => setOn((s) => ({ ...s, [k]: !s[k] }));
  return (
    <>
      <p className="lead">
        Five colour styles, from shadowed to bare, in five sizes and two shapes. Any of them except text can also be a toggle. Press one and watch its
        corners tighten.
      </p>

      <h2>Colour styles</h2>
      <div className="stage">
        <div className="stage-row">
          {variants.map((v) => <Button key={v} variant={v}>{title(v)}</Button>)}
        </div>
        <div className="stage-row">
          {variants.map((v) => <Button key={v} variant={v} icon={<Icon name="add" />}>Add item</Button>)}
        </div>
        <div className="stage-row">
          {variants.map((v) => <Button key={v} variant={v} disabled>Disabled</Button>)}
        </div>
      </div>
      <p>Filled is for the one action that finishes a flow. Tonal sits a step below it, outlined suits secondary actions, and text is for the quietest ones, such as in dialogs and cards. Keep elevated for buttons that need lifting off a busy background.</p>

      <h2>Toggle</h2>
      <div className="stage">
        <span className="stage-label">Tap to switch; selected buttons turn square and fill their icon</span>
        <div className="stage-row">
          {toggles.map((v) => (
            <Button key={v} variant={v} icon={<Icon name="bookmark" />} selected={!!on[v]} onClick={() => flip(v)}>
              {on[v] ? 'Saved' : 'Save'}
            </Button>
          ))}
        </div>
        <span className="stage-label" style={{ marginTop: 24 }}>Disabled, unselected and selected</span>
        <div className="stage-row">
          {toggles.map((v) => <Button key={v} variant={v} icon={<Icon name="bookmark" />} selected={false} disabled>Save</Button>)}
          {toggles.map((v) => <Button key={v + 's'} variant={v} icon={<Icon name="bookmark" />} selected disabled>Saved</Button>)}
        </div>
      </div>
      <p>There is no text toggle. Keep both labels about the same length so the button does not jump in width.</p>

      <h2>Shape</h2>
      <div className="stage">
        <div className="stage-row">
          <Button variant="filled">Round</Button>
          <Button variant="filled" shape="square">Square</Button>
          <Button variant="tonal" shape="square" icon={<Icon name="star" />} selected={square} onClick={() => setSquare((s) => !s)}>
            Star
          </Button>
        </div>
      </div>
      <p>Round and square share one pressed shape. A square toggle goes round when selected, the reverse of a round one.</p>

      <h2>Sizes</h2>
      <div className="stage stage-col" style={{ gap: 24 }}>
        {sizes.map((s) => (
          <div key={s}>
            <span className="stage-label">{sizeNames[s]}</span>
            <div className="stage-row">
              <Button size={s} icon={<Icon name="send" />}>Send</Button>
              <Button size={s} variant="tonal" shape="square">Square</Button>
              <Button size={s} variant="outlined" icon={<Icon name="favorite" />} selected={!!on[s]} onClick={() => flip(s)}>Like</Button>
            </div>
          </div>
        ))}
      </div>
      <p>Icons grow from 20 to 40dp and the label from label large to headline large as the size steps up. Extra small and small buttons still get a 48dp touch target around them.</p>

      <h2>Not recommended</h2>
      <p>Small buttons used to have 24dp side padding. Expressive moves them to 16dp to line up with the other sizes, and that is the only padding offered here.</p>
      <LinkButtons />
      <DangerButtons />
    </>
  );
}
