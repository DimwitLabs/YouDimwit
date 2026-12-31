import { Tag, type TagProps } from '../../lib/components/tag/Tag';
import type { Release } from '../releases';

/** The six section names Keep a Changelog defines. */
const looks: Record<string, Pick<TagProps, 'tone' | 'icon'>> = {
  Added: { tone: 'success', icon: 'add' },
  Changed: { tone: 'info', icon: 'sync_alt' },
  Deprecated: { tone: 'warning', icon: 'hourglass_bottom' },
  Removed: { tone: 'neutral', icon: 'remove' },
  Fixed: { tone: 'tertiary', icon: 'build' },
  Security: { tone: 'error', icon: 'shield' },
};

export const ReleaseTag = ({ name, count }: { name: string; count?: number }) => (
  <Tag {...looks[name]}>
    {name} {count}
  </Tag>
);

/** One tag for each kind of change in a release, with how many there are. */
export const ReleaseTags = ({ release }: { release: Release }) => (
  <span className="release-tags">
    {release.groups.map(([name, entries]) => (
      <ReleaseTag key={name} name={name} count={entries.length} />
    ))}
  </span>
);
