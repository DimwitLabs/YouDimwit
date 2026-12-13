import { useState } from 'react';
import { Chip, ChipSet } from '../../lib/components/chip/Chip';
import { Icon } from '../../lib/components/icon/Icon';

export function ChipsDemo() {
  const [filters, setFilters] = useState(new Set(['Vegetarian']));
  const [people, setPeople] = useState(['Ada', 'Grace', 'Linus']);
  const toggle = (f: string) => setFilters((s) => {
    const n = new Set(s);
    if (n.has(f)) n.delete(f);
    else n.add(f);
    return n;
  });
  return (
    <>
      <p className="lead">Assist, filter, input and suggestion chips, flat or elevated.</p>
      <h2>Assist</h2>
      <div className="stage">
        <ChipSet label="Actions">
          <Chip icon={<Icon name="event" />}>Add to calendar</Chip>
          <Chip icon={<Icon name="directions" />} elevated>Directions</Chip>
          <Chip icon={<Icon name="share" />} disabled>Share</Chip>
        </ChipSet>
      </div>
      <h2>Filter</h2>
      <div className="stage">
        <ChipSet label="Diet">
          {['Vegetarian', 'Vegan', 'Gluten free', 'Nut free'].map((f) => (
            <Chip key={f} variant="filter" selected={filters.has(f)} onClick={() => toggle(f)}>{f}</Chip>
          ))}
          <Chip variant="filter" elevated selected={filters.has('Spicy')} onClick={() => toggle('Spicy')}>Spicy</Chip>
        </ChipSet>
      </div>
      <h2>Input</h2>
      <div className="stage">
        <ChipSet label="Recipients">
          {people.map((p) => (
            <Chip key={p} variant="input" icon={<Icon name="person" />} onRemove={() => setPeople((x) => x.filter((y) => y !== p))}>{p}</Chip>
          ))}
          {people.length === 0 && <Chip onClick={() => setPeople(['Ada', 'Grace', 'Linus'])}>Reset</Chip>}
        </ChipSet>
      </div>
      <h2>Suggestion</h2>
      <div className="stage">
        <ChipSet label="Replies">
          {['Sounds good', 'On my way', 'Can we move it?'].map((s) => <Chip key={s} variant="suggestion">{s}</Chip>)}
        </ChipSet>
      </div>
    </>
  );
}
