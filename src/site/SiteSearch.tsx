import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, type SearchResult } from '../lib/components/search/Search';
import { IconButton } from '../lib/components/icon-button/IconButton';
import { Icon } from '../lib/components/icon/Icon';
import { components, extras, foundations } from './registry';
import { navigate } from './router';
import { examples } from './examples';

const pages: SearchResult[] = [
  { id: 'move-an-app', label: 'Move an app', supporting: 'Layers, colours, parts and sizes', icon: <Icon name="move_up" />, group: 'Guides' },
  { id: 'get-started', label: 'Get started', supporting: 'Install, set up and theme options', icon: <Icon name="rocket_launch" />, group: 'Guides' },
  { id: 'agents', label: 'Agents', supporting: 'The you-dimwit skill and how Dimwittery installs it', icon: <Icon name="robot_2" />, group: 'Guides' },
  { id: 'releases', label: 'Releases', supporting: 'Every version and what changed in it', icon: <Icon name="history" />, group: 'Guides' },
  { id: 'credits', label: 'Credits', supporting: 'Thanks to Material Design, and what the kit is built on', icon: <Icon name="favorite" />, group: 'Guides' },
  ...foundations.map((e) => ({ id: e.id, label: e.name, supporting: 'Foundation', icon: <Icon name={e.icon} />, group: 'Foundations' })),
  ...components
    .filter((e) => e.status === 'built')
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((e) => ({
      id: e.id,
      label: e.name,
      supporting: e.replacedBy ? 'Component, replaced in Expressive' : 'Component',
      icon: <Icon name={e.icon} />,
      group: 'Components',
    })),
  { id: 'beyond', label: 'Beyond M3', supporting: 'What was adapted, and what M3 covers instead', icon: <Icon name="explore" />, group: 'Beyond M3' },
  ...extras.map((x) => ({ id: x.id, label: x.name, supporting: 'Beyond M3', icon: <Icon name={x.icon} />, group: 'Beyond M3' })),
  ...examples.map((x) => ({ id: x.id, label: x.name, supporting: 'Example pattern', icon: <Icon name={x.icon} />, group: 'Examples' })),
];

const suggested = ['buttons', 'color', 'typography', 'navigation-rail', 'text-fields', 'motion'];

const matches = (r: SearchResult, q: string) => {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const hay = `${r.label} ${r.id.replace(/-/g, ' ')}`.toLowerCase();
  return words.every((w) => hay.includes(w));
};

/** Searches the site's pages. On compact windows it starts as an icon and opens full screen. */
export function SiteSearch({ compact }: { compact: boolean }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  const results = useMemo(() => {
    if (!query.trim()) return suggested.map((id) => pages.find((p) => p.id === id)!).filter(Boolean).map((r) => ({ ...r, group: 'Suggested' }));
    return pages.filter((r) => matches(r, query));
  }, [query]);

  useEffect(() => {
    if (compact && active) box.current?.querySelector('input')?.focus();
  }, [compact, active]);

  if (compact && !active) return <IconButton icon={<Icon name="search" />} aria-label="Search pages" onClick={() => setActive(true)} />;

  return (
    <div
      ref={box}
      className="site-search"
      onBlur={(e) => compact && !e.currentTarget.contains(e.relatedTarget) && setActive(false)}
    >
      <Search
        placeholder="Search pages"
        value={query}
        onChange={setQuery}
        results={results}
        onSelect={(r) => {
          setQuery('');
          setActive(false);
          navigate(r.id);
        }}
        onSubmit={() => {
          if (results[0] && query.trim()) {
            setQuery('');
            navigate(results[0].id);
          }
        }}
      />
    </div>
  );
}
