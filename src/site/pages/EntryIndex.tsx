import { Card } from '../../lib/components/card/Card';
import { Icon } from '../../lib/components/icon/Icon';
import type { Entry } from '../registry';
import { href } from '../router';

export function EntryIndex({ entries }: { entries: Entry[] }) {
  return (
    <div className="entry-grid">
      {entries.map((e) => (
        <Card key={e.id} variant="filled" href={href(e.id)} className="entry-card">
          <Icon name={e.icon} size={32} />
          <span className="entry-name">{e.name}</span>
        </Card>
      ))}
    </div>
  );
}
