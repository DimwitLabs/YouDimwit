import { useState } from 'react';
import { SideSheet } from '../../lib/components/side-sheet/SideSheet';
import { Button } from '../../lib/components/button/Button';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Icon } from '../../lib/components/icon/Icon';
import { Chip, ChipSet } from '../../lib/components/chip/Chip';
import { Switch } from '../../lib/components/switch/Switch';
import { List, ListItem } from '../../lib/components/list/List';
import './side-sheets.css';

const photos: [string, string, string, string][] = [
  ['Harbour at dawn', 'Tue 14 May, 06:12', 'Harbour', 'primary'],
  ['Market stalls', 'Sat 18 May, 10:40', 'Markets', 'tertiary'],
  ['Old bridge', 'Sun 19 May, 17:05', 'Walks', 'secondary'],
  ['Rain on glass', 'Mon 20 May, 21:30', 'Home', 'primary'],
  ['Night bus', 'Mon 20 May, 23:58', 'Walks', 'tertiary'],
  ['Allotment', 'Wed 22 May, 08:15', 'Home', 'secondary'],
];

function Art({ tone, className }: { tone: string; className?: string }) {
  return <span aria-hidden="true" className={`ss-art ss-art-${tone} ${className ?? ''}`} />;
}

function Filters({ sort, setSort, when, setWhen }: { sort: string; setSort: (s: string) => void; when: string; setWhen: (s: string) => void }) {
  return (
    <>
      <h3 className="ss-section">Sort by</h3>
      <ChipSet label="Sort by">
        {['Newest', 'Oldest', 'Popular'].map((s) => (
          <Chip key={s} variant="filter" selected={sort === s} onClick={() => setSort(s)}>{s}</Chip>
        ))}
      </ChipSet>
      <h3 className="ss-section">Taken</h3>
      <ChipSet label="Taken">
        {['Any time', 'This week', 'This month'].map((s) => (
          <Chip key={s} variant="filter" selected={when === s} onClick={() => setWhen(s)}>{s}</Chip>
        ))}
      </ChipSet>
    </>
  );
}

export function SideSheetsDemo() {
  const [modal, setModal] = useState(false);
  const [detached, setDetached] = useState(false);
  const [standard, setStandard] = useState(true);
  const [details, setDetails] = useState(photos[0]);
  const [sort, setSort] = useState('Newest');
  const [when, setWhen] = useState('Any time');
  const [step, setStep] = useState<'main' | 'advanced'>('main');

  return (
    <>
      <p className="lead">
        Side sheets hold secondary content on the trailing edge. A standard sheet sits beside the page, which stays usable and narrows to make room; a modal sheet is a native modal dialog over a scrim, for small windows. This site's theme panel is a modal one.
      </p>
      <h2>Standard</h2>
      <p>Pick a photo and its details show in the sheet; the info button hides and shows it.</p>
      <div className="ss-window">
        <div className="ss-main">
          <div className="ss-bar">
            <h3 className="ydw-type-title-large">Photos</h3>
            <IconButton icon={<Icon name="info" />} aria-label={standard ? 'Hide details' : 'Show details'} selected={standard} onClick={() => setStandard((o) => !o)} />
          </div>
          <div className="ss-grid">
            {photos.map((p) => (
              <button
                key={p[0]}
                type="button"
                className="ss-photo ydw-focus"
                aria-pressed={details === p}
                onClick={() => {
                  setDetails(p);
                  setStandard(true);
                }}
              >
                <Art tone={p[3]} />
                <span className="ydw-type-label-large">{p[0]}</span>
              </button>
            ))}
          </div>
        </div>
        <SideSheet modal={false} open={standard} onClose={() => setStandard(false)} title="Details">
          <Art tone={details[3]} className="ss-preview" />
          <p className="ydw-type-title-medium ss-name">{details[0]}</p>
          <List aria-label="Photo details" className="ss-meta">
            <ListItem headline={details[1]} supporting="Taken" leading={<Icon name="calendar_today" />} />
            <ListItem headline="f/1.7, 1/250 s, ISO 100" supporting="Camera" leading={<Icon name="photo_camera" />} />
            <ListItem headline="24 MP, 6.1 MB" supporting="Size" leading={<Icon name="image" />} />
            <ListItem headline={details[2]} supporting="Album" leading={<Icon name="photo_album" />} />
          </List>
        </SideSheet>
      </div>

      <h2>Modal</h2>
      <div className="stage stage-row">
        <Button icon={<Icon name="filter_list" />} onClick={() => setModal(true)}>Open modal sheet</Button>
        <Button variant="outlined" onClick={() => setDetached(true)}>Open detached sheet</Button>
        <span className="ydw-type-body-medium">Sorted by {sort.toLowerCase()}, {when.toLowerCase()}</span>
      </div>
      <SideSheet
        open={modal}
        onClose={() => {
          setModal(false);
          setStep('main');
        }}
        title={step === 'main' ? 'Filters' : 'Advanced'}
        onBack={step === 'advanced' ? () => setStep('main') : undefined}
        actions={
          <>
            <Button onClick={() => setModal(false)}>Apply</Button>
            <Button variant="outlined" onClick={() => setModal(false)}>Cancel</Button>
          </>
        }
      >
        {step === 'main' ? (
          <>
            <Filters sort={sort} setSort={setSort} when={when} setWhen={setWhen} />
            <List className="ss-more">
              <ListItem headline="Advanced filters" supporting="Starred, archived" leading={<Icon name="tune" />} trailing={<Icon name="chevron_right" />} onClick={() => setStep('advanced')} />
            </List>
          </>
        ) : (
          <div className="ss-switches">
            <Switch label="Only starred" />
            <Switch label="Include archived" />
            <Switch label="Hide screenshots" />
          </div>
        )}
      </SideSheet>
      <SideSheet open={detached} onClose={() => setDetached(false)} title="Filters" detached>
        <Filters sort={sort} setSort={setSort} when={when} setWhen={setWhen} />
      </SideSheet>
    </>
  );
}
