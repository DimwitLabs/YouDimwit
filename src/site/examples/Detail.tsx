import { ThemeProvider, useTheme } from '../../lib/theme/ThemeProvider';
import { Card } from '../../lib/components/card/Card';
import { Button } from '../../lib/components/button/Button';
import { Icon } from '../../lib/components/icon/Icon';
import { useSnackbar } from '../../lib/components/snackbar/Snackbar';
import { FactChip, festival, Overline, sessions, ShapeBadge } from './data';
import { href } from '../router';

const plan = [
  ['Gather at the orchard gate', 'Lanterns are lit as the light goes.'],
  ['Walk the rows', 'A short loop past what you are about to eat.'],
  ['Supper is served', 'Four courses, passed down long tables.'],
  ['Embers and stories', 'Blankets, cider and a fire to sit around.'],
];

const palette = ['#b4532a', '#d98b5f', '#efc9a8', '#5c6b4e', '#2f3a2a'];

/** A detail page: designed header, a main column, and a sticky summary card with stacked actions. */
export function DetailExample() {
  const site = useTheme();
  const show = useSnackbar();
  const s = sessions[0];
  const next = sessions[1];
  return (
    <ThemeProvider seed={s.seed} mode={site.mode} contrast={site.contrast} motion={site.motion} className="ex-scoped">
      <div className="ex">
        <header className="ex-head">
          <Overline>Friday · 14 August</Overline>
          <h2 className="ex-title">{s.title}</h2>
          <p className="ex-sub ex-sub-display">Supper among the trees</p>
          <div className="ex-facts">
            <FactChip icon="schedule">{s.time} onwards</FactChip>
            <FactChip icon="location_on">{s.place}</FactChip>
            <FactChip icon="restaurant">Four courses</FactChip>
            <FactChip icon="dark_mode">After sunset</FactChip>
          </div>
        </header>
        <div className="ex-detail">
          <div className="ex-main">
            <section className="ex-section">
              <h3 className="ex-section-head">
                <Icon name="route" />
                The evening
              </h3>
              <ol className="ex-timeline">
                {plan.map(([title, note]) => (
                  <li key={title}>
                    <span className="ex-timeline-title">{title}</span>
                    <span className="ex-timeline-note">{note}</span>
                  </li>
                ))}
              </ol>
            </section>
            <section className="ex-section">
              <h3 className="ex-section-head">
                <Icon name="palette" />
                The mood
              </h3>
              <p className="ex-mood">Ember and moss</p>
              <div className="ex-strip" role="img" aria-label="Palette: rust, apricot, cream, moss and pine">
                {palette.map((c) => <span key={c} style={{ background: c }} />)}
              </div>
              <p className="ex-body">{s.blurb} Wear something warm: the orchard cools quickly once the sun is down.</p>
            </section>
          </div>
          <aside className="ex-aside">
            <div className="ex-summary">
              <ShapeBadge shape={s.shape} size={64}>
                <Icon name={s.icon} filled />
              </ShapeBadge>
              <ul className="ex-summary-facts">
                <li><Icon name="calendar_today" />Friday, 14 August</li>
                <li><Icon name="schedule" />{s.time} until late</li>
                <li><Icon name="location_on" />{s.place}, {festival.place}</li>
              </ul>
              <div className="ex-summary-actions">
                <Button icon={<Icon name="confirmation_number" />} onClick={() => show('Seat saved for the Lantern Supper')}>Save a seat</Button>
                <Button variant="tonal" icon={<Icon name="directions" />}>Directions</Button>
                <Button variant="outlined" icon={<Icon name="event" />}>Add to calendar</Button>
              </div>
            </div>
            <ThemeProvider seed={next.seed} mode={site.mode} contrast={site.contrast} motion={site.motion} className="ex-scoped">
              <Card variant="filled" href={href('example-schedule')} className="ex-next">
                <ShapeBadge shape={next.shape} size={44}>
                  <Icon name={next.icon} filled size={20} />
                </ShapeBadge>
                <span className="ex-next-text">
                  <span className="ex-next-label">Up next</span>
                  <span className="ex-next-title">{next.title}</span>
                </span>
                <Icon name="arrow_forward" />
              </Card>
            </ThemeProvider>
          </aside>
        </div>
      </div>
    </ThemeProvider>
  );
}
