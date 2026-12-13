import { useState } from 'react';
import { TopAppBar } from '../../lib/components/app-bar/TopAppBar';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Icon } from '../../lib/components/icon/Icon';

function Scroller({ variant }: { variant: 'small' | 'medium' | 'large' }) {
  const [el, setEl] = useState<HTMLDivElement | null>(null);
  return (
    <div ref={setEl} className="stage" style={{ padding: 0, height: 320, overflowY: 'auto', background: 'var(--md-sys-color-surface)', outline: '1px solid var(--md-sys-color-outline-variant)' }}>
      <TopAppBar
        variant={variant}
        title="Ingredients"
        subtitle={variant === 'small' ? undefined : '12 items'}
        scrollTarget={el}
        leading={<IconButton icon={<Icon name="arrow_back" />} aria-label="Back" />}
        trailing={
          <>
            <IconButton icon={<Icon name="search" />} aria-label="Search" />
            <IconButton icon={<Icon name="more_vert" />} aria-label="More" />
          </>
        }
      />
      <div style={{ padding: '8px 16px 400px' }} className="ydw-type-body-large">
        Scroll inside this box. Flexible bars collapse to the small bar, and the title narrows on its width axis on the way, landing at normal width at both ends.
      </div>
    </div>
  );
}

export function AppBarsDemo() {
  return (
    <>
      <p className="lead">Small, medium flexible and large flexible top app bars. This page's own title bar is a large one: scroll the page to see it collapse.</p>
      {(['small', 'medium', 'large'] as const).map((v) => (
        <section key={v}>
          <h2>{v[0].toUpperCase() + v.slice(1)}</h2>
          <Scroller variant={v} />
        </section>
      ))}
    </>
  );
}
