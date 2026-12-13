import { useState } from 'react';
import { NavigationBar, NavigationBarItem } from '../../lib/components/navigation-bar/NavigationBar';
import { ButtonGroup } from '../../lib/components/button-group/ButtonGroup';
import { Button } from '../../lib/components/button/Button';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Badge } from '../../lib/components/badge/Badge';
import { Icon } from '../../lib/components/icon/Icon';

const dests = [
  ['home', 'Home'],
  ['explore', 'Explore'],
  ['bookmarks', 'Saved'],
  ['person', 'Profile'],
];

export function NavigationBarDemo() {
  const [active, setActive] = useState('Home');
  return (
    <>
      <p className="lead">Three to five destinations along the bottom of compact windows. On medium windows the label moves beside the icon.</p>
      {[false, true].map((horizontal) => (
        <section key={String(horizontal)}>
          <h2>{horizontal ? 'Horizontal items' : 'Vertical items'}</h2>
          <div className="stage" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ height: 120, display: 'grid', placeItems: 'center' }} className="ydw-type-body-large">{active}</div>
            <NavigationBar aria-label="Main" horizontal={horizontal}>
              {dests.map(([icon, label]) => (
                <NavigationBarItem key={label} icon={<Icon name={icon} />} label={label} active={active === label} onClick={() => setActive(label)} badge={label === 'Saved' ? <Badge value={4} label="4 new" /> : undefined} />
              ))}
            </NavigationBar>
          </div>
        </section>
      ))}
    </>
  );
}

export function ButtonGroupsDemo() {
  const [format, setFormat] = useState<Record<string, boolean>>({ bold: true });
  const [range, setRange] = useState('Week');
  return (
    <>
      <p className="lead">Standard groups space buttons apart, and a pressed button widens while its neighbours give way. Connected groups replace segmented buttons.</p>
      <h2>Standard</h2>
      <div className="stage stage-col">
        <ButtonGroup aria-label="Formatting">
          {[['bold', 'format_bold'], ['italic', 'format_italic'], ['underline', 'format_underlined']].map(([f, icon]) => (
            <IconButton key={f} variant="tonal" icon={<Icon name={icon} />} aria-label={f} selected={!!format[f]} onClick={() => setFormat((s) => ({ ...s, [f]: !s[f] }))} />
          ))}
        </ButtonGroup>
        <ButtonGroup aria-label="Playback">
          <Button variant="tonal" icon={<Icon name="skip_previous" />}>Back</Button>
          <Button icon={<Icon name="play_arrow" />}>Play</Button>
          <Button variant="tonal" icon={<Icon name="skip_next" />}>Next</Button>
        </ButtonGroup>
      </div>
      <h2>Connected</h2>
      <div className="stage" style={{ maxWidth: 420 }}>
        <ButtonGroup connected aria-label="Range">
          {['Day', 'Week', 'Month', 'Year'].map((r) => (
            <Button key={r} variant="tonal" selected={range === r} onClick={() => setRange(r)}>{r}</Button>
          ))}
        </ButtonGroup>
      </div>
    </>
  );
}
