import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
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
