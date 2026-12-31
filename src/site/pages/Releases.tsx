import type { ReactNode } from 'react';
import { FoldCard } from '../../lib/components/fold-card/FoldCard';
import { Timeline } from '../../lib/components/timeline/Timeline';
import { releases, stateOf } from '../releases';
import { ReleaseTag, ReleaseTags } from './ReleaseTags';

const repo = 'https://github.com/DimwitLabs/YouDimwit';

/** The changelog's inline markdown: bold, code and links. */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*.+?\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    if (part.startsWith('**')) return <strong key={i}>{inline(part.slice(2, -2))}</strong>;
    if (part.startsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>;
    const link = part.match(/^\[(.+)\]\((.+)\)$/);
    return link ? <a key={i} href={link[2]}>{link[1]}</a> : part;
  });
}

export function Releases() {
  return (
    <>
      <p className="lead">Every version of YouDimwit, newest first, and what changed in each.</p>
      <Timeline
        className="releases"
        steps={releases.map((r) => ({
          state: stateOf(r),
          title: (
            <>
              <h2>{r.date ? <a className="ydw-focus" href={`${repo}/releases/tag/v${r.version}`}>Version {r.version}</a> : 'Coming next'}</h2>
              {r.date && <span className="home-release-date">{r.date}</span>}
            </>
          ),
          note: (
            <FoldCard flush defaultOpen={stateOf(r) === 'current'} title={<ReleaseTags release={r} />}>
              {r.groups.map(([name, entries]) => (
                <section key={name}>
                  <h3>
                    <ReleaseTag name={name} />
                  </h3>
                  <ul>
                    {entries.map((e) => (
                      <li key={e}>{inline(e)}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </FoldCard>
          ),
        }))}
      />
    </>
  );
}
