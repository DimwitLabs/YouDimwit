import { Card } from '../../lib/components/card/Card';
import { Icon } from '../../lib/components/icon/Icon';
import { materialShapeNames } from '../../lib/shapes';
import { schemeVariants } from '../../lib/tokens/color';
import { components, foundations } from '../registry';
import { href } from '../router';
import { EntryIndex, Scoped } from './EntryIndex';
import { ShapeBadge } from '../../lib/components/shape-badge/ShapeBadge';

export function Home() {
  const built = components.filter((c) => c.status === 'built');
  const counts: [number, string][] = [
    [built.length, 'components'],
    [foundations.length, 'foundations'],
    [materialShapeNames.length, 'shapes'],
    [schemeVariants.length, 'scheme variants'],
  ];
  return (
    <>
      <p className="lead">
        Material 3 Expressive for the web, built in React from the spec and Compose Material 3's own tokens. This site is made of its own components.
      </p>
      <div className="home-paths">
        <Scoped hue={0} className="home-path-scope">
          <Card variant="filled" href={href('foundations')} className="home-path">
            <span className="home-path-top">
              <ShapeBadge shape="flower" icon="palette" size={72} tone="strong" />
              <Icon name="arrow_forward" />
            </span>
            <span className="home-path-title">Foundations</span>
            <span>Colour, type, shape, elevation, motion, layout and interaction states.</span>
          </Card>
        </Scoped>
        <Scoped hue={260} className="home-path-scope">
          <Card variant="filled" href={href('components')} className="home-path">
            <span className="home-path-top">
              <ShapeBadge shape="cookie9Sided" icon="widgets" size={72} tone="strong" />
              <Icon name="arrow_forward" />
            </span>
            <span className="home-path-title">Components</span>
            <span>Every variant and state live, each category on a scheme of its own.</span>
          </Card>
        </Scoped>
      </div>
      <dl className="home-counts">
        {counts.map(([n, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{n}</dd>
          </div>
        ))}
      </dl>
      <h2>Foundations</h2>
      <EntryIndex entries={foundations} shape="cookie12Sided" />
    </>
  );
}
