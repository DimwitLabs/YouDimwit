import type { ReactNode } from 'react';
import { Button } from '../../lib/components/button/Button';
import { Icon } from '../../lib/components/icon/Icon';
import { useSnackbar } from '../../lib/components/snackbar/Snackbar';
import { festival, Overline } from './data';

function Section({ icon, title, children }: { icon: string; title: string; children: ReactNode }) {
  return (
    <section className="ex-card">
      <h3 className="ex-card-head">
        <Icon name={icon} />
        {title}
      </h3>
      {children}
    </section>
  );
}

function Row({ icon, title, note, tone = 'secondary', trailing }: { icon: string; title: string; note: string; tone?: 'primary' | 'secondary' | 'tertiary'; trailing?: ReactNode }) {
  return (
    <li className="ex-row">
      <span className={`ex-tile ex-tile-${tone}`}>
        <Icon name={icon} />
      </span>
      <span className="ex-row-text">
        <span className="ex-row-title">{title}</span>
        <span className="ex-row-note">{note}</span>
      </span>
      {trailing}
    </li>
  );
}

function ActionRow({ icon, title, note, onClick }: { icon: string; title: string; note: string; onClick: () => void }) {
  return (
    <button type="button" className="ex-action ydw-state ydw-focus" onClick={onClick}>
      <span className="ex-action-icon">
        <Icon name={icon} />
      </span>
      <span className="ex-row-text">
        <span className="ex-row-title">{title}</span>
        <span className="ex-row-note">{note}</span>
      </span>
      <Icon name="arrow_forward" />
    </button>
  );
}

/** A hub of section cards: icon headers, tinted icon tiles and tonal action rows. */
export function HubExample() {
  const show = useSnackbar();
  return (
    <div className="ex">
      <header className="ex-head">
        <Overline>Before you arrive</Overline>
        <h2 className="ex-title">Getting there and staying over</h2>
        <p className="ex-sub">Where to sleep, how to reach the farm and what to sort out before the weekend.</p>
      </header>
      <div className="ex-cards">
        <Section icon="bed" title="Where to stay">
          <p className="ex-body">Two places are holding rooms for festival guests. Tell us which you booked and we will put you on the right shuttle.</p>
          <ul className="ex-rows">
            <Row icon="cottage" title="The Granary" note="On the farm, five minutes' walk" tone="primary" trailing={<Button variant="outlined" size="xs" icon={<Icon name="map" />}>Map</Button>} />
            <Row icon="hotel" title="Ashdale Inn" note="In the village, shuttle every half hour" tone="primary" trailing={<Button variant="outlined" size="xs" icon={<Icon name="map" />}>Map</Button>} />
          </ul>
        </Section>
        <Section icon="commute" title="Getting around">
          <ul className="ex-rows">
            <Row icon="airport_shuttle" title="Shuttles" note="Between the inn, the station and the farm gate, all weekend." tone="tertiary" />
            <Row icon="pedal_bike" title="Bikes" note="Borrow one from the barn; there is a quiet lane to the village." tone="tertiary" />
            <Row icon="local_parking" title="Parking" note="Grass field by the gate. Bring wellies if it rains." tone="tertiary" />
          </ul>
        </Section>
        <Section icon="assignment" title="Before the weekend">
          <p className="ex-body">Two quick things help the kitchen and the shuttle drivers plan.</p>
          <div className="ex-actions">
            <ActionRow icon="no_meals" title="Tell us what you don't eat" note="Allergies, preferences, anything at all" onClick={() => show('Opening the food form')} />
            <ActionRow icon="schedule" title="Share your arrival time" note="So a shuttle is waiting for you" onClick={() => show('Opening arrival times')} />
          </div>
        </Section>
        <Section icon="travel_explore" title={`Getting to ${festival.place.split(', ')[1]}`}>
          <ul className="ex-rows">
            <Row icon="train" title="By train" note="Ashdale station, twelve minutes by shuttle." />
            <Row icon="directions_bus" title="By coach" note="Stops on the high street, by the bakery." />
            <Row icon="directions_car" title="By car" note="Follow signs for Larkwood Farm off the B-road." />
          </ul>
        </Section>
      </div>
    </div>
  );
}
