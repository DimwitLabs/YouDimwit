import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import { Tooltip } from './Tooltip';

afterEach(cleanup);

test('text and wrapped things get a wrapper that takes focus; other controls do not', () => {
  const { container } = render(
    <>
      <Tooltip text="When">2 hours ago</Tooltip>
      <Tooltip text="Why not" wrap><button disabled>Export</button></Tooltip>
      <Tooltip text="Plain"><button>Go</button></Tooltip>
    </>,
  );
  const wrappers = [...container.querySelectorAll<HTMLElement>('.ydw-tooltip-wrap')];
  expect(wrappers.map((w) => [w.textContent, w.tabIndex])).toEqual([['2 hours ago', 0], ['Export', 0]]);
  for (const el of [...wrappers, screen.getByText('Go')]) expect(document.getElementById(el.getAttribute('aria-describedby')!)?.getAttribute('role')).toBe('tooltip');
});

test.each([false, true])('a field that becomes disabled keeps its text (wrap: %s)', (wrap) => {
  const view = (saving: boolean) => <Tooltip text="Your name" wrap={wrap}><input disabled={saving} /></Tooltip>;
  const { container, rerender } = render(view(false));
  const input = container.querySelector('input')!;
  input.value = 'Ada';
  expect(container.querySelector('[tabindex]')).toBeNull();
  rerender(view(true));
  expect(container.querySelector('input')).toBe(input);
  expect(input.value).toBe('Ada');
});
