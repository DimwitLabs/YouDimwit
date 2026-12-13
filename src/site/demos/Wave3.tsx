import { useState } from 'react';
import { RangeSlider, Slider, type SliderSize } from '../../lib/components/slider/Slider';
import { DatePicker, DatePickerDialog, DateRangePicker, type DateRange } from '../../lib/components/date-picker/DatePicker';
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
  const [date, setDate] = useState<Date | null>(new Date());
  const [range, setRange] = useState<DateRange>([null, null]);
  const [open, setOpen] = useState(false);
  const fmt = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' });
  return (
    <>
      <p className="lead">A calendar grid in the viewer's own locale. Arrow keys move by day and week, Page Up and Down by month, Shift with them by year.</p>
      <h2>Modal</h2>
      <div className="stage stage-row">
        <Button variant="tonal" icon={<Icon name="calendar_month" />} onClick={() => setOpen(true)}>{date ? fmt.format(date) : 'Pick a date'}</Button>
      </div>
      <DatePickerDialog open={open} value={date} onClose={() => setOpen(false)} onConfirm={(d) => { setDate(d); setOpen(false); }} />
      <h2>Docked</h2>
      <div className="stage stage-row" style={{ alignItems: 'flex-start', gap: 32 }}>
        <div>
          <span className="stage-label">Single</span>
          <DatePicker value={date} onChange={setDate} />
        </div>
        <div>
          <span className="stage-label">Range: {range[0] ? fmt.format(range[0]) : '…'} to {range[1] ? fmt.format(range[1]) : '…'}</span>
          <DateRangePicker value={range} onChange={setRange} />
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
