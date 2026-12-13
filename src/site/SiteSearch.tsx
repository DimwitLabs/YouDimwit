import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Search, type SearchResult } from '../lib/components/search/Search';
import { IconButton } from '../lib/components/icon-button/IconButton';
import { Icon } from '../lib/components/icon/Icon';
import { components, foundations } from './registry';
import { href } from './router';

const pages: SearchResult[] = [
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

  const view = (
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
          location.hash = href(r.id);
        }}
        onSubmit={() => {
          if (results[0] && query.trim()) {
            setQuery('');
            location.hash = href(results[0].id);
          }
        }}
      />
    </div>
  );
  // The app bar's actions use translate, which would trap a fixed full-screen view inside them.
  return compact ? createPortal(view, document.body) : view;
}
