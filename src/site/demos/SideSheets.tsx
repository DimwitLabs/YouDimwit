import { useEffect, useState } from 'react';
import { SideSheet } from '../../lib/components/side-sheet/SideSheet';
import { BottomSheet } from '../../lib/components/bottom-sheet/BottomSheet';
import { NavigationRail, NavigationRailItem } from '../../lib/components/navigation-rail/NavigationRail';
import { TopAppBar } from '../../lib/components/app-bar/TopAppBar';
import { Button } from '../../lib/components/button/Button';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Icon } from '../../lib/components/icon/Icon';
import { Fab } from '../../lib/components/fab/Fab';
import { Chip, ChipSet } from '../../lib/components/chip/Chip';
import { Switch } from '../../lib/components/switch/Switch';
import { List, ListItem } from '../../lib/components/list/List';
import { Frame, useWidth } from '../examples/Frame';
import { PhoneStatus } from './PhoneStatus';
import { href } from '../router';
import './side-sheets.css';

type Photo = [string, string, string, string];

const photos: Photo[] = [
  ['Harbour at dawn', 'Tue 14 May, 06:12', 'Harbour', 'primary'],
  ['Market stalls', 'Sat 18 May, 10:40', 'Markets', 'tertiary'],
  ['Old bridge', 'Sun 19 May, 17:05', 'Walks', 'secondary'],
  ['Rain on glass', 'Mon 20 May, 21:30', 'Home', 'primary'],
  ['Night bus', 'Mon 20 May, 23:58', 'Walks', 'tertiary'],
  ['Allotment', 'Wed 22 May, 08:15', 'Home', 'secondary'],
  ['Ferry wake', 'Thu 23 May, 12:20', 'Harbour', 'secondary'],
  ['Bakery queue', 'Sat 25 May, 08:02', 'Markets', 'primary'],
  ['Lighthouse', 'Sun 26 May, 19:44', 'Walks', 'tertiary'],
];

function Art({ tone, className }: { tone: string; className?: string }) {
  return <span aria-hidden="true" className={`ss-art ss-art-${tone} ${className ?? ''}`} />;
}

function Grid({ picked, onPick }: { picked?: Photo; onPick?: (p: Photo) => void }) {
  return (
    <div className="ss-grid">
      {photos.map((p) => (
        <button key={p[0]} type="button" className="ss-photo ydw-focus" aria-pressed={picked === p} onClick={() => onPick?.(p)}>
          <Art tone={p[3]} />
          <span className="ydw-type-label-large">{p[0]}</span>
        </button>
      ))}
    </div>
  );
}

function Details({ photo }: { photo: Photo }) {
  return (
    <>
      <p className="ydw-type-title-medium ss-name">{photo[0]}</p>
      <p className="ydw-type-body-medium ss-when">
        {photo[1]}, in {photo[2]}
      </p>
      <Art tone={photo[3]} className="ss-preview" />
      <List aria-label="Photo details" className="ss-meta">
        <ListItem headline="Lisbon, Portugal" supporting="Location" leading={<Icon name="location_on" />} />
        <ListItem headline="f/1.7, 1/250 s, ISO 100" supporting="Camera" leading={<Icon name="photo_camera" />} />
        <ListItem headline="24 MP, 6.1 MB" supporting="Size" leading={<Icon name="image" />} />
        <ListItem headline="Main camera, 24 mm" supporting="Lens" leading={<Icon name="camera" />} />
      </List>
    </>
  );
}

function Filters() {
  const [sort, setSort] = useState('Newest');
  const [when, setWhen] = useState('Any time');
  return (
    <>
      <h3 className="ss-section">Sort by</h3>
      <ChipSet label="Sort by">
        {['Newest', 'Oldest', 'Popular'].map((s) => (
          <Chip key={s} variant="filter" selected={sort === s} onClick={() => setSort(s)}>
            {s}
          </Chip>
        ))}
      </ChipSet>
      <h3 className="ss-section">Taken</h3>
      <ChipSet label="Taken">
        {['Any time', 'This week', 'This month'].map((s) => (
          <Chip key={s} variant="filter" selected={when === s} onClick={() => setWhen(s)}>
            {s}
          </Chip>
        ))}
      </ChipSet>
    </>
  );
}

function FilterSheet({ open, onClose, detached }: { open: boolean; onClose: () => void; detached?: boolean }) {
  const [step, setStep] = useState<'main' | 'advanced'>('main');
  const close = () => {
    onClose();
    setStep('main');
  };
  return (
    <SideSheet
      contained
      detached={detached}
      open={open}
      onClose={close}
      title={step === 'main' ? 'Filters' : 'Advanced'}
      onBack={step === 'advanced' ? () => setStep('main') : undefined}
      actions={
        <>
          <Button onClick={close}>Apply</Button>
          <Button variant="outlined" onClick={close}>
            Cancel
          </Button>
        </>
      }
    >
      {step === 'main' ? (
        <>
          <Filters />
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
  );
}

const sections: [string, string][] = [
  ['photo_library', 'Photos'],
  ['photo_album', 'Albums'],
  ['group', 'Sharing'],
  ['delete', 'Bin'],
];

function PhotosRail() {
  const [at, setAt] = useState('Photos');
  return (
    <NavigationRail
      aria-label="Photos"
      className="ex-window-rail"
      header={
        <>
          <IconButton icon={<Icon name="menu" />} aria-label="Menu" />
          <Fab icon={<Icon name="add_photo_alternate" />} aria-label="Upload" lowered color="tertiary-container" />
        </>
      }
    >
      {sections.map(([icon, label]) => (
        <NavigationRailItem key={label} icon={<Icon name={icon} />} label={label} active={at === label} onClick={() => setAt(label)} />
      ))}
    </NavigationRail>
  );
}

function DetailsWindow() {
  const [win, width] = useWidth();
  const wide = width >= 840;
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState(photos[0]);
  // Open beside the photos on a wide window only: a modal sheet open on load would take the page's focus.
  useEffect(() => {
    if (wide) setOpen(true);
  }, [wide]);
  return (
    <Frame title="Details beside the photos, modal when narrow" edge>
      <div ref={win} className="ex-window ss-window">
        <PhotosRail />
        <div className="ex-window-pane">
          <TopAppBar
            variant="small"
            title="Photos"
            subtitle="May"
            trailing={<IconButton icon={<Icon name="info" />} aria-label={open ? 'Hide details' : 'Show details'} selected={open} onClick={() => setOpen((o) => !o)} />}
          />
          <div className="ex-window-scroll">
            <Grid
              picked={picked}
              onPick={(p) => {
                setPicked(p);
                setOpen(true);
              }}
            />
          </div>
        </div>
        <SideSheet modal="auto" contained open={open} onClose={() => setOpen(false)} title="Details">
          <Details photo={picked} />
        </SideSheet>
      </div>
    </Frame>
  );
}

function FiltersWindow({ detached }: { detached: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <Frame title="Filters in a modal sheet" edge>
      <div className="ex-window ss-window">
        <PhotosRail />
        <div className="ex-window-pane">
          <TopAppBar
            variant="small"
            title="Photos"
            subtitle="May"
            trailing={<IconButton icon={<Icon name="filter_list" />} aria-label="Filters" onClick={() => setOpen(true)} />}
          />
          <div className="ex-window-scroll">
            <Grid />
          </div>
        </div>
        <FilterSheet open={open} onClose={() => setOpen(false)} detached={detached} />
      </div>
    </Frame>
  );
}

function SheetPhone() {
  const [open, setOpen] = useState(false);
  return (
    <figure className="phone">
      <figcaption className="stage-label">Modal side sheet</figcaption>
      <div className="phone-screen ss-phone">
        <PhoneStatus />
        <TopAppBar variant="small" title="Photos" trailing={<IconButton icon={<Icon name="filter_list" />} aria-label="Filters" onClick={() => setOpen(true)} />} />
        <div className="phone-scroll">
          <Grid />
        </div>
        <FilterSheet open={open} onClose={() => setOpen(false)} />
      </div>
    </figure>
  );
}

function BottomSheetPhone() {
  const [picked, setPicked] = useState(photos[1]);
  return (
    <figure className="phone">
      <figcaption className="stage-label">The same details in a bottom sheet</figcaption>
      <div className="phone-screen ss-phone">
        <PhoneStatus />
        <TopAppBar variant="small" title="Photos" />
        <div className="phone-scroll ss-under-sheet">
          <Grid picked={picked} onPick={setPicked} />
        </div>
        <BottomSheet variant="standard" open peekHeight={104} aria-label="Details" style={{ position: 'absolute' }}>
          <div className="ss-bottom-details">
            <Details photo={picked} />
          </div>
        </BottomSheet>
      </div>
    </figure>
  );
}

export function SideSheetsDemo() {
  const [detached, setDetached] = useState(false);
  return (
    <>
      <p className="lead">
        Side sheets hold secondary content on the trailing edge. A standard sheet sits beside the page, which stays usable and narrows to make room; a modal sheet blocks the
        page behind a scrim until it is dismissed. This site's theme panel is one that switches between the two.
      </p>
      <h2>On wider windows</h2>
      <p>
        Standard side sheets belong to medium and expanded windows. When one opens, the body narrows by the sheet's width and keeps its margin, so the page stays in use: pick a
        photo and its details follow. With <code>modal="auto"</code> the sheet measures the row it sits in and turns modal below 840px; switch the preview to tablet or phone
        and it slides over the photos instead.
      </p>
      <DetailsWindow />
      <p>
        A modal sheet suits controls that change the whole page, such as filters, at any size: it holds the choices until they are applied. It can carry a back button for a
        second level and actions at the bottom. Detached, it sits 16px in from the window's edges with all its corners rounded.
      </p>
      <Switch label="Detached" checked={detached} onChange={(e) => setDetached(e.target.checked)} />
      <FiltersWindow detached={detached} />
      <h2>On a phone</h2>
      <p>
        Compact windows have no room for a standard sheet, so the sheet opens modal over the page. Where the content would read as well from the bottom, a{' '}
        <a href={href('bottom-sheets')}>bottom sheet</a> is the more natural fit for a phone held in one hand.
      </p>
      <div className="phone-grid">
        <SheetPhone />
        <BottomSheetPhone />
      </div>
    </>
  );
}
