import { useState } from 'react';
import { Chip, ChipAction, ChipSet } from '../../lib/components/chip/Chip';
import { Button } from '../../lib/components/button/Button';
import { Icon } from '../../lib/components/icon/Icon';
import { Menu, MenuItem } from '../../lib/components/menu/Menu';

const initial = (letter: string) => <span aria-hidden="true">{letter}</span>;

export function ChipsDemo() {
  const [filters, setFilters] = useState(new Set(['Vegetarian']));
  const [distance, setDistance] = useState<string | null>(null);
  const [tags, setTags] = useState(['Hiking', 'Coast', 'Weekend']);
  const [people, setPeople] = useState(['Ada', 'Grace', 'Linus']);
  const [picked, setPicked] = useState('Grace');
  const toggle = (f: string) =>
    setFilters((s) => {
      const n = new Set(s);
      if (n.has(f)) n.delete(f);
      else n.add(f);
      return n;
    });
  return (
    <>
      <p className="lead">
        Filter and input chips carry the Expressive shape: 12px corners at rest, fully round when selected, and a squeeze to 8px while pressed.
        Assist and suggestion chips stay baseline; Expressive suggests extra-small buttons in their place.
      </p>

      <h2>Filter</h2>
      <div className="stage">
        <span className="stage-label">Outlined</span>
        <ChipSet label="Diet">
          {['Vegetarian', 'Vegan', 'Gluten free'].map((f) => (
            <Chip key={f} variant="filter" selected={filters.has(f)} onClick={() => toggle(f)}>{f}</Chip>
          ))}
          <Chip variant="filter" icon={<Icon name="local_fire_department" />} selected={filters.has('Spicy')} onClick={() => toggle('Spicy')}>Spicy</Chip>
          <Chip variant="filter" disabled>Halal</Chip>
          <Chip variant="filter" selected disabled>Open now</Chip>
        </ChipSet>
        <span className="stage-label" style={{ marginTop: 20 }}>Elevated, for chips over images or busy backgrounds</span>
        <ChipSet label="Diet, elevated">
          {['Dairy free', 'Nut free'].map((f) => (
            <Chip key={f} variant="filter" elevated selected={filters.has(f)} onClick={() => toggle(f)}>{f}</Chip>
          ))}
          <Chip variant="filter" elevated disabled>Kosher</Chip>
        </ChipSet>
        <span className="stage-label" style={{ marginTop: 20 }}>Two targets: the label toggles, the arrow opens more options</span>
        <ChipSet label="Distance">
          <Menu
            aria-label="Distance"
            trigger={(p) => (
              <Chip
                variant="filter"
                selected={distance !== null}
                onClick={() => setDistance(distance ? null : '5 km')}
                action={<ChipAction {...p} icon="arrow_drop_down" aria-label="Choose a distance" />}
              >
                {distance ? `Within ${distance}` : 'Distance'}
              </Chip>
            )}
          >
            {['1 km', '5 km', '20 km'].map((d) => (
              <MenuItem key={d} label={`Within ${d}`} selected={distance === d} single onSelect={() => setDistance(d)} />
            ))}
          </Menu>
        </ChipSet>
      </div>

      <h2>Input</h2>
      <div className="stage">
        <span className="stage-label">Default, with a remove target</span>
        <ChipSet label="Tags">
          {tags.map((t) => (
            <Chip key={t} variant="input" icon={<Icon name="sell" />} onRemove={() => setTags((x) => x.filter((y) => y !== t))}>{t}</Chip>
          ))}
          <Chip variant="input" onRemove={() => {}} disabled>Archived</Chip>
          {tags.length < 3 && <Chip variant="input" icon={<Icon name="undo" />} onClick={() => setTags(['Hiking', 'Coast', 'Weekend'])}>Restore</Chip>}
        </ChipSet>
        <span className="stage-label" style={{ marginTop: 20 }}>Avatar: people chips are fully round. Tap one to select it</span>
        <ChipSet label="Recipients">
          {people.map((p) => (
            <Chip
              key={p}
              variant="input"
              avatar={initial(p[0])}
              selected={picked === p}
              onClick={() => setPicked(p)}
              onRemove={() => setPeople((x) => x.filter((y) => y !== p))}
            >
              {p}
            </Chip>
          ))}
          {people.length < 3 && <Chip variant="input" icon={<Icon name="undo" />} onClick={() => setPeople(['Ada', 'Grace', 'Linus'])}>Restore</Chip>}
        </ChipSet>
      </div>

      <h2>Baseline: assist and suggestion</h2>
      <div className="stage">
        <span className="stage-label">Assist, outlined and elevated</span>
        <ChipSet label="Actions">
          <Chip icon={<Icon name="event" />}>Add to calendar</Chip>
          <Chip icon={<Icon name="directions" />} elevated>Directions</Chip>
          <Chip icon={<Icon name="share" />} disabled>Share</Chip>
        </ChipSet>
        <span className="stage-label" style={{ marginTop: 20 }}>Suggestion, outlined and elevated</span>
        <ChipSet label="Replies">
          <Chip variant="suggestion">Sounds good</Chip>
          <Chip variant="suggestion" elevated>On my way</Chip>
          <Chip variant="suggestion" disabled>Running late</Chip>
        </ChipSet>
        <span className="stage-label" style={{ marginTop: 20 }}>The Expressive replacement: square extra-small buttons</span>
        <div className="stage-row" style={{ gap: 8 }}>
          <Button size="xs" shape="square" variant="outlined" icon={<Icon name="event" />}>Add to calendar</Button>
          <Button size="xs" shape="square" variant="elevated" icon={<Icon name="directions" />}>Directions</Button>
          <Button size="xs" shape="square" variant="outlined">Sounds good</Button>
        </div>
      </div>
    </>
  );
}
