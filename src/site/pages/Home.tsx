import { useState } from 'react';
import { Button } from '../../lib/components/button/Button';
import { Card } from '../../lib/components/card/Card';
import { Chip, ChipSet } from '../../lib/components/chip/Chip';
import { Fab } from '../../lib/components/fab/Fab';
import { LinearProgress } from '../../lib/components/progress/Progress';
import { Slider } from '../../lib/components/slider/Slider';
import { Stat, StatGroup } from '../../lib/components/stat/Stat';
import { Switch } from '../../lib/components/switch/Switch';
import { Timeline } from '../../lib/components/timeline/Timeline';
import changelog from '../../../CHANGELOG.md?raw';
import { Icon } from '../../lib/components/icon/Icon';
import { List, ListGroup } from '../../lib/components/list/List';
import { materialShapeNames, type MaterialShapeName } from '../../lib/shapes';
import { schemeVariants } from '../../lib/tokens/color';
import { components, examplePages as examples, extras, foundations } from '../registry';
import { href, navigate } from '../router';
import { EntryIndex, Scoped } from './EntryIndex';
import { ShapeBadge } from '../../lib/components/shape-badge/ShapeBadge';

const repo = 'https://github.com/DimwitLabs/YouDimwit';

// What is merged but not yet released comes first, then the two latest releases.
export const releases = changelog
  .split(/^## \[/m)
  .slice(1)
  .map((section) => {
    const [, version, date] = section.match(/^([^\]]+)\](?: - (\S+))?/) ?? [];
    return {
      version,
      date: date && new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }),
      // Each heading (Added, Changed, Fixed) with how many entries sit under it.
      counts: section.split(/^### /m).slice(1).map((part): [string, number] => [part.split('\n')[0].trim(), (part.match(/^- /gm) ?? []).length]),
    };
  })
  .filter((r) => r.counts.length)
  .slice(0, 3);

const paths: { to: string; title: string; text: string; hue: number; art: [MaterialShapeName, string][] }[] = [
  { to: 'foundations', title: 'Foundations', text: 'Colour, type, shape, elevation, motion, layout and interaction states.', hue: 0, art: [['flower', 'palette'], ['cookie12Sided', 'match_case'], ['pill', 'animation']] },
  { to: 'components', title: 'Components', text: 'Every variant and state live, each category on a scheme of its own.', hue: 260, art: [['cookie9Sided', 'widgets'], ['clover4Leaf', 'toggle_on'], ['sunny', 'smart_button']] },
  { to: 'examples', title: 'Examples', text: 'Whole patterns built from the kit, each in a resizable preview.', hue: 120, art: [['pentagon', 'auto_awesome_mosaic'], ['slanted', 'dashboard'], ['gem', 'timeline']] },
];

const next: [to: string, icon: string, title: string, text: string][] = [
  [href('get-started'), 'rocket_launch', 'Get started', 'Install the package, wrap your app in a theme, and load the fonts.'],
  [href('agents'), 'robot_2', 'Agents', 'Install the you-dimwit skill with Dimwittery, and have an agent build and audit with the kit.'],
  [repo, 'code', 'GitHub', 'Read the code, report a problem, or follow the releases.'],
];

// Where each chip puts the card's seed on the colour wheel, measured from the site's own.
const heroHues: [label: string, hue: number][] = [
  ['Seed', 0],
  ['Neighbour', 60],
  ['Opposite', 180],
];

function HeroShow() {
  const [level, setLevel] = useState(60);
  const [on, setOn] = useState(true);
  const [hue, setHue] = useState(0);
  return (
    <Scoped hue={hue} className="home-path-scope">
      <div className="home-hero-show">
        <ChipSet label="This card's colour">
          {heroHues.map(([label, h]) => (
            <Chip key={label} variant="filter" selected={hue === h} onClick={() => setHue(h)}>
              {label}
            </Chip>
          ))}
        </ChipSet>
        <Slider aria-label="Progress" value={level} onChange={setLevel} />
        <LinearProgress aria-label="Progress shown" value={level / 100} wavy={on} />
        <div className="home-hero-row">
          <Switch icons checked={on} onChange={(e) => setOn(e.currentTarget.checked)} label="Wavy" />
          <Fab
            icon={<Icon name="shuffle" />}
            label="Shuffle"
            lowered
            onClick={() => {
              setLevel(10 + Math.round(Math.random() * 80));
              setHue(heroHues[(heroHues.findIndex(([, h]) => h === hue) + 1) % heroHues.length][1]);
            }}
          />
        </div>
      </div>
    </Scoped>
  );
}

export function Home() {
  const built = components.filter((c) => c.status === 'built');
  const stats: [value: number, label: string, sub: string, icon: string, to: string][] = [
    [built.length, 'Components', 'Every Material 3 Expressive one', 'widgets', 'components'],
    [extras.length, 'Beyond M3', 'Our own, from the same tokens', 'explore', 'beyond'],
    [examples.length, 'Examples', 'Whole patterns to copy', 'auto_awesome_mosaic', 'examples'],
    [foundations.length, 'Foundations', 'Colour, type, motion and more', 'palette', 'foundations'],
    [materialShapeNames.length, 'Shapes', 'With code to use and morph them', 'interests', 'shape'],
    [schemeVariants.length, 'Colour schemes', 'Each grown from one seed', 'format_color_fill', 'color'],
  ];
  return (
    <>
      <section className="home-hero">
        <div className="home-hero-text">
          <p className="home-hero-lead">Material 3 Expressive for the web, built in React from the spec and Compose Material 3's own tokens.</p>
          <p>This site is made of its own components. The ones on this card's neighbour are live: try them.</p>
          <Button size="l" onClick={() => navigate('get-started')}>
            Get started
          </Button>
        </div>
        <HeroShow />
      </section>
      <div className="home-paths">
        {paths.map((p) => (
          <Scoped key={p.to} hue={p.hue} className="home-path-scope">
            <Card variant="filled" href={href(p.to)} className="home-path">
              <span className="home-path-art" aria-hidden="true">
                {p.art.map(([shape, icon], i) => (
                  <ShapeBadge key={shape} shape={shape} icon={icon} size={i === 0 ? 88 : 64} tone={i === 0 ? 'strong' : 'surface'} />
                ))}
              </span>
              <span className="home-path-title">{p.title}</span>
              <span>{p.text}</span>
            </Card>
          </Scoped>
        ))}
      </div>
      <StatGroup look="tiles" label="What is in the kit" className="home-stats">
        {stats.map(([value, label, sub, icon, to]) => (
          <Stat
            key={label}
            icon={icon}
            value={value}
            sub={sub}
            label={
              <a className="ydw-focus" href={href(to)}>
                {label}
              </a>
            }
          />
        ))}
      </StatGroup>
      <h2>Releases</h2>
      <Card variant="outlined" className="home-releases">
        <Timeline
          steps={releases.map((r) => ({
            state: !r.date ? 'upcoming' : r === releases.find((x) => x.date) ? 'current' : 'done',
            title: r.date ? (
              <>
                <a className="ydw-focus" href={`${repo}/releases/tag/v${r.version}`}>
                  Version {r.version}
                </a>{' '}
                <span className="home-release-date">{r.date}</span>
              </>
            ) : (
              <>
                <a className="ydw-focus" href={`${repo}/blob/main/CHANGELOG.md`}>
                  Coming next
                </a>{' '}
                <span className="home-release-date">Merged, in the next release</span>
              </>
            ),
            note: (
              <span className="home-release-counts">
                {r.counts.map(([name, n]) => (
                  <span key={name}>
                    {name} <b>{n}</b>
                  </span>
                ))}
              </span>
            ),
          }))}
        />
      </Card>
      <h2>Foundations</h2>
      <EntryIndex entries={foundations} shape="cookie12Sided" />
      <h2>Next steps</h2>
      <div className="home-next">
        {next.map(([to, icon, title, text]) => (
          <Card key={title} variant="outlined" href={to} className="home-next-card">
            <Icon name={icon} />
            <span className="home-next-title">{title}</span>
            <span>{text}</span>
          </Card>
        ))}
      </div>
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
