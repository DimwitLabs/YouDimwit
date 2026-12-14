import { Timeline } from '../../../lib/components/timeline/Timeline';
import { LinearProgress } from '../../../lib/components/progress/Progress';
import { Button } from '../../../lib/components/button/Button';
import { Icon } from '../../../lib/components/icon/Icon';
import { ExamplePage } from '../Frame';
import { href } from '../../router';

export function TimelineDemo() {
  return (
    <div className="ex-tracker">
      <div className="ex-tracker-head">
        <span className="ex-tracker-label">Order 4821</span>
        <span className="ex-tracker-status">Arriving Thursday</span>
        <LinearProgress value={0.6} wavy aria-label="Delivery progress" />
      </div>
      <Timeline
        steps={[
          { title: 'Ordered', note: 'Monday, 10:42', state: 'done' },
          { title: 'Packed', note: 'Tuesday, 08:15 at the Leeds warehouse', state: 'done' },
          { title: 'On its way', note: 'With the courier since Tuesday afternoon', state: 'current' },
          { title: 'Out for delivery', state: 'upcoming' },
          { title: 'Delivered', state: 'upcoming' },
        ]}
      />
      <div className="ex-row-actions">
        <Button variant="tonal" icon={<Icon name="local_shipping" />}>Track parcel</Button>
        <Button variant="text">Change address</Button>
      </div>
    </div>
  );
}

export function TimelinePage() {
  return (
    <ExamplePage
      title="Order tracker"
      intro="Steps joined by a rail. Left plain it reads as an itinerary or a recipe; marked done, current and upcoming it shows how far something has got."
      steps={[
        <>Pass <code>Timeline</code> an array of <code>steps</code>, each with a <code>title</code> and an optional <code>note</code>.</>,
        <>Add a <code>state</code> to show progress: done steps get a check and a filled rail, the current one a ring and <code>aria-current="step"</code>, upcoming ones an outline.</>,
        <>Pair it with a <a href={href('progress-indicators')}>LinearProgress</a> when there is a single number to show as well.</>,
      ]}
      code={`
import { Timeline } from './lib/components/timeline/Timeline';

<Timeline
  steps={[
    { title: 'Ordered', note: 'Monday, 10:42', state: 'done' },
    { title: 'On its way', state: 'current' },
    { title: 'Delivered', state: 'upcoming' },
  ]}
/>
`}
    >
      <TimelineDemo />
    </ExamplePage>
  );
}
