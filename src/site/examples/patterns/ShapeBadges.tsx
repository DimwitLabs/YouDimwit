import { ShapeBadge } from '../../../lib/components/shape-badge/ShapeBadge';
import type { MaterialShapeName } from '../../../lib/shapes';
import { ExamplePage } from '../Frame';
import { href } from '../../router';

const people: { name: string; role: string; monogram: string; shape: MaterialShapeName }[] = [
  { name: 'Ada Byrne', role: 'Design lead', monogram: 'AB', shape: 'cookie9Sided' },
  { name: 'Kofi Mensah', role: 'Engineering', monogram: 'KM', shape: 'sunny' },
  { name: 'Lin Wei', role: 'Research', monogram: 'LW', shape: 'clover4Leaf' },
  { name: 'Sara Ortiz', role: 'Support', monogram: 'SO', shape: 'flower' },
];

const tones = [
  { tone: 'container', shape: 'puffy', icon: 'inventory_2' },
  { tone: 'strong', shape: 'burst', icon: 'bolt' },
  { tone: 'surface', shape: 'pentagon', icon: 'eco' },
] as const;

export function ShapeBadgesDemo() {
  return (
    <>
      <ul className="ex-people">
        {people.map((p) => (
          <li key={p.name}>
            <ShapeBadge shape={p.shape} monogram={p.monogram} size={56} />
            <span>
              <span className="ex-person-name">{p.name}</span>
              <span className="ex-person-role">{p.role}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className="ex-tones">
        {tones.map((t) => (
          <div key={t.tone} className={`ex-tone ex-tone-${t.tone}`}>
            <ShapeBadge shape={t.shape} icon={t.icon} size={64} tone={t.tone} />
            <code>{t.tone}</code>
          </div>
        ))}
      </div>
    </>
  );
}

export function ShapeBadgesPage() {
  return (
    <ExamplePage
      title="Team"
      intro="An icon or a monogram set on one of the Expressive shapes. It marks people, places and categories more warmly than a plain circle, and different shapes keep neighbours apart."
      steps={[
        <>Pick a <code>shape</code> from the library's <a href={href('shape')}>shape set</a> and give the badge either an <code>icon</code> or a one- or two-letter <code>monogram</code>.</>,
        <>Choose a <code>tone</code>: <code>container</code> for ordinary surfaces, <code>strong</code> to draw the eye, <code>surface</code> on a tinted card.</>,
        <>Badges are decorative by default. Pass <code>label</code> when the badge stands alone and has to be announced.</>,
      ]}
      code={`
import { ShapeBadge } from './lib/components/shape-badge/ShapeBadge';

<ShapeBadge shape="sunny" monogram="KM" size={56} />
<ShapeBadge shape="burst" icon="bolt" tone="strong" label="Priority" />
`}
    >
      <ShapeBadgesDemo />
    </ExamplePage>
  );
}
