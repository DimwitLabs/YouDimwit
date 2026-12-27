import { Card } from '../../lib/components/card/Card';
import { Icon } from '../../lib/components/icon/Icon';
import { List, ListGroup } from '../../lib/components/list/List';
import { materialShapeNames } from '../../lib/shapes';
import { schemeVariants } from '../../lib/tokens/color';
import { components, foundations } from '../registry';
import { href } from '../router';
import { EntryIndex, Scoped } from './EntryIndex';
import { Usage } from '../CodeBlocks';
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
      <h2>With a coding agent</h2>
      <p>
        The kit comes with a skill, <code>you-dimwit</code>, that teaches a coding agent to build with these components and to audit an app against them: find the hand-built UI, swap it for the kit, move the motion onto springs. <a href="https://dimwit.me/dimwittery">Dimwittery</a>, Dimwit's plugin of skills, installs it for you and keeps it up to date.
      </p>
      <Usage heading={null} snippets={[{ code: '/plugin marketplace add DimwitLabs/Dimwittery\n/plugin install dimwittery@dimwittery' }]} />
      <p>
        <a href={href('agents')}>Agents</a> has the four audit levels and how to add the skill to any other agent.
      </p>
      {/* Mirrors the notes in AI-DECLARATION.md: change both together. */}
      <Card variant="outlined" className="home-made">
        <List aria-label="How it was made">
          <ListGroup headline="How it was made" supporting="AI-DECLARATION: copilot" leading={<Icon name="handshake" />}>
            <li>I decided what the kit should be, what goes in it and how it should look. An AI agent wrote the code, tests and docs from those decisions.</li>
            <li>Nothing here was right the first time. It took many hours of looking at each page, getting annoyed at a border, a focus ring or a gap, and sending it back until it stopped bothering me.</li>
            <li>
              It exists because I love Material You. <a href="https://ebenezer.dimwit.me">Ebenezer</a> and <a href="https://parcourse.study">Parcourse</a> each had their own take on it, and this kit grew out of them as the one version both, and other Dimwit apps, will rely on.
            </li>
            <li>
              Declared as copilot under <a href="https://ai-declaration.md">AI-DECLARATION.md</a>.
            </li>
          </ListGroup>
        </List>
      </Card>
    </>
  );
}
