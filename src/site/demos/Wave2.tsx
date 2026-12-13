import { useState } from 'react';
import { ButtonGroup } from '../../lib/components/button-group/ButtonGroup';
import { Button } from '../../lib/components/button/Button';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Icon } from '../../lib/components/icon/Icon';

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
