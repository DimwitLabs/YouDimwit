import { useState } from 'react';
import { SentenceFilter, FilterToken } from '../../lib/components/sentence-filter/SentenceFilter';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Icon } from '../../lib/components/icon/Icon';
import { Button } from '../../lib/components/button/Button';
import { ButtonGroup } from '../../lib/components/button-group/ButtonGroup';
import { List, ListItem } from '../../lib/components/list/List';
import { TextField } from '../../lib/components/text-field/TextField';
import { DatePicker } from '../../lib/components/date-picker/DatePicker';
import { useSnackbar } from '../../lib/components/snackbar/Snackbar';
import './sentence-filter.css';

const cities = ['Amsterdam', 'Barcelona', 'Berlin', 'Dublin', 'Edinburgh', 'Lisbon', 'London', 'Madrid', 'Paris', 'Prague', 'Rome', 'Vienna'];
const classes = ['Economy', 'Premium', 'Business', 'First'] as const;
const travellers = [
  ['adults', 'Adults', '12 and over'],
  ['children', 'Children', '2 to 11'],
  ['infants', 'Infants', 'Under 2, on a lap'],
] as const;
type Party = Record<(typeof travellers)[number][0], number>;

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const day = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });

function Counter({ label, note, value, min = 0, max = 9, onChange }: { label: string; note?: string; value: number; min?: number; max?: number; onChange(n: number): void }) {
  return (
    <div className="sf-counter">
      <span className="sf-counter-text">
        <span>{label}</span>
        {note && <span className="sf-muted">{note}</span>}
      </span>
      <IconButton variant="outlined" size="xs" icon={<Icon name="remove" />} aria-label={`Fewer ${label.toLowerCase()}`} disabled={value <= min} onClick={() => onChange(value - 1)} />
      <span className="sf-count" aria-live="polite">{value}</span>
      <IconButton variant="outlined" size="xs" icon={<Icon name="add" />} aria-label={`More ${label.toLowerCase()}`} disabled={value >= max} onClick={() => onChange(value + 1)} />
    </div>
  );
}

function CityPicker({ label, value, onChange, exclude }: { label: string; value: string | null; onChange(c: string): void; exclude?: string | null }) {
  const [query, setQuery] = useState('');
  const shown = cities.filter((c) => c !== exclude && c.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <>
      <TextField label={label} variant="outlined" value={query} onChange={(e) => setQuery(e.target.value)} leading={<Icon name="search" />} />
      <List aria-label={label} className="sf-list">
        {shown.map((c) => (
          <ListItem key={c} headline={c} leading={<Icon name="location_city" />} selected={c === value} onClick={() => onChange(c)} />
        ))}
      </List>
      {!shown.length && <p className="sf-muted sf-none">No city matches “{query}”</p>}
    </>
  );
}

const startParty: Party = { adults: 1, children: 0, infants: 0 };

function FlightSearch() {
  const show = useSnackbar();
  const [party, setParty] = useState<Party>(startParty);
  const [from, setFrom] = useState<string | null>('London');
  const [to, setTo] = useState<string | null>(null);
  const [date, setDate] = useState<Date | null>(null);
  const [cabin, setCabin] = useState<(typeof classes)[number]>('Economy');
  const [bags, setBags] = useState(0);

  const who = [plural(party.adults, 'adult', 'adults'), party.children && plural(party.children, 'child', 'children'), party.infants && plural(party.infants, 'infant', 'infants')].filter(Boolean).join(', ');
  const reset = () => {
    setParty(startParty);
    setFrom('London');
    setTo(null);
    setDate(null);
    setCabin('Economy');
    setBags(0);
  };

  return (
    <SentenceFilter
      label="Flight search"
      applyLabel="Find flights"
      onReset={reset}
      onApply={() => show(to && date ? `Finding ${cabin.toLowerCase()} flights to ${to} on ${day.format(date)}` : 'Pick where and when you are flying first')}
    >
      Find flights for{' '}
      <FilterToken label="Travellers" value={who} placeholder="travellers">
        {travellers.map(([key, label, note]) => (
          <Counter key={key} label={label} note={note} value={party[key]} min={key === 'adults' ? 1 : 0} onChange={(n) => setParty({ ...party, [key]: n })} />
        ))}
      </FilterToken>{' '}
      from{' '}
      <FilterToken label="From" value={from ?? undefined} placeholder="anywhere">
        <CityPicker label="Flying from" value={from} onChange={setFrom} exclude={to} />
      </FilterToken>{' '}
      to{' '}
      <FilterToken label="To" value={to ?? undefined} placeholder="somewhere">
        <CityPicker label="Flying to" value={to} onChange={setTo} exclude={from} />
      </FilterToken>{' '}
      on{' '}
      <FilterToken label="Date" value={date ? day.format(date) : undefined} placeholder="any day">
        <DatePicker value={date} onChange={setDate} min={new Date()} />
      </FilterToken>{' '}
      in{' '}
      <FilterToken label="Cabin" value={cabin}>
        <ButtonGroup connected aria-label="Cabin">
          {classes.map((c) => (
            <Button key={c} variant="tonal" size="s" selected={cabin === c} onClick={() => setCabin(c)}>
              {c}
            </Button>
          ))}
        </ButtonGroup>
      </FilterToken>{' '}
      with{' '}
      <FilterToken label="Checked bags" value={bags ? plural(bags, 'checked bag', 'checked bags') : 'hand luggage only'}>
        <Counter label="Checked bags" note="23 kg each" value={bags} max={4} onChange={setBags} />
      </FilterToken>
      .
    </SentenceFilter>
  );
}

export function SentenceFilterDemo() {
  return (
    <>
      <p className="lead">
        A filter written as one sentence. Fixed words carry the meaning; each underlined part is a token that opens
        its own editor, built from the library's lists, calendars, counters and button groups. Choose something and the sentence rewrites itself.
      </p>
      <h2>Search: build the question</h2>
      <div className="stage stage-plain">
        <FlightSearch />
      </div>
    </>
  );
}
