import { SummaryCard } from '../../../lib/components/summary-card/SummaryCard';
import { ShapeBadge } from '../../../lib/components/shape-badge/ShapeBadge';
import { Button } from '../../../lib/components/button/Button';
import { Icon } from '../../../lib/components/icon/Icon';
import { useSnackbar } from '../../../lib/components/snackbar/Snackbar';
import { ExamplePage } from '../Frame';
import { href } from '../../router';

export function SummaryCardDemo() {
  const show = useSnackbar();
  return (
    <div className="ex-narrow">
      <SummaryCard
        title="Meeting room 4B"
        badge={<ShapeBadge shape="cookie7Sided" icon="meeting_room" size={64} tone="strong" />}
        facts={[
          { icon: 'calendar_today', text: 'Thursday, 14 March' },
          { icon: 'schedule', text: '2:00 – 3:30 pm' },
          { icon: 'group', text: '8 seats, screen and whiteboard' },
          { icon: 'location_on', text: 'Fourth floor, east wing' },
        ]}
        actions={
          <>
            <Button icon={<Icon name="check" />} onClick={() => show('Room 4B booked')}>Book room</Button>
            <Button variant="tonal" icon={<Icon name="edit_calendar" />}>Change time</Button>
            <Button variant="outlined" icon={<Icon name="share" />}>Share details</Button>
          </>
        }
      />
    </div>
  );
}

export function SummaryCardPage() {
  return (
    <ExamplePage
      title="Booking summary"
      intro="Everything needed to decide, in one card: a few facts with icons, then the actions stacked by emphasis so the main one is obvious."
      steps={[
        <><code>SummaryCard</code> takes a <code>facts</code> list of icon and text pairs, an optional <code>title</code> and a <code>badge</code> that tucks into the corner.</>,
        <>Put full-width <a href={href('buttons')}>Buttons</a> in <code>actions</code>, from most to least emphasis: filled, tonal, outlined.</>,
        <>On a wide screen it sits beside the main content as a side column; see <a href={href('example-detail-screen')}>Put together</a>.</>,
      ]}
      code={`
import { SummaryCard } from './lib/components/summary-card/SummaryCard';

<SummaryCard
  title="Meeting room 4B"
  badge={<ShapeBadge shape="cookie7Sided" icon="meeting_room" tone="strong" />}
  facts={[
    { icon: 'calendar_today', text: 'Thursday, 14 March' },
    { icon: 'schedule', text: '2:00 – 3:30 pm' },
  ]}
  actions={<>
    <Button>Book room</Button>
    <Button variant="tonal">Change time</Button>
    <Button variant="outlined">Share details</Button>
  </>}
/>
`}
    >
      <SummaryCardDemo />
    </ExamplePage>
  );
}
