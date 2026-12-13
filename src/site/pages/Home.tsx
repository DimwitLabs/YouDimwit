import { Card } from '../../lib/components/card/Card';
import { Icon } from '../../lib/components/icon/Icon';
import { components, foundations } from '../registry';
import { href } from '../router';
import { EntryIndex } from './EntryIndex';

export function Home() {
  const built = components.filter((c) => c.status === 'built');
  return (
    <>
      <p className="lead">
        Material 3 Expressive for the web, rebuilt in React from the spec and the Compose Material 3 tokens. Every page here is built from its own components. Open the theme sheet to change the seed, scheme, contrast, motion or mode.
      </p>
      <div className="home-paths">
        <Card variant="filled" href={href('foundations')} className="home-path home-path-primary">
          <Icon name="palette" size={40} />
          <span className="home-path-title">Foundations</span>
          <span>Colour, type, shape, elevation, motion and interaction states.</span>
        </Card>
        <Card variant="filled" href={href('components')} className="home-path home-path-tertiary">
          <Icon name="widgets" size={40} />
          <span className="home-path-title">Components</span>
          <span>{built.length} components, each with every variant and state live.</span>
        </Card>
      </div>
      <h2>Foundations</h2>
      <EntryIndex entries={foundations} />
    </>
  );
}
