import { AgendaDay, AgendaItem } from '../../../lib/components/date-agenda/DateAgenda';
import { ShapeBadge } from '../../../lib/components/shape-badge/ShapeBadge';
import { ThemeProvider, useTheme } from '../../../lib/theme/ThemeProvider';
import { useSnackbar } from '../../../lib/components/snackbar/Snackbar';
import type { MaterialShapeName } from '../../../lib/shapes';
import { ExamplePage } from '../Frame';
import { href } from '../../router';

interface Entry {
  time: string;
  title: string;
  place: string;
  icon: string;
  shape: MaterialShapeName;
  seed?: string;
}

const days: { day: number; weekday: string; month: string; entries: Entry[] }[] = [
  {
    day: 9, weekday: 'Tuesday', month: 'March',
    entries: [
      { time: '9:00 am', title: 'Design review', place: 'Room 4B', icon: 'draw', shape: 'cookie9Sided' },
      { time: '6:30 pm', title: 'Pottery class', place: 'Kiln Studio', icon: 'palette', shape: 'flower', seed: '#a2562c' },
    ],
  },
  {
    day: 10, weekday: 'Wednesday', month: 'March',
    entries: [
      { time: '8:15 am', title: 'Dentist', place: 'Hill Street Clinic', icon: 'medical_services', shape: 'clover4Leaf', seed: '#1d7b74' },
    ],
  },
  {
    day: 12, weekday: 'Friday', month: 'March',
    entries: [
      { time: '11:00 am', title: 'Quarterly planning', place: 'Video call', icon: 'groups', shape: 'sunny' },
      { time: '7:00 pm', title: 'Dinner with Sam', place: 'Juniper', icon: 'restaurant', shape: 'puffy', seed: '#b0476b' },
    ],
  },
];

export function AgendaDemo() {
  const site = useTheme();
  const show = useSnackbar();
  return (
    <div className="ex-agenda">
      {days.map((d) => (
        <AgendaDay key={d.day} day={d.day} weekday={d.weekday} month={d.month}>
          {d.entries.map((e) => (
            <ThemeProvider key={e.title} {...site} seed={e.seed ?? site.seed} className="ex-scoped">
              <AgendaItem
                time={e.time}
                title={e.title}
                place={e.place}
                leading={<ShapeBadge shape={e.shape} icon={e.icon} size={52} tone="surface" />}
                onClick={() => show(`Opening ${e.title}`)}
              />
            </ThemeProvider>
          ))}
        </AgendaDay>
      ))}
    </div>
  );
}

export function AgendaPage() {
  return (
    <ExamplePage
      title="This week"
      intro="Days headed by a large date numeral, each with its entries on tinted cards. The numeral gives the eye an anchor when scrolling a long list."
      steps={[
        <><code>AgendaDay</code> sets the day of the month in display type beside the weekday and month, and names the section for screen readers.</>,
        <><code>AgendaItem</code> is a filled <a href={href('cards')}>Card</a> in <code>primary-container</code> with a time, a title and an optional place; give it <code>onClick</code> or <code>href</code> and an arrow appears.</>,
        <>Personal entries here wrap their item in a <a href={href('example-scoped-colour')}>scoped ThemeProvider</a>, so they stand apart from work.</>,
        <>The days sit in a grid that becomes columns once the container is wide enough.</>,
      ]}
      code={`
import { AgendaDay, AgendaItem } from './lib/components/date-agenda/DateAgenda';
import { ShapeBadge } from './lib/components/shape-badge/ShapeBadge';

<AgendaDay day={10} weekday="Wednesday" month="March">
  <AgendaItem
    time="8:15 am"
    title="Dentist"
    place="Hill Street Clinic"
    leading={<ShapeBadge shape="clover4Leaf" icon="medical_services" tone="surface" />}
    onClick={open}
  />
</AgendaDay>
`}
    >
      <AgendaDemo />
    </ExamplePage>
  );
}
