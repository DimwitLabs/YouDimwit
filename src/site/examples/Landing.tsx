import { ThemeProvider, useTheme } from '../../lib/theme/ThemeProvider';
import { Card } from '../../lib/components/card/Card';
import { Button } from '../../lib/components/button/Button';
import { Icon } from '../../lib/components/icon/Icon';
import { festival, Overline, ShapeBadge } from './data';
import { href } from '../router';

const passes = [
  { id: 'day', letter: 'D', title: 'Day pass', note: 'Saturday or Sunday, sessions and market', seed: '#3f7d4a', shape: 'flower' as const },
  { id: 'weekend', letter: 'W', title: 'Weekend pass', note: 'All three days, both suppers included', seed: '#b4532a', shape: 'sunny' as const },
];

/** A landing hero: display type, an ornament, and choice cards with shape monograms. */
export function LandingExample() {
  const site = useTheme();
  return (
    <div className="ex ex-landing">
      <Overline>A weekend of food and fire</Overline>
      <h2 className="ex-hero">
        Hillside <span className="ex-amp">&amp;</span> Harvest
      </h2>
      <span className="ex-ornament" aria-hidden="true" />
      <p className="ex-sub">{festival.dates} · {festival.place}</p>
      <p className="ex-choose">How are you joining us?</p>
      <div className="ex-choices">
        {passes.map((p) => (
          <ThemeProvider key={p.id} seed={p.seed} mode={site.mode} contrast={site.contrast} motion={site.motion} className="ex-scoped">
            <Card variant="outlined" href={href('example-schedule')} className="ex-choice">
              <ShapeBadge shape={p.shape} size={64}>
                <span className="ex-monogram">{p.letter}</span>
              </ShapeBadge>
              <span className="ex-session-text">
                <span className="ex-session-title">{p.title}</span>
                <span className="ex-row-note">{p.note}</span>
              </span>
              <Icon name="arrow_forward" />
            </Card>
          </ThemeProvider>
        ))}
      </div>
      <div className="ex-links">
        <Button variant="outlined" icon={<Icon name="menu_book" />}>Our story</Button>
        <Button variant="outlined" icon={<Icon name="redeem" />}>Gift a ticket</Button>
      </div>
    </div>
  );
}
