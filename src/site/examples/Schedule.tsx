import { ThemeProvider } from '../../lib/theme/ThemeProvider';
import { Card } from '../../lib/components/card/Card';
import { Icon } from '../../lib/components/icon/Icon';
import { useTheme } from '../../lib/theme/ThemeProvider';
import { days, festival, Overline, sessions, ShapeBadge } from './data';
import { href } from '../router';

/** A schedule where every session is its own Material You theme, grown from its own seed. */
export function ScheduleExample() {
  const site = useTheme();
  return (
    <div className="ex">
      <header className="ex-head">
        <Overline>{festival.name} · Schedule</Overline>
        <h2 className="ex-title">Three days at the farm</h2>
        <p className="ex-sub">Everything happens at {festival.place} unless a session says otherwise. Each session carries its own colour, generated from one seed, so a glance tells you which one you are looking at.</p>
      </header>
      <div className="ex-days">
        {days.map((d) => (
          <section key={d.n} className="ex-day" aria-label={`${d.weekday} ${d.n} ${d.month}`}>
            <div className="ex-date">
              <span className="ex-date-n">{d.n}</span>
              <span className="ex-date-label">
                <span>{d.weekday}</span>
                <span>{d.month}</span>
              </span>
            </div>
            {sessions
              .filter((s) => s.day === d.n)
              .map((s) => (
                <ThemeProvider key={s.id} seed={s.seed} mode={site.mode} contrast={site.contrast} motion={site.motion} className="ex-scoped">
                  <Card variant="filled" href={href('example-detail')} className="ex-session">
                    <ShapeBadge shape={s.shape}>
                      <Icon name={s.icon} filled />
                    </ShapeBadge>
                    <span className="ex-session-text">
                      <span className="ex-session-time">{s.time}</span>
                      <span className="ex-session-title">{s.title}</span>
                      <span className="ex-session-place">
                        <Icon name="location_on" size={16} />
                        {s.place}
                      </span>
                    </span>
                    <Icon name="arrow_forward" />
                  </Card>
                </ThemeProvider>
              ))}
          </section>
        ))}
      </div>
    </div>
  );
}
