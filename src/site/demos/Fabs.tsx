import { Fab, type FabColor, type FabSize } from '../../lib/components/fab/Fab';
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
