import { DisplayHeader, FactChip } from '../../../lib/components/display-header/DisplayHeader';
import { Button } from '../../../lib/components/button/Button';
import { Divider } from '../../../lib/components/divider/Divider';
import { Icon } from '../../../lib/components/icon/Icon';
import { ExamplePage } from '../Frame';
import { href } from '../../router';

export function DisplayHeaderDemo() {
  return (
    <>
      <DisplayHeader
        overline="Course · 6 lessons"
        title="Watercolour from scratch"
        subtitle="Washes, layering and colour mixing, one small painting at a time."
        facts={
          <>
            <FactChip icon="schedule">4 hours</FactChip>
            <FactChip icon="signal_cellular_alt">Beginner</FactChip>
            <FactChip icon="translate">English</FactChip>
          </>
        }
      />
      <div className="ex-row-actions">
        <Button icon={<Icon name="play_arrow" />}>Start lesson one</Button>
        <Button variant="outlined" icon={<Icon name="bookmark" />}>Save</Button>
      </div>
      <Divider />
      <DisplayHeader
        align="center"
        overline="Release notes"
        title="Version 4.2"
        subtitle="Offline mode, faster search and a calmer inbox."
        facts={<FactChip icon="new_releases">12 March</FactChip>}
      />
    </>
  );
}

export function DisplayHeaderPage() {
  return (
    <ExamplePage
      title="Course header"
      intro="The top of a screen set in display type: a small overline names the kind of thing, the title says what it is, and fact chips carry the details people scan for."
      steps={[
        <><code>DisplayHeader</code> takes an <code>overline</code>, <code>title</code>, <code>subtitle</code> and <code>facts</code>. The title uses the display <a href={href('typography')}>type scale</a> and shrinks with its container.</>,
        <>Fill <code>facts</code> with <code>FactChip</code>s: static, outlined, icon first. Use <a href={href('chips')}>Chips</a> instead when they do something.</>,
        <>Set <code>align="center"</code> for a landing or an announcement; keep it at the start for detail screens.</>,
      ]}
      code={`
import { DisplayHeader, FactChip } from './lib/components/display-header/DisplayHeader';

<DisplayHeader
  overline="Course · 6 lessons"
  title="Watercolour from scratch"
  subtitle="Washes, layering and colour mixing."
  facts={<>
    <FactChip icon="schedule">4 hours</FactChip>
    <FactChip icon="signal_cellular_alt">Beginner</FactChip>
  </>}
/>
`}
    >
      <DisplayHeaderDemo />
    </ExamplePage>
  );
}
