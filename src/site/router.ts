import { useSyncExternalStore } from 'react';

const read = () => location.pathname.replace(/^\/+|\/+$/g, '') || 'home';
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  addEventListener('popstate', cb);
  return () => {
    listeners.delete(cb);
    removeEventListener('popstate', cb);
  };
};

export function useRoute(): string {
  return useSyncExternalStore(subscribe, read, () => 'home');
}

/** Real paths, so every page has its own address to index and share. */
export const href = (route: string) => (route === 'home' ? '/' : `/${route}`);

export function navigate(route: string) {
  history.pushState(null, '', href(route));
  emit();
}

// Addresses used to be /#name; keep links shared in that form working.
if (location.pathname === '/' && /^#[\w-]+$/.test(location.hash)) history.replaceState(null, '', href(location.hash.slice(1)));

// Links to the site's own pages swap the page in place; files, other sites, new tabs and in-page anchors are left to the browser.
addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href]') : null;
  if (!a || a.target || a.hasAttribute('download') || a.origin !== location.origin || a.pathname.includes('.')) return;
  if (a.pathname === location.pathname && a.hash) return;
  e.preventDefault();
  if (a.pathname !== location.pathname) history.pushState(null, '', a.pathname);
  emit();
});
