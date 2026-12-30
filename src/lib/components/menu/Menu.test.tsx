import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { Menu, MenuItem } from './Menu';

afterEach(cleanup);

test('a header and footer sit outside the menu role, and keys still move between items', () => {
  render(
    <Menu aria-label="Account" trigger={(t) => <button {...t}>Open</button>} header={<b>Ada</b>} footer={<button>Dark</button>}>
      <MenuItem label="Settings" href="/settings" />
      <MenuItem label="Log out" />
    </Menu>,
  );
  const menu = screen.getByRole('menu', { hidden: true });
  expect(menu.contains(screen.getByText('Ada'))).toBe(false);
  expect(menu.contains(screen.getByText('Dark'))).toBe(false);
  expect(screen.getByText('Open').getAttribute('aria-controls')).toBe(menu.id);
  const [settings, out] = screen.getAllByRole('menuitem', { hidden: true });
  expect(settings.getAttribute('href')).toBe('/settings');
  menu.closest('[popover]')!.removeAttribute('popover'); // jsdom cannot open it, and will not focus inside a closed one
  settings.focus();
  fireEvent.keyDown(settings, { key: 'ArrowDown' });
  expect(document.activeElement).toBe(out);
});

test('focus leaving a menu with a footer closes it, but not on its way to the trigger', () => {
  render(<><Menu aria-label="Account" trigger={(t) => <button {...t}>Open</button>} footer={<button>Dark</button>}><MenuItem label="Settings" /></Menu><button>Next</button></>);
  const surface = document.querySelector<HTMLElement>('.ydw-menu')!;
  surface.hidePopover = vi.fn();
  fireEvent.blur(screen.getByText('Dark'), { relatedTarget: screen.getByText('Open') });
  fireEvent.blur(screen.getByText('Dark'), { relatedTarget: screen.getByRole('menuitem', { hidden: true }) });
  expect(surface.hidePopover).not.toHaveBeenCalled();
  fireEvent.blur(screen.getByText('Dark'), { relatedTarget: screen.getByText('Next') });
  expect(surface.hidePopover).toHaveBeenCalledOnce();
});

test('check="end" keeps the icon of a selected item', () => {
  render(<MenuItem label="Card" icon={<i data-testid="own" />} selected check="end" />);
  const item = screen.getByRole('menuitemcheckbox', { hidden: true });
  expect(item.contains(screen.getByTestId('own'))).toBe(true);
  expect(item.lastElementChild?.textContent).toBe('check');
});
