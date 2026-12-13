import { useRef, useState } from 'react';
import { Fab, type FabColor, type FabSize } from '../../lib/components/fab/Fab';
import { Switch } from '../../lib/components/switch/Switch';
import { Icon } from '../../lib/components/icon/Icon';
import { Tooltip } from '../../lib/components/tooltip/Tooltip';

const colors: FabColor[] = ['primary-container', 'secondary-container', 'tertiary-container', 'primary', 'secondary', 'tertiary'];
const sizes: FabSize[] = ['s', 'm', 'l'];
const fabNames: Record<FabSize, string> = { xs: 'Small FAB', s: 'FAB', m: 'Medium FAB', l: 'Large FAB' };
const colorName = (c: string) => c[0].toUpperCase() + c.slice(1).replace('-', ' ');

export function FabDemo() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <p className="lead">The single most important action on a screen, floating above the content. Three sizes and six colour sets; hover one for its tooltip.</p>

      <h2>Sizes</h2>
      <div className="stage stage-row" style={{ alignItems: 'flex-end' }}>
        {sizes.map((s) => (
          <Tooltip key={s} text={`Compose (${fabNames[s]})`}>
            <Fab size={s} icon={<Icon name="edit" />} aria-label="Compose" />
          </Tooltip>
        ))}
      </div>
      <p>The medium FAB fits most layouts. The 56dp FAB suits compact windows with other actions nearby; the large one suits wide windows where the action should stand out.</p>

      <h2>Colour sets</h2>
      <div className="stage stage-row">
        {colors.map((c) => (
          <Tooltip key={c} text={colorName(c)}>
            <Fab color={c} icon={<Icon name="add" />} aria-label={`Add, ${colorName(c)}`} />
          </Tooltip>
        ))}
      </div>
      <p>Primary container is the default. Whatever the set, the hover and press layer takes the icon's colour.</p>

      <h2>Appearing</h2>
      <div className="stage stage-col">
        <Switch label="Show FAB" checked={shown} onChange={(e) => setShown(e.target.checked)} />
        <div style={{ height: 80, display: 'flex', alignItems: 'center' }}>
          <Fab size="m" icon={<Icon name="add" />} aria-label="New note" hidden={!shown} />
        </div>
      </div>
      <p>A FAB grows out of its centre when it arrives and shrinks away when it leaves, for example between tabs.</p>

      <h2>Lowered</h2>
      <div className="stage stage-row">
        <Fab lowered icon={<Icon name="add" />} aria-label="Add, lowered" />
        <Fab lowered color="secondary-container" icon={<Icon name="mic" />} aria-label="Dictate, lowered" />
      </div>
      <p>Without its shadow, for a FAB that sits on a surface such as a toolbar.</p>

      <h2>Not recommended</h2>
      <div className="stage stage-row">
        <Fab size="xs" icon={<Icon name="edit" />} aria-label="Compose, small FAB" />
        <Fab color="surface" icon={<Icon name="edit" />} aria-label="Compose, surface FAB" />
      </div>
      <p>The 40dp small FAB and the surface colour set are kept for older layouts only. Use a FAB or medium FAB, and one of the six sets above.</p>
    </>
  );
}

export function ExtendedFabDemo() {
  const [expanded, setExpanded] = useState(true);
  const [scrolledOpen, setScrolledOpen] = useState(true);
  const lastTop = useRef(0);
  return (
    <>
      <p className="lead">A FAB with a label, for when the icon alone would leave people guessing. Three sizes, each with its own type style.</p>

      <h2>Sizes</h2>
      <div className="stage stage-col" style={{ alignItems: 'flex-start' }}>
        <Switch label="Expanded" checked={expanded} onChange={(e) => setExpanded(e.target.checked)} />
        {sizes.map((s) => <Fab key={s} size={s} icon={<Icon name="edit" />} label="Compose" expanded={expanded} />)}
      </div>
      <p>Collapsing keeps the label as the accessible name, so the icon-only form still reads the same to a screen reader.</p>

      <h2>Collapse on scroll</h2>
      <div className="stage" style={{ padding: 0, position: 'relative', overflow: 'hidden' }}>
        <div
          style={{ height: 260, overflow: 'auto', padding: 24 }}
          onScroll={(e) => {
            const top = e.currentTarget.scrollTop;
            if (Math.abs(top - lastTop.current) < 8) return;
            setScrolledOpen(top < lastTop.current || top === 0);
            lastTop.current = top;
          }}
        >
          {Array.from({ length: 16 }, (_, i) => <p key={i}>Message {i + 1}: scroll down to tuck the FAB away, back up to bring its label back.</p>)}
        </div>
        <Fab size="m" icon={<Icon name="edit" />} label="Compose" expanded={scrolledOpen} style={{ position: 'absolute', insetInlineEnd: 16, insetBlockEnd: 16 }} />
      </div>

      <h2>Without an icon</h2>
      <div className="stage stage-row">
        <Fab label="Check out" />
        <Fab size="m" color="tertiary-container" label="Check out" />
      </div>
      <p>The icon is optional, the label is not.</p>

      <h2>Colour sets</h2>
      <div className="stage stage-row">
        {colors.map((c) => <Fab key={c} color={c} icon={<Icon name="navigation" />} label={colorName(c)} />)}
      </div>

      <h2>Not recommended</h2>
      <div className="stage stage-row">
        <Fab color="surface" icon={<Icon name="navigation" />} label="Surface" />
      </div>
      <p>Surface colours are kept for older layouts only. The old 56dp extended FAB with label-large text is replaced by the small size above, which uses title medium.</p>
    </>
  );
}
