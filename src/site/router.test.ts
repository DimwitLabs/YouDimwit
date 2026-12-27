import { expect, it } from 'vitest';
import './router';

function click(attrs: Record<string, string>) {
  const a = document.body.appendChild(document.createElement('a'));
  for (const [k, v] of Object.entries(attrs)) a.setAttribute(k, v);
  // A listener that runs after the router's stops jsdom from trying to load the page.
  let handled = false;
  const last = (e: Event) => {
    handled = e.defaultPrevented;
    e.preventDefault();
  };
  addEventListener('click', last);
  a.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  removeEventListener('click', last);
  a.remove();
  return handled;
}

it('swaps its own pages in place and leaves other links to the browser', () => {
  expect(click({ href: '/buttons' })).toBe(true);
  expect(location.pathname).toBe('/buttons');
  expect(click({ href: '/chips', target: '_blank' })).toBe(false);
  expect(click({ href: 'https://example.com/chips' })).toBe(false);
  expect(location.pathname).toBe('/buttons');
});
