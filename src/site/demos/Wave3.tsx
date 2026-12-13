import { useState } from 'react';
import { RangeSlider, Slider } from '../../lib/components/slider/Slider';
import { DatePicker, DatePickerDialog, DateRangePicker, type DateRange } from '../../lib/components/date-picker/DatePicker';
import { TimePicker, type Time } from '../../lib/components/time-picker/TimePicker';
import { Button } from '../../lib/components/button/Button';
import { Icon } from '../../lib/components/icon/Icon';

export function SlidersDemo() {
  const [volume, setVolume] = useState(40);
  const [stops, setStops] = useState(3);
  const [price, setPrice] = useState<[number, number]>([20, 70]);
  return (
    <>
      <p className="lead">The Expressive slider: a 16px track split by a thin bar handle. Drag it, tap the track, or use the arrow, Page and Home/End keys.</p>
      <div className="stage stage-col" style={{ gap: 40, paddingTop: 56 }}>
        <div>
          <span className="stage-label">Continuous, {volume}%</span>
          <Slider aria-label="Volume" value={volume} onChange={setVolume} valueLabel format={(v) => `${v}%`} />
        </div>
        <div>
          <span className="stage-label">Discrete with stops, {stops} of 5</span>
          <Slider aria-label="Rating" value={stops} onChange={setStops} min={0} max={5} step={1} stops valueLabel />
        </div>
        <div>
          <span className="stage-label">Range, £{price[0]} to £{price[1]}</span>
          <RangeSlider aria-label={['Minimum price', 'Maximum price']} value={price} onChange={setPrice} valueLabel format={(v) => `£${v}`} />
        </div>
        <div>
          <span className="stage-label">Disabled</span>
          <Slider aria-label="Brightness" value={60} onChange={() => {}} disabled />
        </div>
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
