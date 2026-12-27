import { useState, type CSSProperties } from 'react';
import { RangeSlider, Slider, type SliderSize } from '../../lib/components/slider/Slider';
import {
  DatePicker, DatePickerDialog, DateRangePicker, DateRangePickerDialog, DockedDatePicker, type DateRange,
} from '../../lib/components/date-picker/DatePicker';
import { TimePicker, TimePickerDialog, type Time } from '../../lib/components/time-picker/TimePicker';
import { Carousel, type CarouselItem } from '../../lib/components/carousel/Carousel';
import { Button } from '../../lib/components/button/Button';
import { Icon } from '../../lib/components/icon/Icon';
import { TextField } from '../../lib/components/text-field/TextField';
import { List, ListItem } from '../../lib/components/list/List';
import { materialShapes, polygonToSvgPath, type MaterialShapeName } from '../../lib/shapes';
import './wave3.css';

const sizes: SliderSize[] = ['xs', 's', 'm', 'l', 'xl'];
// Quiet hours run from 20:00, one step an hour.
const clock = (v: number) => `${String((v + 20) % 24).padStart(2, '0')}:00`;
const trackPx: Record<SliderSize, number> = { xs: 16, s: 24, m: 40, l: 56, xl: 96 };

export function SlidersDemo() {
  const [volume, setVolume] = useState(40);
  const [stops, setStops] = useState(3);
  const [exposure, setExposure] = useState(20);
  const [price, setPrice] = useState<[number, number]>([20, 70]);
  const [sized, setSized] = useState(55);
  const [vertical, setVertical] = useState(60);
  const [balance, setBalance] = useState(-30);
  const [speed, setSpeed] = useState(1.5);
  const [hours, setHours] = useState<[number, number]>([2, 6]);
  const [steps, setSteps] = useState(3);
  const volumeIcon = (v: number) => <Icon name={v === 0 ? 'volume_off' : v < 50 ? 'volume_down' : 'volume_up'} />;
  return (
    <>
      <p className="lead">
        Sliders pick a value along a track and apply it straight away. Drag the handle or tap the track; with the keyboard, arrows move one step,
        Shift or Page Up and Down move a tenth, and Home and End jump to the ends.
      </p>

      <h2>Variants</h2>
      <div className="stage w3-fields">
        <div className="w3-field">
          <div className="w3-field-head">
            <span>Volume <small>Standard</small></span>
            <span className="w3-field-value">{volume}%</span>
          </div>
          <Slider aria-label="Volume" value={volume} onChange={setVolume} valueLabel format={(v) => `${v}%`} />
        </div>
        <div className="w3-field">
          <div className="w3-field-head">
            <span>Exposure <small>Centred</small></span>
            <span className="w3-field-value">{exposure > 0 ? '+' : ''}{exposure}</span>
          </div>
          <Slider aria-label="Exposure" value={exposure} onChange={setExposure} min={-100} max={100} centered valueLabel />
        </div>
        <div className="w3-field">
          <div className="w3-field-head">
            <span>Price <small>Range</small></span>
            <span className="w3-field-value">£{price[0]} – £{price[1]}</span>
          </div>
          <RangeSlider aria-label={['Lowest price', 'Highest price']} value={price} onChange={setPrice} valueLabel format={(v) => `£${v}`} />
        </div>
      </div>

      <h2>Stops and value indicator</h2>
      <p>Drag a handle or focus it to see the value above it. With stops, the handle snaps to each dot.</p>
      <div className="stage w3-fields">
        <div className="w3-field">
          <div className="w3-field-head">
            <span>Rating <small>Stops</small></span>
            <span className="w3-field-value">{stops} of 5</span>
          </div>
          <Slider aria-label="Rating" value={stops} onChange={setStops} min={0} max={5} stops valueLabel />
        </div>
        <div className="w3-field">
          <div className="w3-field-head">
            <span>Quiet hours <small>Range with stops</small></span>
            <span className="w3-field-value">{clock(hours[0])} – {clock(hours[1])}</span>
          </div>
          <RangeSlider aria-label={['Quiet hours start', 'Quiet hours end']} value={hours} onChange={setHours} min={0} max={10} stops valueLabel format={clock} />
        </div>
        <div className="w3-field">
          <div className="w3-field-head">
            <span>Playback speed <small>Value in a text field; Tab moves from the handle to the field</small></span>
          </div>
          <div className="w3-inline">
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
              className="w3-speed"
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
      <div className="stage w3-fields">
        {sizes.map((s) => (
          <div key={s} className="w3-field">
            <div className="w3-field-head">
              <span>{s.toUpperCase()} <small>{trackPx[s]}px track{s === 'm' || s === 'l' || s === 'xl' ? ', inset icon' : ''}</small></span>
              <span className="w3-field-value">{sized}%</span>
            </div>
            <Slider aria-label={`Media volume, size ${s.toUpperCase()}`} size={s} value={sized} onChange={setSized} icon={volumeIcon(sized)} valueLabel />
          </div>
        ))}
      </div>

      <h2>Vertical</h2>
      <p>Values grow upwards. Keep range sliders horizontal: two handles stacked vertically are harder to read.</p>
      <div className="stage w3-verticals">
        <div className="w3-vertical">
          <Slider aria-label="Brightness" orientation="vertical" value={vertical} onChange={setVertical} valueLabel />
          <span className="w3-caption">XS</span>
        </div>
        <div className="w3-vertical">
          <Slider aria-label="Brightness, size M" orientation="vertical" size="m" value={vertical} onChange={setVertical} icon={<Icon name="light_mode" />} />
          <span className="w3-caption">M, icon</span>
        </div>
        <div className="w3-vertical">
          <Slider aria-label="Brightness, size XL" orientation="vertical" size="xl" value={vertical} onChange={setVertical} icon={<Icon name="light_mode" />} />
          <span className="w3-caption">XL, icon</span>
        </div>
        <div className="w3-vertical">
          <Slider aria-label="Balance" orientation="vertical" centered min={-50} max={50} value={balance} onChange={setBalance} valueLabel />
          <span className="w3-caption">Centred</span>
        </div>
        <div className="w3-vertical">
          <Slider aria-label="Steps" orientation="vertical" size="s" min={0} max={6} stops value={steps} onChange={setSteps} />
          <span className="w3-caption">S, stops</span>
        </div>
      </div>

      <h2>Disabled</h2>
      <div className="stage w3-fields">
        <div className="w3-field">
          <div className="w3-field-head"><span>Level <small>Standard</small></span></div>
          <Slider aria-label="Locked level" value={60} onChange={() => {}} disabled />
        </div>
        <div className="w3-field">
          <div className="w3-field-head"><span>Steps <small>Stops</small></span></div>
          <Slider aria-label="Locked steps" value={2} min={0} max={5} stops onChange={() => {}} disabled />
        </div>
        <div className="w3-field">
          <div className="w3-field-head"><span>Volume <small>L, inset icon</small></span></div>
          <Slider aria-label="Locked volume" size="l" value={60} onChange={() => {}} icon={<Icon name="volume_up" />} disabled />
        </div>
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
  const show = (d: Date | null) => (d ? fmt.format(d) : 'None yet');
  return (
    <>
      <p className="lead">
        Calendars follow the viewer's locale. In a grid, arrows move by day and week, Home and End to the ends of the week, Page Up and Down by month,
        and Shift with them by year.
      </p>

      <h2>Docked</h2>
      <p>A text field with a calendar that drops below it, for wider windows. Type the date, or open the calendar and use the month and year menus.</p>
      <div className="stage w3-docked">
        <DockedDatePicker label="Delivery date" value={docked} onChange={setDocked} />
        <DockedDatePicker label="Appointment, next 30 days" value={soon} onChange={setSoon} min={today} max={inMonth} />
      </div>

      <h2>Modal</h2>
      <p>
        Dialogs for phones. The calendar dialog's pencil switches to typing the date, and back. The input dialog starts on the text field, for dates far from
        today such as a birthday. The range picker fills a phone screen, with months that scroll vertically, and sits in a dialog on wider windows; Close
        discards and Save keeps.
      </p>
      <div className="stage">
        <List segmented className="w3-flush" aria-label="Trip details">
          <ListItem
            leading={<Icon name="calendar_month" />}
            headline="Event"
            supporting={`${show(date)} · calendar dialog`}
            trailing={<Icon name="edit" />}
            onClick={() => setOpen('picker')}
          />
          <ListItem
            leading={<Icon name="cake" />}
            headline="Birthday"
            supporting={`${show(birthday)} · input dialog`}
            trailing={<Icon name="edit" />}
            onClick={() => setOpen('input')}
          />
          <ListItem
            leading={<Icon name="date_range" />}
            headline="Trip"
            supporting={`${trip[0] ? `${fmt.format(trip[0])} – ${trip[1] ? fmt.format(trip[1]) : '…'}` : 'None yet'} · full-screen range`}
            trailing={<Icon name="edit" />}
            onClick={() => setOpen('range')}
          />
        </List>
      </div>
      <DatePickerDialog open={open === 'picker'} value={date} onClose={() => setOpen(null)} onConfirm={(d) => { setDate(d); setOpen(null); }} />
      <DatePickerDialog open={open === 'input'} input value={birthday} max={today} onClose={() => setOpen(null)} onConfirm={(d) => { setBirthday(d); setOpen(null); }} />
      <DateRangePickerDialog open={open === 'range'} value={trip} min={today} onClose={() => setOpen(null)} onConfirm={(r) => { setTrip(r); setOpen(null); }} />

      <h2>Calendar on its own</h2>
      <p>The modal calendar without its dialog, for placing on a surface of your own.</p>
      <div className="stage w3-cards">
        <div className="w3-card">
          <span className="stage-label">Single: {show(inline)}</span>
          <div className="w3-calendar">
            <DatePicker value={inline} onChange={setInline} />
          </div>
        </div>
        <div className="w3-card">
          <span className="stage-label">Range: {inlineRange[0] ? fmt.format(inlineRange[0]) : 'pick a start'}{inlineRange[0] ? ` – ${inlineRange[1] ? fmt.format(inlineRange[1]) : 'pick an end'}` : ''}</span>
          <div className="w3-calendar">
            <DateRangePicker value={inlineRange} onChange={setInlineRange} />
          </div>
        </div>
      </div>
    </>
  );
}

export function TimePickersDemo() {
  const [dial12, setDial12] = useState<Time>({ hours: 9, minutes: 45 });
  const [dial24, setDial24] = useState<Time>({ hours: 18, minutes: 20 });
  const [alarm, setAlarm] = useState<Time>({ hours: 7, minutes: 30 });
  const [shift, setShift] = useState<Time>({ hours: 21, minutes: 5 });
  const [meeting, setMeeting] = useState<Time>({ hours: 14, minutes: 30 });
  const [open, setOpen] = useState<'vertical' | 'vertical-only' | '24' | 'scroll' | null>(null);
  const fmt = (t: Time, h24?: boolean) =>
    h24 ? `${String(t.hours).padStart(2, '0')}:${String(t.minutes).padStart(2, '0')}` : `${t.hours % 12 || 12}:${String(t.minutes).padStart(2, '0')} ${t.hours >= 12 ? 'PM' : 'AM'}`;
  const confirm = (t: Time) => {
    setMeeting(t);
    setOpen(null);
  };
  return (
    <>
      <p className="lead">
        Three pickers: scroll and input sit inline with the page, the dial lives in a dialog. Each one has a keyboard button that swaps to typed input,
        and 24-hour clocks drop the AM and PM buttons.
      </p>

      <h2>Scroll</h2>
      <p>Swipe a column and it snaps to a value; tap the value above or below to step. Focus a column and use the arrow keys.</p>
      <div className="stage w3-cards" style={{ gap: '24px 48px' }}>
        <div className="w3-card">
          <span className="stage-label">12-hour, alarm at {fmt(alarm)}</span>
          <TimePicker variant="scroll" value={alarm} onChange={setAlarm} />
        </div>
        <div className="w3-card">
          <span className="stage-label">24-hour, shift ends {fmt(shift, true)}</span>
          <TimePicker variant="scroll" hour24 value={shift} onChange={setShift} />
        </div>
      </div>

      <h2>Input</h2>
      <p>Type the hour and minute; arrow keys nudge them. A number out of range turns the field red and says why below.</p>
      <div className="stage w3-cards" style={{ gap: '24px 48px' }}>
        <div className="w3-card">
          <span className="stage-label">12-hour, {fmt(alarm)}</span>
          <TimePicker variant="scroll" input value={alarm} onChange={setAlarm} />
        </div>
        <div className="w3-card">
          <span className="stage-label">24-hour, {fmt(shift, true)}</span>
          <TimePicker variant="scroll" input hour24 value={shift} onChange={setShift} />
        </div>
      </div>

      <h2>Dial</h2>
      <p>The dial is a modal picker; here it sits on its dialog's surface so you can try it on the page. Drag around the face or tap a number: picking an hour moves on to minutes, and the numbers swap with a spring. Press the keyboard icon to type instead.</p>
      <div className="w3-cards">
        <div className="w3-card">
          <span className="stage-label">12-hour</span>
          <div className="w3-dialog">
            <TimePicker value={dial12} onChange={setDial12} />
          </div>
        </div>
        <div className="w3-card">
          <span className="stage-label">24-hour, inner ring 12 to 23</span>
          <div className="w3-dialog">
            <TimePicker hour24 value={dial24} onChange={setDial24} />
          </div>
        </div>
        <div className="w3-card">
          <span className="stage-label">Horizontal, stacked on phones</span>
          <div className="w3-dialog">
            <TimePicker orientation="horizontal" value={dial12} onChange={setDial12} />
          </div>
        </div>
      </div>

      <h2>Dial, in a dialog</h2>
      <p>The same pickers with Cancel and OK. On windows 840px and wider the dialog puts the fields beside the dial; Vertical keeps them stacked, and Scroll is the lighter touch.</p>
      <div className="stage w3-event">
        <div className="w3-event-text">
          <span className="w3-event-title">Design review</span>
          <span className="w3-event-meta">Today at {fmt(meeting)} · Room 4</span>
        </div>
        <div className="w3-event-actions">
          <Button variant="tonal" icon={<Icon name="schedule" />} onClick={() => setOpen('vertical')}>Change time</Button>
          <Button variant="outlined" onClick={() => setOpen('vertical-only')}>Vertical</Button>
          <Button variant="outlined" onClick={() => setOpen('24')}>24-hour</Button>
          <Button variant="outlined" onClick={() => setOpen('scroll')}>Scroll</Button>
        </div>
      </div>
      <TimePickerDialog open={open === 'vertical'} value={meeting} onClose={() => setOpen(null)} onConfirm={confirm} />
      <TimePickerDialog open={open === 'vertical-only'} orientation="vertical" value={meeting} onClose={() => setOpen(null)} onConfirm={confirm} />
      <TimePickerDialog open={open === '24'} hour24 value={meeting} onClose={() => setOpen(null)} onConfirm={confirm} />
      <TimePickerDialog open={open === 'scroll'} variant="scroll" value={meeting} onClose={() => setOpen(null)} onConfirm={confirm} />
    </>
  );
}

const slides: [string, string, MaterialShapeName, string, string][] = [
  ['Mountains', 'Dolomites, Italy', 'triangle', 'primary', 'tertiary'],
  ['Coast', 'Algarve, Portugal', 'semiCircle', 'tertiary', 'secondary'],
  ['Forest', 'Black Forest, Germany', 'clover8Leaf', 'secondary', 'primary'],
  ['Desert', 'Wadi Rum, Jordan', 'sunny', 'tertiary', 'primary'],
  ['City', 'Lisbon, Portugal', 'square', 'primary', 'secondary'],
  ['Lakes', 'Lake District, England', 'oval', 'secondary', 'tertiary'],
  ['Islands', 'Lofoten, Norway', 'puffy', 'primary', 'tertiary'],
  ['Valley', 'Yosemite, USA', 'arch', 'tertiary', 'secondary'],
];
const aspects = [16 / 9, 9 / 16, 1, 3 / 4, 16 / 9, 1, 9 / 16, 3 / 4];

function Art({ label, place, shape, a, b }: { label: string; place: string; shape: MaterialShapeName; a: string; b: string }) {
  const style = {
    '--a': `var(--md-sys-color-${a}-container)`,
    '--b': `var(--md-sys-color-${b})`,
    '--on': `var(--md-sys-color-on-${a}-container)`,
  } as CSSProperties;
  return (
    <div className="w3-art" style={style}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path d={polygonToSvgPath(materialShapes[shape], 100)} />
      </svg>
      <span className="w3-art-text">
        <span className="w3-art-title">{label}</span>
        <span className="w3-art-place">{place}</span>
      </span>
    </div>
  );
}

export function CarouselDemo() {
  const [all, setAll] = useState(false);
  const items: CarouselItem[] = slides.map(([label, place, shape, a, b]) => ({ key: label, label, content: <Art label={label} place={place} shape={shape} a={a} b={b} /> }));
  const mixed = items.map((it, i) => ({ ...it, width: Math.round(200 * aspects[i]) }));
  return (
    <>
      <p className="lead">
        Items change width as they move through a layout and their pictures slide at a different speed, a parallax. Snapping layouts settle on
        their keylines; focus a carousel and use the arrow keys, or the buttons below it.
      </p>

      <h2>Multi-browse</h2>
      <p>Large, medium and small items at once, for browsing many pictures. Small items stay between 40 and 56px; the last items grow as you reach the end. On a desktop, where there is no swipe, <code>pagination</code> adds a dot for each position and <code>onShowAll</code> adds a button that opens every item.</p>
      <div className="stage w3-carousel-stage">
        <Carousel aria-label="Places" items={items} pagination onShowAll={() => setAll((v) => !v)} showAllLabel={all ? 'Hide list' : 'Show all'} />
        {all && (
          <List className="w3-places w3-flush" aria-label="All places">
            {slides.map(([label, place]) => <ListItem key={label} leading={<Icon name="landscape" />} headline={label} supporting={place} />)}
          </List>
        )}
      </div>

      <h2>Hero</h2>
      <p>One large item in the spotlight and a small preview of the next; it moves one item at a time.</p>
      <div className="stage w3-carousel-stage">
        <Carousel aria-label="Featured places" layout="hero" items={items} height={240} />
      </div>

      <h2>Centred hero</h2>
      <p>A preview on both sides keeps the large item in the middle.</p>
      <div className="stage w3-carousel-stage">
        <Carousel aria-label="Featured places, centred" layout="centered-hero" items={items} height={240} />
      </div>

      <h2>Uncontained</h2>
      <p>One size throughout, cut off by the edge, and free scrolling with no snap.</p>
      <div className="stage w3-carousel-stage">
        <Carousel aria-label="Places, uncontained" layout="uncontained" items={items} itemWidth={200} height={200} />
      </div>

      <h2>Uncontained, mixed aspect ratios</h2>
      <p>Same behaviour, with each item as wide as its picture, from tall 9:16 to wide 16:9.</p>
      <div className="stage w3-carousel-stage">
        <Carousel aria-label="Places, mixed sizes" layout="uncontained" items={mixed} height={200} />
      </div>

      <h2>Full-screen</h2>
      <p>One edge-to-edge item at a time that scrolls vertically and always snaps, for immersive feeds on phones in portrait. M3 keeps it to portrait compact and medium windows, so in a wide or landscape space the same carousel shows its items as a centred hero instead.</p>
      <div className="stage w3-cards">
        <div className="w3-card w3-phone">
          <span className="stage-label">In a phone-sized space</span>
          <Carousel aria-label="Places, full-screen" layout="full-screen" items={items} height={480} />
        </div>
        <div className="w3-card w3-bleed">
          <span className="stage-label">The same carousel in a wide space</span>
          <Carousel aria-label="Places, full-screen in a wide space" layout="full-screen" items={items} height={480} />
        </div>
      </div>
    </>
  );
}
