import { useState } from 'react';
import { Card } from '../../lib/components/card/Card';
import { Button } from '../../lib/components/button/Button';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Chip, ChipSet } from '../../lib/components/chip/Chip';
import { Divider } from '../../lib/components/divider/Divider';
import { Icon } from '../../lib/components/icon/Icon';

const variants = ['elevated', 'filled', 'outlined'] as const;
const name = (v: string) => v[0].toUpperCase() + v.slice(1);
const muted = { color: 'var(--md-sys-color-on-surface-variant)' };
const media = (hue: string) => (
  <div aria-hidden="true" style={{ height: 120, background: `linear-gradient(135deg, var(--md-sys-color-${hue}-container), var(--md-sys-color-${hue}))` }} />
);

export function CardsDemo() {
  const [saved, setSaved] = useState(false);
  const [time, setTime] = useState('7 pm');
  const [opened, setOpened] = useState('');
  return (
    <>
      <p className="lead">
        Elevated, filled and outlined cards work the same way and differ only in how they sit on the page. A card is either one large target,
        or a container whose buttons, chips and links act on their own.
      </p>

      <h2>Variants</h2>
      <div className="stage stage-grid">
        {variants.map((v, i) => (
          <Card key={v} variant={v}>
            {media(['primary', 'secondary', 'tertiary'][i])}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: 16 }}>
              <div style={{ display: 'flex', alignItems: 'start', gap: 8 }}>
                <div style={{ flex: 1 }}>
                  <div className="ydw-type-title-medium">{name(v)} card</div>
                  <div className="ydw-type-body-small" style={muted}>Subhead</div>
                </div>
                <IconButton icon={<Icon name="more_vert" />} aria-label="More options" />
              </div>
              <p className="ydw-type-body-medium" style={{ ...muted, margin: '4px 0 12px' }}>
                {['Lifted from the page by a soft shadow.', 'The quietest option: a tinted fill and no edge.', 'A clear edge, for the most separation.'][i]}
              </p>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                <Button variant="outlined">Later</Button>
                <Button>Open</Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <h2>One target</h2>
      <p>The whole card is a link or a button, with a state layer, ripple and focus ring.</p>
      <div className="stage stage-grid">
        {variants.map((v) => (
          <Card key={v} variant={v} href="#cards" style={{ padding: 16, minHeight: 112, justifyContent: 'flex-end', gap: 4 }}>
            <Icon name="arrow_outward" style={{ color: 'var(--md-sys-color-primary)' }} />
            <span className="ydw-type-title-medium">{name(v)} link</span>
          </Card>
        ))}
        <Card variant="filled" onClick={() => setOpened(opened ? '' : 'Opened')} style={{ padding: 16, minHeight: 112, justifyContent: 'flex-end', gap: 4 }}>
          <Icon name="touch_app" style={{ color: 'var(--md-sys-color-primary)' }} />
          <span className="ydw-type-title-medium">{opened || 'Button card'}</span>
        </Card>
      </div>

      <h2>States</h2>
      <p>Hover, focus and press show on the cards above. Disabled cards dim their content; a picked-up card rises while it moves.</p>
      <div className="stage stage-grid">
        {variants.map((v) => (
          <Card key={v} variant={v} href="#cards" disabled style={{ padding: 16, minHeight: 96 }}>
            <span className="ydw-type-title-medium">{name(v)}, disabled</span>
          </Card>
        ))}
        {variants.map((v) => (
          <Card key={`${v}-drag`} variant={v} dragged style={{ padding: 16, minHeight: 96, flexDirection: 'row', alignItems: 'start', gap: 8 }}>
            <Icon name="drag_indicator" style={muted} />
            <span className="ydw-type-title-medium">{name(v)}, picked up</span>
          </Card>
        ))}
      </div>

      <h2>Content and controls</h2>
      <p>Cards can hold icon buttons, chips, links and dividers. An inset divider separates related content; a full-width one separates the actions.</p>
      <div className="stage stage-grid">
        <Card variant="outlined">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 16 }}>
            <span aria-hidden="true" style={{ width: 40, height: 40, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'var(--md-sys-color-tertiary-container)', color: 'var(--md-sys-color-on-tertiary-container)' }}>
              <Icon name="restaurant" />
            </span>
            <div style={{ flex: 1 }}>
              <div className="ydw-type-title-medium">Harbour Kitchen</div>
              <div className="ydw-type-body-small" style={muted}>Seafood · 0.8 km</div>
            </div>
            <IconButton icon={<Icon name="bookmark" filled={saved} />} aria-label="Save" selected={saved} onClick={() => setSaved(!saved)} />
          </div>
          <Divider inset="both" />
          <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <span className="ydw-type-title-small">Tonight</span>
            <ChipSet label="Table time">
              {['6 pm', '7 pm', '8:30 pm'].map((t) => (
                <Chip key={t} variant="filter" selected={time === t} onClick={() => setTime(t)}>{t}</Chip>
              ))}
            </ChipSet>
            <span className="ydw-type-body-medium" style={muted}>
              Read the <a href="#cards" style={{ color: 'var(--md-sys-color-primary)' }}>menu and allergy notes</a> before you book.
            </span>
          </div>
          <Divider />
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, padding: '8px 16px' }}>
            <Button variant="text">Call</Button>
            <Button variant="tonal">Book {time}</Button>
          </div>
        </Card>
        <Card variant="filled" style={{ flexDirection: 'row' }}>
          <div aria-hidden="true" style={{ width: 96, flex: 'none', background: 'linear-gradient(160deg, var(--md-sys-color-secondary-container), var(--md-sys-color-secondary))' }} />
          <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span className="ydw-type-title-medium">Horizontal</span>
            <span className="ydw-type-body-medium" style={muted}>A compact card with the media at its side, handy in narrow columns.</span>
          </div>
        </Card>
      </div>
    </>
  );
}
