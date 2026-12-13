import { useState } from 'react';
import { Fab, type FabColor, type FabSize } from '../../lib/components/fab/Fab';
import { Switch } from '../../lib/components/switch/Switch';
import { Icon } from '../../lib/components/icon/Icon';

const colors: FabColor[] = ['primary-container', 'secondary-container', 'tertiary-container', 'primary', 'secondary', 'tertiary'];
const sizes: FabSize[] = ['s', 'm', 'l'];

export function FabDemo() {
  return (
    <>
      <p className="lead">The screen's primary action. Three sizes, six colour sets.</p>
      <h2>Sizes</h2>
      <div className="stage stage-row">
        {sizes.map((s) => <Fab key={s} size={s} icon={<Icon name="edit" />} aria-label={`Compose, size ${s}`} />)}
      </div>
      <h2>Colours</h2>
      <div className="stage stage-row">
        {colors.map((c) => <Fab key={c} color={c} icon={<Icon name="add" />} aria-label={`Add, ${c}`} />)}
      </div>
    </>
  );
}

export function ExtendedFabDemo() {
  const [expanded, setExpanded] = useState(true);
  return (
    <>
      <p className="lead">A FAB with a label. It collapses to an icon on a spatial spring, for example while the page scrolls.</p>
      <div className="stage stage-col">
        <Switch label="Expanded" checked={expanded} onChange={(e) => setExpanded(e.target.checked)} />
        {sizes.map((s) => <div key={s}><Fab size={s} icon={<Icon name="edit" />} label="Compose" expanded={expanded} /></div>)}
      </div>
      <h2>Colours</h2>
      <div className="stage stage-row">
        {colors.map((c) => <Fab key={c} color={c} icon={<Icon name="navigation" />} label="Navigate" />)}
      </div>
    </>
  );
}
