import { useMemo, useState } from 'react';
import { SentenceFilter, FilterToken } from '../../lib/components/sentence-filter/SentenceFilter';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Icon } from '../../lib/components/icon/Icon';
import { Button } from '../../lib/components/button/Button';
import { ButtonGroup } from '../../lib/components/button-group/ButtonGroup';
import { List, ListItem } from '../../lib/components/list/List';
import { TextField } from '../../lib/components/text-field/TextField';
import { Checkbox } from '../../lib/components/checkbox/Checkbox';
import { DatePicker } from '../../lib/components/date-picker/DatePicker';
import { DataTable, type Column } from '../../lib/components/data-table/DataTable';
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

interface Order {
  id: string;
  customer: string;
  status: 'Waiting' | 'Packed' | 'Shipped' | 'Returned';
  total: number;
  days: number;
}

const orders: Order[] = [
  { id: 'A-1041', customer: 'Priya N.', status: 'Shipped', total: 38, days: 2 },
  { id: 'A-1042', customer: 'Tom B.', status: 'Packed', total: 64.5, days: 4 },
  { id: 'A-1043', customer: 'Ana R.', status: 'Waiting', total: 42, days: 6 },
  { id: 'A-1044', customer: 'Lee K.', status: 'Shipped', total: 21.75, days: 11 },
  { id: 'A-1045', customer: 'Sam O.', status: 'Returned', total: 30, days: 19 },
  { id: 'A-1046', customer: 'Mia D.', status: 'Packed', total: 89, days: 26 },
  { id: 'A-1047', customer: 'Joe P.', status: 'Shipped', total: 27.4, days: 41 },
  { id: 'A-1048', customer: 'Ines M.', status: 'Waiting', total: 112, days: 58 },
];
const statuses = ['Waiting', 'Packed', 'Shipped', 'Returned'] as const;
const periods = [
  [7, 'the last week'],
  [30, 'the last 30 days'],
  [90, 'the last three months'],
] as const;
const money = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });

const orderColumns: Column<Order>[] = [
  { key: 'id', header: 'Order', sortBy: (o) => o.id },
  { key: 'customer', header: 'Customer', sortBy: (o) => o.customer },
  { key: 'status', header: 'Status', sortBy: (o) => o.status },
  { key: 'days', header: 'Placed', numeric: true, sortBy: (o) => o.days, cell: (o) => `${o.days} days ago` },
  { key: 'total', header: 'Total', numeric: true, sortBy: (o) => o.total, cell: (o) => money.format(o.total) },
];

const words = (list: readonly string[]) => (list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} or ${list[list.length - 1]}`);

function OrderFilter() {
  const [picked, setPicked] = useState<Set<string>>(new Set(['Packed', 'Shipped']));
  const [period, setPeriod] = useState<number>(30);
  const [over, setOver] = useState(0);
  const rows = useMemo(() => orders.filter((o) => (!picked.size || picked.has(o.status)) && o.days <= period && o.total >= over), [picked, period, over]);
  const toggle = (s: string) => {
    const next = new Set(picked);
    if (next.has(s)) next.delete(s);
    else next.add(s);
    setPicked(next);
  };
  const chosen = statuses.filter((s) => picked.has(s)).map((s) => s.toLowerCase());
  return (
    <>
      <SentenceFilter
        label="Order filter"
        onReset={() => {
          setPicked(new Set());
          setPeriod(30);
          setOver(0);
        }}
      >
        Show orders that are{' '}
        <FilterToken label="Status" value={chosen.length ? words(chosen) : undefined} placeholder="in any state">
          <div className="sf-checks">
            {statuses.map((s) => (
              <Checkbox key={s} label={s} checked={picked.has(s)} onChange={() => toggle(s)} />
            ))}
          </div>
        </FilterToken>
        , placed in{' '}
        <FilterToken label="Placed" value={periods.find(([d]) => d === period)![1]}>
          <List aria-label="Placed">
            {periods.map(([d, text]) => (
              <ListItem key={d} headline={text} selected={period === d} onClick={() => setPeriod(d)} />
            ))}
          </List>
        </FilterToken>
        , worth{' '}
        <FilterToken label="Worth" value={over ? `${money.format(over)} or more` : undefined} placeholder="any amount">
          <ButtonGroup connected aria-label="Worth at least">
            {[0, 25, 50, 100].map((n) => (
              <Button key={n} variant="tonal" size="s" selected={over === n} onClick={() => setOver(n)}>
                {n ? `${money.format(n).replace('.00', '')}+` : 'Any'}
              </Button>
            ))}
          </ButtonGroup>
        </FilterToken>
        .
      </SentenceFilter>
      <DataTable
        className="sf-table"
        label="Filtered orders"
        density="compact"
        rows={rows}
        columns={orderColumns}
        rowKey={(o) => o.id}
        empty="No orders match that sentence"
        footer={<span>{plural(rows.length, 'order', 'orders')} match</span>}
      />
    </>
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
      <h2>Filter: narrow a table</h2>
      <p>The same sentence, but each change filters the table straight away, so there is no go button; reset clears every condition.</p>
      <div className="stage stage-plain">
        <OrderFilter />
      </div>
    </>
  );
}
