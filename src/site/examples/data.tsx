import type { ReactNode } from 'react';
import { materialShapes, polygonToSvgPath, type MaterialShapeName } from '../../lib/shapes';
import { Icon } from '../../lib/components/icon/Icon';

export interface Session {
  id: string;
  day: number;
  time: string;
  title: string;
  place: string;
  icon: string;
  seed: string;
  shape: MaterialShapeName;
  blurb: string;
}

export const festival = {
  name: 'Hillside Harvest',
  dates: '14 – 16 August',
  place: 'Larkwood Farm, Ashdale',
};

export const days = [
  { n: 14, weekday: 'Friday', month: 'August' },
  { n: 15, weekday: 'Saturday', month: 'August' },
  { n: 16, weekday: 'Sunday', month: 'August' },
];

export const sessions: Session[] = [
  { id: 'lanterns', day: 14, time: '7:00 pm', title: 'Lantern Supper', place: 'Orchard lawn', icon: 'dinner_dining', seed: '#b4532a', shape: 'sunny', blurb: 'Long tables under the apple trees and a menu built from the morning harvest.' },
  { id: 'bread', day: 15, time: '9:30 am', title: 'Bread at Dawn', place: 'Old barn ovens', icon: 'bakery_dining', seed: '#a37b2c', shape: 'cookie9Sided', blurb: 'Shape a loaf with the farm bakers and take it home still warm.' },
  { id: 'ferment', day: 15, time: '2:00 pm', title: 'Pickles & Ferments', place: 'Dairy kitchen', icon: 'science', seed: '#3f7d4a', shape: 'clover4Leaf', blurb: 'Brines, crocks and the slow magic of a cellar shelf.' },
  { id: 'fire', day: 15, time: '8:00 pm', title: 'Fire Kitchen', place: 'Meadow pit', icon: 'local_fire_department', seed: '#c0392b', shape: 'burst', blurb: 'Whole vegetables roasted in the embers, eaten with your hands.' },
  { id: 'market', day: 16, time: '10:00 am', title: 'Sunday Market', place: 'Farmyard', icon: 'storefront', seed: '#5b6fb4', shape: 'flower', blurb: 'Growers, cheesemakers and a stall that only sells honey.' },
];

/** An icon set inside an M3 Expressive shape, as a badge. */
export function ShapeBadge({ shape, children, size = 56 }: { shape: MaterialShapeName; children: ReactNode; size?: number }) {
  return (
    <span className="ex-badge" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path d={polygonToSvgPath(materialShapes[shape], 100)} />
      </svg>
      <span className="ex-badge-content">{children}</span>
    </span>
  );
}

export function Overline({ children }: { children: ReactNode }) {
  return <span className="ex-overline">{children}</span>;
}

export function FactChip({ icon, children }: { icon: string; children: ReactNode }) {
  return (
    <span className="ex-fact">
      <Icon name={icon} size={18} />
      {children}
    </span>
  );
}
