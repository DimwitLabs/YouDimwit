import changelog from '../../CHANGELOG.md?raw';

export interface Release {
  version: string;
  /** Missing on what is merged but not yet released. */
  date?: string;
  /** Each heading (Added, Changed, Fixed) with the entries under it, in the changelog's markdown. */
  groups: [heading: string, entries: string[]][];
}

export const parseReleases = (markdown: string): Release[] =>
  markdown
    .split(/^## \[/m)
    .slice(1)
    .map((section) => {
      const [, version, date] = section.match(/^([^\]]+)\](?: - (\S+))?/) ?? [];
      return {
        version,
        date: date && new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }),
        groups: section.split(/^### /m).slice(1).map((part): [string, string[]] => [part.split('\n')[0].trim(), [...part.matchAll(/^- (.+)/gm)].map((m) => m[1])]),
      };
    })
    .filter((r) => r.groups.length);

/** Newest first, with what is merged but not yet released ahead of them all. */
export const releases = parseReleases(changelog);

export const stateOf = (r: Release) => (!r.date ? 'upcoming' : r === releases.find((x) => x.date) ? 'current' : 'done');
