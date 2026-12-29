import { useState } from 'react';
import { ChoiceCard } from '../../../lib/components/choice-card/ChoiceCard';
import { ShapeBadge } from '../../../lib/components/shape-badge/ShapeBadge';
import { Button } from '../../../lib/components/button/Button';
import { useSnackbar } from '../../../lib/components/snackbar/Snackbar';
import type { MaterialShapeName } from '../../../lib/shapes';
import { ExamplePage } from '../Frame';
import { ChoiceTiles } from '../../demos/Options';
import { ToggleCards } from '../../demos/MoreOptions';
import { href } from '../../router';

const plans: { id: string; monogram: string; title: string; note: string; shape: MaterialShapeName }[] = [
  { id: 'personal', monogram: 'P', title: 'Personal', note: 'One person, 50 GB, every app', shape: 'cookie6Sided' },
  { id: 'family', monogram: 'F', title: 'Family', note: 'Up to six people, 2 TB shared', shape: 'flower' },
  { id: 'team', monogram: 'T', title: 'Team', note: 'Shared drives and admin controls', shape: 'sunny' },
];

export function ChoiceCardsDemo() {
  const [plan, setPlan] = useState('family');
  const show = useSnackbar();
  return (
    <>
      <h3 className="ex-question">Choose a plan</h3>
      <div className="ex-choices" role="radiogroup" aria-label="Plan">
        {plans.map((p) => (
          <ChoiceCard
            key={p.id}
            leading={<ShapeBadge shape={p.shape} monogram={p.monogram} size={56} />}
            title={p.title}
            note={p.note}
            name="plan"
            selected={plan === p.id}
            onSelect={() => setPlan(p.id)}
          />
        ))}
      </div>
      <div className="ex-row-actions ex-row-actions-end">
        <Button variant="text">Compare plans</Button>
        <Button onClick={() => show(`${plans.find((p) => p.id === plan)!.title} plan chosen`)}>Continue</Button>
      </div>
      <ChoiceTiles />
      <ToggleCards />
    </>
  );
}

export function ChoiceCardsPage() {
  return (
    <ExamplePage
      title="Plan picker"
      intro="A few large options, each a whole card you can press. They work as a single choice, or, with an arrow, as a set of next steps."
      steps={[
        <><code>ChoiceCard</code> is an outlined <a href={href('cards')}>Card</a> laid out as a row: a <code>leading</code> slot, a title and a note, and a trailing icon.</>,
        <>Give it a <code>name</code> and it becomes a real radio button: cards sharing the name form one group, arrow keys move the choice, and the chosen card fills, tightens its corners on a spring and shows a check. Leave the name out and give an <code>href</code> for a link with an arrow.</>,
        <><code>layout="stacked"</code> puts the icon above a centred label, <code>mark="checkbox"</code> lets several be picked, and <code>{'stroke={false}'}</code> tells cards apart by fill alone. A <code>ChoiceGroup</code> keeps them in equal columns, and <code>columns</code> can differ by window width.</>,
        <>Without a <code>name</code>, <code>pressed</code> makes a card a toggle, <code>trailing</code> puts a count or a Tag at its end, and <code>look="add"</code> draws the dashed card for something new.</>,
        <>Put a monogram <a href={href('example-shape-badges')}>ShapeBadge</a> in <code>leading</code>, and finish with a <a href={href('buttons')}>Button</a> that acts on the choice.</>,
      ]}
      code={`
import { ChoiceCard } from './lib/components/choice-card/ChoiceCard';
import { ShapeBadge } from './lib/components/shape-badge/ShapeBadge';

<ChoiceCard
  leading={<ShapeBadge shape="flower" monogram="F" size={56} />}
  title="Family"
  note="Up to six people, 2 TB shared"
  name="plan"
  selected={plan === 'family'}
  onSelect={() => setPlan('family')}
/>
`}
    >
      <ChoiceCardsDemo />
    </ExamplePage>
  );
}
