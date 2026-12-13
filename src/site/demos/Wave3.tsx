import { useState } from 'react';
import { RangeSlider, Slider, type SliderSize } from '../../lib/components/slider/Slider';
import { DatePicker, DatePickerDialog, DateRangePicker, type DateRange, DateRangePickerDialog, DockedDatePicker } from '../../lib/components/date-picker/DatePicker';
import { TimePicker, type Time } from '../../lib/components/time-picker/TimePicker';
import { Carousel } from '../../lib/components/carousel/Carousel';
import { Button } from '../../lib/components/button/Button';
import { Icon } from '../../lib/components/icon/Icon';
import { materialShapes, polygonToSvgPath, type MaterialShapeName } from '../../lib/shapes';
import { TextField } from '../../lib/components/text-field/TextField';

const sizes: SliderSize[] = ['xs', 's', 'm', 'l', 'xl'];

export function SlidersDemo() {
  const [volume, setVolume] = useState(40);
  const [stops, setStops] = useState(3);
  const [exposure, setExposure] = useState(20);
  const [price, setPrice] = useState<[number, number]>([20, 70]);
  const [sized, setSized] = useState(55);
  const [vertical, setVertical] = useState(60);
  const [balance, setBalance] = useState(-30);
  const [speed, setSpeed] = useState(1.5);
  const volumeIcon = (v: number) => <Icon name={v === 0 ? 'volume_off' : v < 50 ? 'volume_down' : 'volume_up'} />;
  return (
    <>
      <p className="lead">
        Sliders pick a value along a track and apply it straight away. Drag the handle or tap the track; with the keyboard, arrows move one step,
        Shift or Page Up and Down move a tenth, and Home and End jump to the ends.
      </p>

      <h2>Variants</h2>
      <div className="stage stage-col" style={{ gap: 40, paddingTop: 56 }}>
        <div>
          <span className="stage-label">Standard, {volume}%</span>
          <Slider aria-label="Volume" value={volume} onChange={setVolume} valueLabel format={(v) => `${v}%`} />
        </div>
        <div>
          <span className="stage-label">Centred, exposure {exposure > 0 ? '+' : ''}{exposure}</span>
          <Slider aria-label="Exposure" value={exposure} onChange={setExposure} min={-100} max={100} centered valueLabel />
        </div>
        <div>
          <span className="stage-label">Range, £{price[0]} to £{price[1]}</span>
          <RangeSlider aria-label={['Lowest price', 'Highest price']} value={price} onChange={setPrice} valueLabel format={(v) => `£${v}`} />
        </div>
      </div>

      <h2>Stops and value indicator</h2>
      <div className="stage stage-col" style={{ gap: 40, paddingTop: 56 }}>
        <div>
          <span className="stage-label">Stops, {stops} of 5: the handle snaps to each dot</span>
          <Slider aria-label="Rating" value={stops} onChange={setStops} min={0} max={5} stops valueLabel />
        </div>
        <div>
          <span className="stage-label">Range with stops</span>
          <RangeSlider aria-label={['Earliest hour', 'Latest hour']} value={[2, 6]} onChange={() => {}} min={0} max={10} stops valueLabel />
        </div>
        <div>
          <span className="stage-label">Value in a text field instead of the indicator; Tab moves from the handle to the field</span>
          <div className="stage-row" style={{ flexWrap: 'nowrap' }}>
            <Icon name="slow_motion_video" />
            <Slider aria-label="Playback speed" value={speed} onChange={setSpeed} min={0.5} max={3} step={0.25} format={(v) => `${v}×`} />
            <Icon name="speed" />
            <TextField
              label="Speed"
              type="number"
              value={speed}
              min={0.5}
              max={3}
              step={0.25}
              style={{ width: 96 }}
              onChange={(e) => {
                const n = Number((e.target as HTMLInputElement).value);
                if (n >= 0.5 && n <= 3) setSpeed(n);
              }}
            />
          </div>
        </div>
      </div>

      <h2>Sizes and inset icon</h2>
      <p>Track thickness grows from 16 to 96px. Medium and larger standard sliders can carry an icon in the track; it moves to the inactive side when the active side gets too short, and turns into a mute icon at zero.</p>
      <div className="stage stage-col" style={{ gap: 24, paddingTop: 56 }}>
        {sizes.map((s) => (
          <div key={s}>
            <span className="stage-label">{s.toUpperCase()}{s === 'm' || s === 'l' || s === 'xl' ? ', inset icon' : ''}</span>
            <Slider aria-label={`Media volume, size ${s.toUpperCase()}`} size={s} value={sized} onChange={setSized} icon={volumeIcon(sized)} valueLabel />
          </div>
        ))}
      </div>

      <h2>Vertical</h2>
      <p>Values grow upwards. Keep range sliders horizontal: two handles stacked vertically are harder to read.</p>
      <div className="stage stage-row" style={{ alignItems: 'stretch', height: 260, gap: 48, paddingLeft: 88 }}>
        <Slider aria-label="Brightness" orientation="vertical" value={vertical} onChange={setVertical} valueLabel />
        <Slider aria-label="Brightness, size M" orientation="vertical" size="m" value={vertical} onChange={setVertical} icon={<Icon name="light_mode" />} />
        <Slider aria-label="Brightness, size XL" orientation="vertical" size="xl" value={vertical} onChange={setVertical} icon={<Icon name="light_mode" />} />
        <Slider aria-label="Balance" orientation="vertical" centered min={-50} max={50} value={balance} onChange={setBalance} valueLabel />
        <Slider aria-label="Steps" orientation="vertical" size="s" min={0} max={6} stops value={3} onChange={() => {}} />
      </div>

      <h2>Disabled</h2>
      <div className="stage stage-col" style={{ gap: 24 }}>
        <Slider aria-label="Locked level" value={60} onChange={() => {}} disabled />
        <Slider aria-label="Locked steps" value={2} min={0} max={5} stops onChange={() => {}} disabled />
        <Slider aria-label="Locked volume" size="l" value={60} onChange={() => {}} icon={<Icon name="volume_up" />} disabled />
      </div>
    </>
  );
}

export function DatePickersDemo() {
  const [docked, setDocked] = useState<Date | null>(new Date());
  const [soon, setSoon] = useState<Date | null>(null);
  const [date, setDate] = useState<Date | null>(new Date());
  const [birthday, setBirthday] = useState<Date | null>(null);
  const [trip, setTrip] = useState<DateRange>([null, null]);
  const [inline, setInline] = useState<Date | null>(new Date());
  const [inlineRange, setInlineRange] = useState<DateRange>([null, null]);
  const [open, setOpen] = useState<'picker' | 'input' | 'range' | null>(null);
  const fmt = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' });
  const today = new Date();
  const inMonth = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 30);
  const show = (d: Date | null) => (d ? fmt.format(d) : 'none yet');
  return (
    <>
      <p className="lead">
        Calendars follow the viewer's locale. In a grid, arrows move by day and week, Home and End to the ends of the week, Page Up and Down by month,
        and Shift with them by year.
      </p>

      <h2>Docked</h2>
      <p>A text field with a calendar that drops below it, for wider windows. Type the date, or open the calendar and use the month and year menus.</p>
      <div className="stage stage-row" style={{ alignItems: 'flex-start', gap: 32 }}>
        <div>
          <span className="stage-label">Chosen: {show(docked)}</span>
          <DockedDatePicker label="Delivery date" value={docked} onChange={setDocked} />
        </div>
        <div>
          <span className="stage-label">Limited to the next 30 days: {show(soon)}</span>
          <DockedDatePicker label="Appointment" value={soon} onChange={setSoon} min={today} max={inMonth} />
        </div>
      </div>

      <h2>Modal</h2>
      <p>A dialog for phones. The pencil switches to typing the date; the calendar icon switches back.</p>
      <div className="stage stage-row">
        <Button variant="tonal" icon={<Icon name="calendar_month" />} onClick={() => setOpen('picker')}>Event: {show(date)}</Button>
      </div>
      <DatePickerDialog open={open === 'picker'} value={date} onClose={() => setOpen(null)} onConfirm={(d) => { setDate(d); setOpen(null); }} />

      <h2>Modal input</h2>
      <p>Starts on the text field, for dates far from today such as a birthday, where paging through months would be slow.</p>
      <div className="stage stage-row">
        <Button variant="tonal" icon={<Icon name="cake" />} onClick={() => setOpen('input')}>Birthday: {show(birthday)}</Button>
      </div>
      <DatePickerDialog open={open === 'input'} input value={birthday} max={today} onClose={() => setOpen(null)} onConfirm={(d) => { setBirthday(d); setOpen(null); }} />

      <h2>Range, full-screen</h2>
      <p>Months scroll vertically; tap a start and an end. It fills a phone screen and sits in a dialog on wider windows. Close discards, Save keeps.</p>
      <div className="stage stage-row">
        <Button variant="tonal" icon={<Icon name="date_range" />} onClick={() => setOpen('range')}>
          Trip: {trip[0] ? `${fmt.format(trip[0])} – ${trip[1] ? fmt.format(trip[1]) : '…'}` : 'none yet'}
        </Button>
      </div>
      <DateRangePickerDialog open={open === 'range'} value={trip} min={today} onClose={() => setOpen(null)} onConfirm={(r) => { setTrip(r); setOpen(null); }} />

      <h2>Calendar on its own</h2>
      <p>The modal calendar without its dialog, for placing on a surface of your own.</p>
      <div className="stage stage-row" style={{ alignItems: 'flex-start', gap: 32 }}>
        <div>
          <span className="stage-label">Single: {show(inline)}</span>
          <DatePicker value={inline} onChange={setInline} />
        </div>
        <div>
          <span className="stage-label">Range: {inlineRange[0] ? fmt.format(inlineRange[0]) : '…'} to {inlineRange[1] ? fmt.format(inlineRange[1]) : '…'}</span>
          <DateRangePicker value={inlineRange} onChange={setInlineRange} />
        </div>
      </div>
    </>
  );
}

export function TimePickersDemo() {
  const [t, setT] = useState<Time>({ hours: 14, minutes: 30 });
  const [t24, setT24] = useState<Time>({ hours: 21, minutes: 5 });
  return (
    <>
      <p className="lead">Pick the hour on the dial, then the minute. Drag around the dial, use the arrow keys on the selectors, or switch to keyboard input.</p>
      <div className="stage stage-row" style={{ alignItems: 'flex-start', gap: 32 }}>
        <TimePicker value={t} onChange={setT} />
        <TimePicker value={t24} onChange={setT24} hour24 />
      </div>
    </>
  );
}

const slides: [string, MaterialShapeName, string, string][] = [
  ['Mountains', 'triangle', 'primary', 'tertiary'],
  ['Coast', 'semiCircle', 'tertiary', 'secondary'],
  ['Forest', 'clover8Leaf', 'secondary', 'primary'],
  ['Desert', 'sunny', 'tertiary', 'primary'],
  ['City', 'square', 'primary', 'secondary'],
  ['Lakes', 'oval', 'secondary', 'tertiary'],
  ['Islands', 'puffy', 'primary', 'tertiary'],
  ['Valley', 'arch', 'tertiary', 'secondary'],
];

function Art({ label, shape, a, b }: { label: string; shape: MaterialShapeName; a: string; b: string }) {
  return (
    <div className="carousel-art" style={{ background: `linear-gradient(150deg, var(--md-sys-color-${a}-container), var(--md-sys-color-${b}))` }}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path d={polygonToSvgPath(materialShapes[shape], 100)} fill={`var(--md-sys-color-on-${a}-container)`} opacity="0.85" />
      </svg>
      <span>{label}</span>
    </div>
  );
}

export function CarouselDemo() {
  const items = slides.map(([label, shape, a, b]) => ({ key: label, label, content: <Art label={label} shape={shape} a={a} b={b} /> }));
  return (
    <>
      <p className="lead">Multi-browse sizes items large, medium and small by where they sit; they grow and shrink as you scroll, and the last items grow at the end. Uncontained keeps one size and lets the edge cut items off.</p>
      <h2>Multi-browse</h2>
      <div className="stage">
        <Carousel aria-label="Places" items={items} />
      </div>
      <h2>Uncontained</h2>
      <div className="stage">
        <Carousel aria-label="Places, uncontained" layout="uncontained" items={items} itemWidth={240} height={180} />
      </div>
    </>
  );
}
