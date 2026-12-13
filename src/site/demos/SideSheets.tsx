import { useState } from 'react';
import { SideSheet } from '../../lib/components/side-sheet/SideSheet';
import { Button } from '../../lib/components/button/Button';
import { Chip, ChipSet } from '../../lib/components/chip/Chip';
import { Switch } from '../../lib/components/switch/Switch';

const photos = ['Harbour at dawn', 'Market stalls', 'Old bridge', 'Rain on glass', 'Night bus', 'Allotment'];

function Filters({ sort, setSort }: { sort: string; setSort: (s: string) => void }) {
  return (
    <ChipSet label="Sort">
      {['Newest', 'Oldest', 'Popular'].map((s) => (
        <Chip key={s} variant="filter" selected={sort === s} onClick={() => setSort(s)}>{s}</Chip>
      ))}
    </ChipSet>
  );
}

export function SideSheetsDemo() {
  const [modal, setModal] = useState(false);
  const [detached, setDetached] = useState(false);
  const [standard, setStandard] = useState(true);
  const [details, setDetails] = useState<string | null>(null);
  const [sort, setSort] = useState('Newest');
  const [step, setStep] = useState<'main' | 'advanced'>('main');

  return (
    <>
      <p className="lead">
        Side sheets hold secondary content on the trailing edge. A standard sheet sits beside the page, which stays usable and narrows to make room; a modal sheet is a native modal dialog over a scrim, for small windows. This site's theme panel is a modal one.
      </p>
      <h2>Standard</h2>
      <div className="stage stage-row">
        <Button variant="tonal" onClick={() => setStandard((o) => !o)}>{standard ? 'Hide details' : 'Show details'}</Button>
      </div>
      <div className="stage" style={{ padding: 0, display: 'flex', height: 360, overflow: 'hidden' }}>
        <div style={{ flex: 1, minWidth: 0, padding: 16, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: 8, alignContent: 'start', overflowY: 'auto' }}>
          {photos.map((p) => (
            <button
              key={p}
              type="button"
              className="ydw-type-label-large ydw-focus"
              onClick={() => {
                setDetails(p);
                setStandard(true);
              }}
              style={{
                height: 96,
                border: 0,
                borderRadius: 12,
                cursor: 'pointer',
                background: details === p ? 'var(--md-sys-color-secondary-container)' : 'var(--md-sys-color-surface-container-high)',
                color: 'var(--md-sys-color-on-surface)',
              }}
            >
              {p}
            </button>
          ))}
        </div>
        <SideSheet modal={false} open={standard} onClose={() => setStandard(false)} title="Details">
          <p className="ydw-type-body-medium">{details ?? 'Pick a photo to see its details here. The grid stays usable while this is open.'}</p>
          {details && <p className="ydw-type-body-medium">Taken on a Tuesday, 24 megapixels, stored in Albums.</p>}
        </SideSheet>
      </div>

      <h2>Modal</h2>
      <div className="stage stage-row">
        <Button onClick={() => setModal(true)}>Open modal sheet</Button>
        <Button variant="outlined" onClick={() => setDetached(true)}>Open detached sheet</Button>
        <span className="ydw-type-body-medium">Sort: {sort}</span>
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
          <div style={{ display: 'grid', gap: 24, justifyItems: 'start' }}>
            <Filters sort={sort} setSort={setSort} />
            <Button variant="text" onClick={() => setStep('advanced')}>Advanced filters</Button>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 16 }}>
            <Switch label="Only starred" />
            <Switch label="Include archived" />
          </div>
        )}
      </SideSheet>
      <SideSheet open={detached} onClose={() => setDetached(false)} title="Filters" detached>
        <Filters sort={sort} setSort={setSort} />
      </SideSheet>
    </>
  );
}
