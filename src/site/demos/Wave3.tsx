import { useState } from 'react';
import { RangeSlider, Slider } from '../../lib/components/slider/Slider';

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
