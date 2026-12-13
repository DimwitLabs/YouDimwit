import { useState } from 'react';
import { Card } from '../../lib/components/card/Card';
import { Button } from '../../lib/components/button/Button';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Chip, ChipSet } from '../../lib/components/chip/Chip';
import { Divider } from '../../lib/components/divider/Divider';
import { Icon } from '../../lib/components/icon/Icon';
import './cards.css';

const variants = ['elevated', 'filled', 'outlined'] as const;
const name = (v: string) => v[0].toUpperCase() + v.slice(1);

const stories = [
  { hue: 'primary', icon: 'landscape', title: 'Coastal walk', sub: 'Elevated · 12 km loop', text: 'Cliff paths and two quiet coves. A soft shadow lifts this card off the page.' },
  { hue: 'secondary', icon: 'local_cafe', title: 'Morning roast', sub: 'Filled · Café Aurora', text: 'A tinted fill and no edge: the quietest way to group content.' },
  { hue: 'tertiary', icon: 'music_note', title: 'Late set', sub: 'Outlined · Friday, 22:00', text: 'A clear edge, for the most separation from what is around it.' },
];

const tiles = [
  { icon: 'restaurant_menu', title: 'Recipes', sub: '24 saved' },
  { icon: 'flight', title: 'Trips', sub: '2 upcoming' },
  { icon: 'receipt_long', title: 'Receipts', sub: 'Last week' },
];

export function CardsDemo() {
  const [saved, setSaved] = useState(false);
  const [time, setTime] = useState('7 pm');
  const [widgets, setWidgets] = useState(0);
  return (
    <>
      <p className="lead">
        Elevated, filled and outlined cards work the same way and differ only in how they sit on the page. A card is either one large target,
        or a container whose buttons, chips and links act on their own.
      </p>

      <h2>Variants</h2>
      <div className="stage cards-grid cards-grid-stretch">
        {variants.map((v, i) => {
          const s = stories[i];
          return (
            <Card key={v} variant={v}>
              <div className={`cards-media cards-media-${s.hue}`} aria-hidden="true">
                <Icon name={s.icon} />
              </div>
              <div className="cards-body">
                <div className="cards-head">
                  <div>
                    <div className="ydw-type-title-medium">{s.title}</div>
                    <div className="ydw-type-body-medium cards-muted">{s.sub}</div>
                  </div>
                  <IconButton icon={<Icon name="more_vert" />} aria-label={`More options for ${s.title}`} />
                </div>
                <p className="ydw-type-body-medium cards-muted cards-text">{s.text}</p>
                <div className="cards-actions">
                  <Button variant="outlined">Later</Button>
                  <Button>Open</Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <h2>One target</h2>
      <p>The whole card is a link or a button, with a state layer, ripple and focus ring.</p>
      <div className="stage cards-grid cards-grid-tiles cards-grid-stretch">
        {variants.map((v, i) => (
          <Card key={v} variant={v} href="#cards" className="cards-tile">
            <span className="cards-tile-icon"><Icon name={tiles[i].icon} /></span>
            <span className="ydw-type-title-medium">{tiles[i].title}</span>
            <span className="ydw-type-body-medium cards-muted">{tiles[i].sub} · {name(v).toLowerCase()} link</span>
          </Card>
        ))}
        <Card variant="filled" onClick={() => setWidgets((n) => n + 1)} className="cards-tile">
          <span className="cards-tile-icon"><Icon name="add" /></span>
          <span className="ydw-type-title-medium">Add a widget</span>
          <span className="ydw-type-body-medium cards-muted">{widgets ? `${widgets} added` : 'Button card'}</span>
        </Card>
      </div>

      <h2>States</h2>
      <p>Hover, focus and press show on the cards above. Disabled cards dim their content; a picked-up card rises while it moves.</p>
      <div className="stage cards-grid cards-grid-stretch">
        {variants.map((v, i) => (
          <Card key={v} variant={v} href="#cards" disabled className="cards-tile">
            <span className="cards-tile-icon"><Icon name={tiles[i].icon} /></span>
            <span className="ydw-type-title-medium">{tiles[i].title}</span>
            <span className="ydw-type-body-medium cards-muted">{name(v)}, disabled</span>
          </Card>
        ))}
        {variants.map((v, i) => (
          <Card key={`${v}-drag`} variant={v} dragged className="cards-drag">
            <Icon name="drag_indicator" className="cards-muted" />
            <div>
              <div className="ydw-type-title-medium">{['Pack bags', 'Book taxi', 'Print tickets'][i]}</div>
              <div className="ydw-type-body-medium cards-muted">{name(v)}, picked up</div>
            </div>
          </Card>
        ))}
      </div>

      <h2>Content and controls</h2>
      <p>Cards can hold icon buttons, chips, links and dividers. An inset divider separates related content; a full-width one separates the actions.</p>
      <div className="stage cards-grid">
        <Card variant="outlined">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '12px 8px 12px 16px' }}>
            <span className="cards-place-icon" aria-hidden="true"><Icon name="restaurant" /></span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="ydw-type-title-medium">Harbour Kitchen</div>
              <div className="ydw-type-body-medium cards-muted">Seafood · 0.8 km</div>
            </div>
            <IconButton icon={<Icon name="bookmark" filled={saved} />} aria-label="Save" selected={saved} onClick={() => setSaved(!saved)} />
          </div>
          <Divider inset="both" />
          <div className="cards-body" style={{ gap: 12 }}>
            <span className="ydw-type-title-small">Tonight</span>
            <ChipSet label="Table time">
              {['6 pm', '7 pm', '8:30 pm'].map((t) => (
                <Chip key={t} variant="filter" selected={time === t} onClick={() => setTime(t)}>{t}</Chip>
              ))}
            </ChipSet>
            <span className="ydw-type-body-medium cards-muted">
              Read the <a href="#cards" style={{ color: 'var(--md-sys-color-primary)' }}>menu and allergy notes</a> before you book.
            </span>
          </div>
          <Divider />
          <div className="cards-actions" style={{ padding: '12px 16px', marginTop: 0 }}>
            <Button variant="text" icon={<Icon name="call" />}>Call</Button>
            <Button variant="tonal">Book {time}</Button>
          </div>
        </Card>
        <Card variant="filled" className="cards-horizontal">
          <div className="cards-media cards-media-secondary" aria-hidden="true">
            <Icon name="headphones" />
          </div>
          <div className="cards-body">
            <span className="ydw-type-title-medium">Horizontal</span>
            <span className="ydw-type-body-medium cards-muted">Media at the side keeps the card compact in a narrow column.</span>
            <div className="cards-actions" style={{ justifyContent: 'flex-start', paddingTop: 0 }}>
              <IconButton variant="filled" icon={<Icon name="play_arrow" filled />} aria-label="Play episode" />
              <IconButton icon={<Icon name="playlist_add" />} aria-label="Add to queue" />
            </div>
          </div>
        </Card>
      </div>
    </>
  );
}
