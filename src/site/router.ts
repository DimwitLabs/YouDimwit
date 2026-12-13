import { useSyncExternalStore } from 'react';

const read = () => location.hash.replace(/^#\/?/, '') || 'home';
const subscribe = (cb: () => void) => {
  addEventListener('hashchange', cb);
  return () => removeEventListener('hashchange', cb);
};

export function useRoute(): string {
  return useSyncExternalStore(subscribe, read, () => 'home');
}

/** Plain #name, because the published preview passes only that form through its URL. */
export const href = (route: string) => `#${route}`;
