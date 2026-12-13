import { Card } from '../../lib/components/card/Card';
import { Button } from '../../lib/components/button/Button';

const variants = ['elevated', 'filled', 'outlined'] as const;

export function CardsDemo() {
  return (
    <>
      <p className="lead">Elevated, filled and outlined. A card can be one link, or hold its own actions.</p>
      <h2>Static, with actions</h2>
      <div className="stage stage-grid">
        {variants.map((v) => (
          <Card key={v} variant={v} style={{ padding: 16, gap: 8 }}>
            <span className="ydw-type-title-medium">{v[0].toUpperCase() + v.slice(1)}</span>
            <span className="ydw-type-body-medium" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>Supporting text that describes the card.</span>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 8 }}>
              <Button variant="text">Dismiss</Button>
              <Button>Open</Button>
            </div>
          </Card>
        ))}
      </div>
      <h2>Interactive</h2>
      <div className="stage stage-grid">
        {variants.map((v) => (
          <Card key={v} variant={v} href="#cards" style={{ padding: 16, minHeight: 120, justifyContent: 'flex-end' }}>
            <span className="ydw-type-title-medium">{v[0].toUpperCase() + v.slice(1)} link</span>
          </Card>
        ))}
      </div>
    </>
  );
}
