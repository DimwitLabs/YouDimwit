import { DisplayHeader, FactChip } from '../../../lib/components/display-header/DisplayHeader';
import { SectionCard } from '../../../lib/components/section-card/SectionCard';
import { Timeline } from '../../../lib/components/timeline/Timeline';
import { SummaryCard } from '../../../lib/components/summary-card/SummaryCard';
import { ChoiceCard } from '../../../lib/components/choice-card/ChoiceCard';
import { ShapeBadge } from '../../../lib/components/shape-badge/ShapeBadge';
import { Button } from '../../../lib/components/button/Button';
import { Icon } from '../../../lib/components/icon/Icon';
import { useSnackbar } from '../../../lib/components/snackbar/Snackbar';
import { ExamplePage } from '../Frame';
import { href } from '../../router';

export function DetailScreenDemo() {
  const show = useSnackbar();
  return (
    <>
      <DisplayHeader
        overline="Workshop · Saturday"
        title="Bike maintenance basics"
        subtitle="Bring your own bike and leave able to fix the common faults yourself."
        facts={
          <>
            <FactChip icon="schedule">10 am – 1 pm</FactChip>
            <FactChip icon="location_on">Canal Street Workshop</FactChip>
            <FactChip icon="group">12 places</FactChip>
          </>
        }
      />
      <div className="ex-detail">
        <div className="ex-stack">
          <SectionCard icon="route" title="The morning">
            <Timeline
              steps={[
                { title: 'Tyres and punctures', note: 'Find the leak, patch it, seat the tyre.' },
                { title: 'Brakes', note: 'Pads, cables and getting the bite right.' },
                { title: 'Gears', note: 'Limit screws and indexing without fear.' },
                { title: 'Chain care', note: 'Clean, measure and know when to replace.' },
              ]}
            />
          </SectionCard>
          <SectionCard icon="backpack" title="What to bring">
            <p>Your bike, clean enough to work on, and clothes you don't mind getting oily. Tools, stands and coffee are provided.</p>
          </SectionCard>
        </div>
        <div className="ex-stack">
          <SummaryCard
            badge={<ShapeBadge shape="cookie12Sided" icon="pedal_bike" size={64} tone="strong" />}
            facts={[
              { icon: 'calendar_today', text: 'Saturday, 16 March' },
              { icon: 'payments', text: '£35, tools included' },
              { icon: 'event_seat', text: '4 places left' },
            ]}
            actions={
              <>
                <Button icon={<Icon name="confirmation_number" />} onClick={() => show('Place booked')}>Book a place</Button>
                <Button variant="tonal" icon={<Icon name="directions" />}>Directions</Button>
                <Button variant="outlined" icon={<Icon name="event" />}>Add to calendar</Button>
              </>
            }
          />
          <ChoiceCard leading={<ShapeBadge shape="clover4Leaf" icon="build" size={48} />} title="Wheel truing" note="Next workshop, 23 March" href={href('example-choice-cards')} />
        </div>
      </div>
    </>
  );
}

export function DetailScreenPage() {
  return (
    <ExamplePage
      title="Workshop detail"
      seed="#2c7a5b"
      intro="The patterns combine into a full screen. This one has its own seed, set on the preview frame, and turns into two columns once its container is wide enough."
      steps={[
        <>A <a href={href('example-display-header')}>DisplayHeader</a> with fact chips opens the screen.</>,
        <>The main column holds <a href={href('example-section-cards')}>SectionCards</a>, one wrapping a plain <a href={href('example-timeline')}>Timeline</a>.</>,
        <>The side column is a <a href={href('example-summary-card')}>SummaryCard</a> with stacked actions, then a <a href={href('example-choice-cards')}>ChoiceCard</a> link to what comes next.</>,
        <>A container query, not a media query, switches to two columns, so the screen lays out by the space it is given.</>,
      ]}
      code={`
.detail { display: grid; gap: 16px; }
@container (width > 760px) {
  .detail { grid-template-columns: minmax(0, 1fr) 320px; }
}

<DisplayHeader overline="Workshop · Saturday" title="Bike maintenance basics" facts={facts} />
<div className="detail">
  <SectionCard icon="route" title="The morning"><Timeline steps={steps} /></SectionCard>
  <SummaryCard badge={badge} facts={summary} actions={actions} />
</div>
`}
    >
      <DetailScreenDemo />
    </ExamplePage>
  );
}
