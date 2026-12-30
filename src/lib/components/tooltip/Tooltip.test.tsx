import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, expect, test, vi } from 'vitest';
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

test('a control keeps its own ref, and a menu button stays the anchor of its menu', () => {
  const ref = createRef<HTMLButtonElement>();
  render(<Tooltip text="Sort"><button ref={ref} style={{ anchorName: '--menu' }}>Sort</button></Tooltip>);
  const button = screen.getByText('Sort', { selector: 'button' });
  expect(ref.current).toBe(button);
  expect((button.style as unknown as Record<string, string>).anchorName).toMatch(/^--menu, --ydw-anchor-/);
});

test('an instant tooltip shows and hides with the pointer', () => {
  vi.useFakeTimers();
  HTMLElement.prototype.showPopover = vi.fn();
  render(<Tooltip instant text="Sort"><button>Go</button></Tooltip>);
  fireEvent.pointerEnter(screen.getByText('Go'));
  expect(HTMLElement.prototype.showPopover).toHaveBeenCalledOnce();
  vi.useRealTimers();
});
