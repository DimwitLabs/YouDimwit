import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { Avatar } from './Avatar';

afterEach(cleanup);

it('shows up to two initials and is named after the person', () => {
  render(<Avatar name="  ada  king lovelace " />);
  expect(screen.getByRole('img', { name: 'ada king lovelace' }).textContent).toBe('AK');
});

it('shows the picture over the initials, which stay as the fallback', () => {
  render(<Avatar name="Ada" src="a.png" />);
  const avatar = screen.getByRole('img', { name: 'Ada' });
  expect(avatar.textContent).toBe('A');
  expect(avatar.querySelector('img')?.getAttribute('src')).toBe('a.png');
});

it('is a button or a link when it does something, and takes other props', () => {
  const open = vi.fn();
  render(<><Avatar name="Ada" aria-label="Account menu" aria-haspopup="menu" onClick={open} /><Avatar name="Alan" href="/alan" title="Alan" /><Avatar name="Grace" popoverTarget="menu" /></>);
  const trigger = screen.getByRole('button', { name: 'Account menu' });
  fireEvent.click(trigger);
  expect(open).toHaveBeenCalledOnce();
  expect(trigger.getAttribute('aria-haspopup')).toBe('menu');
  expect(screen.getByRole('button', { name: 'Grace' }).getAttribute('popovertarget')).toBe('menu');
  expect(screen.getByRole('link', { name: 'Alan' }).title).toBe('Alan');
});

it('takes other initials, and keeps the name for the label', () => {
  render(<Avatar name="noname@example.com" initials="NO" />);
  expect(screen.getByRole('img', { name: 'noname@example.com' }).textContent).toBe('NO');
});

it('hides a picture that fails, and tries again with a new one', () => {
  const { container, rerender } = render(<Avatar name="Ada" src="gone.png" />);
  fireEvent.error(container.querySelector('img')!);
  expect(container.querySelector('img')!.hidden).toBe(true);
  rerender(<Avatar name="Ada" src="new.png" />);
  expect(container.querySelector('img')!.hidden).toBe(false);
});
