import { useState } from 'react';
import { Button } from '../../lib/components/button/Button';
import { Icon } from '../../lib/components/icon/Icon';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { SegmentedButton, type Segment } from '../../lib/components/segmented-button/SegmentedButton';
import { Stat, StatGroup } from '../../lib/components/stat/Stat';
import { TextField } from '../../lib/components/text-field/TextField';
import './pieces.css';

/** Sections for options that go beyond M3, each shown at the end of the page of the component it belongs to. */
export function DangerButtons() {
  return (
    <>
      <h2>Danger tone</h2>
      <p>Not in M3: <code>tone="danger"</code> draws any variant in the error colours, for the action that deletes or cannot be undone.</p>
      <div className="stage">
        <div className="stage-row">
          <Button tone="danger">Delete</Button>
          <Button tone="danger" variant="tonal">Delete</Button>
          <Button tone="danger" variant="outlined">Delete</Button>
          <Button tone="danger" variant="text">Delete</Button>
          <IconButton tone="danger" icon={<Icon name="delete" />} aria-label="Delete" />
          <IconButton tone="danger" variant="tonal" icon={<Icon name="delete" />} aria-label="Delete" />
          <IconButton tone="danger" variant="filled" icon={<Icon name="delete" />} aria-label="Delete" />
        </div>
      </div>
    </>
  );
}

export function ValueFirstStats() {
  return (
    <>
      <h2>Value first: box, tile and plain</h2>
      <p>Three more looks put the figure above its label, for when the number is what the eye should land on. <code>columns</code> fixes how many sit in a row.</p>
      <div className="stage">
        <div className="stage-col">
        <span className="stage-label">Box</span>
        <StatGroup look="box" columns={4} label="Spending">
          <Stat label="Today" value="₹1,240" sub="6 payments" />
          <Stat label="This week" value="₹9,800" sub="31 payments" />
          <Stat label="This month" value="₹52,300" sub="Under budget" valueTone="primary" />
          <Stat label="Overdue" value="2" sub="Since Friday" valueTone="error" />
        </StatGroup>
        <span className="stage-label">Tile</span>
        <StatGroup look="tile" columns={3} label="Study">
          <Stat label="notes" value="48" valueTone="primary" />
          <Stat label="quizzes" value="6" valueTone="primary" />
          <Stat label="day streak" value="9" valueTone="primary" />
        </StatGroup>
        <span className="stage-label">Plain</span>
        <StatGroup look="plain" columns={3} label="Holding">
          <Stat label="Folio" value="1234 / 56" />
          <Stat label="Units" value="412.08" />
          <Stat label="Since" value="Mar 2021" />
        </StatGroup>
</div>
      </div>
    </>
  );
}

export function SoftAndStickerFields() {
  return (
    <>
      <h2>Soft and sticker</h2>
      <p>
        Not in M3. <code>soft</code> keeps its label above a fully rounded box; <code>sticker</code> is a single bold field for the one thing a screen asks for.
        Both take a button inside through <code>trailing</code>, and <code>reveal</code> adds a show-and-hide button to a password.
      </p>
      <div className="stage">
        <span className="stage-label">Soft</span>
        <div className="stage-grid">
          <TextField variant="soft" label="Display name" defaultValue="Ada Lovelace" supporting="Shown on your notes" />
          <TextField variant="soft" label="Email" defaultValue="ada@" error="Enter a full email address" />
          <TextField variant="soft" label="Password" type="password" reveal defaultValue="correct horse" supporting="Press the eye to check it" />
        </div>
        <span className="stage-label">Sticker, with and without a button inside</span>
        <div className="stage-grid">
          <TextField variant="sticker" label="Paste a video link" trailing={<Button>Start</Button>} />
          <TextField variant="sticker" label="Paste a video link" />
        </div>
        <span className="stage-label">Reveal on a standard field</span>
        <div className="stage-grid">
          <TextField label="Password" type="password" reveal defaultValue="correct horse" />
        </div>
      </div>
    </>
  );
}

const range: Segment[] = [{ value: 'past', label: 'Past' }, { value: 'present', label: 'Present' }, { value: 'future', label: 'Future' }];
const counted: Segment[] = [{ value: 'past', label: 'Past', count: 12 }, { value: 'present', label: 'Present', count: 4 }, { value: 'future', label: 'Future', count: 7 }];

function Track(props: { segments: Segment[]; label: string; thumb?: 'flush' | 'inset' | 'raised'; size?: 's' | 'm' }) {
  const [v, setV] = useState(props.segments[0].value);
  return <SegmentedButton variant="track" aria-label={props.label} segments={props.segments} thumb={props.thumb} size={props.size} value={v} onChange={setV} />;
}

export function SegmentedTracks() {
  return (
    <>
      <h2>Track</h2>
      <p>Not in M3: the options sit in one rounded track. The picked one fills it edge to edge, or sits inside it as a tinted or raised thumb. Segments can carry a count.</p>
      <div className="stage">
        <div className="stage-col">
        <span className="stage-label">Flush</span>
        <div><Track label="Range" segments={range} /></div>
        <div><Track label="Range, with counts" segments={counted} /></div>
        <div><Track label="Period" size="s" segments={['1M', '3M', '1Y', 'All'].map((value) => ({ value, label: value }))} /></div>
        <span className="stage-label">Inset and raised</span>
        <div><Track label="Range, inset" thumb="inset" segments={range} /></div>
        <div><Track label="Theme" thumb="raised" segments={['Auto', 'Light', 'Dark'].map((value) => ({ value, label: value }))} /></div>
</div>
      </div>
    </>
  );
}

