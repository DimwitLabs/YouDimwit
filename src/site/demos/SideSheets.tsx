import { useState } from 'react';
import { SideSheet } from '../../lib/components/side-sheet/SideSheet';
import { Button } from '../../lib/components/button/Button';
import { Chip, ChipSet } from '../../lib/components/chip/Chip';

export function SideSheetsDemo() {
  const [open, setOpen] = useState(false);
  const [sort, setSort] = useState('Newest');
  return (
    <>
      <p className="lead">A modal side sheet is a native modal dialog: focus moves in and back, Esc and the back gesture close it. This site's theme panel is one.</p>
      <div className="stage stage-row">
        <Button onClick={() => setOpen(true)}>Open side sheet</Button>
        <span className="ydw-type-body-medium">Sort: {sort}</span>
      </div>
      <SideSheet
        open={open}
        onClose={() => setOpen(false)}
        title="Filters"
        actions={
          <>
            <Button onClick={() => setOpen(false)}>Apply</Button>
            <Button variant="outlined" onClick={() => setOpen(false)}>Cancel</Button>
          </>
        }
      >
        <ChipSet label="Sort">
          {['Newest', 'Oldest', 'Popular'].map((s) => (
            <Chip key={s} variant="filter" selected={sort === s} onClick={() => setSort(s)}>{s}</Chip>
          ))}
        </ChipSet>
      </SideSheet>
    </>
  );
}
