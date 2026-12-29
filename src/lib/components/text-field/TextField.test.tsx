import { afterEach, expect, test } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { TextField } from './TextField';

afterEach(cleanup);

test('reveal shows and hides a password', () => {
  render(<TextField label="Password" type="password" reveal />);
  const input = screen.getByLabelText('Password') as HTMLInputElement;
  expect(input.type).toBe('password');

  fireEvent.click(screen.getByRole('button', { name: 'Show password' }));
  expect(input.type).toBe('text');

  fireEvent.click(screen.getByRole('button', { name: 'Hide password' }));
  expect(input.type).toBe('password');
});

test('reveal adds nothing to a field that is not a password', () => {
  render(<TextField label="Email" type="email" reveal />);
  expect(screen.queryByRole('button')).toBeNull();
});

test('the soft and sticker labels still name the input', () => {
  render(<><TextField label="Name" variant="soft" /><TextField label="City" variant="sticker" /></>);
  expect(screen.getByLabelText('Name').tagName).toBe('INPUT');
  expect(screen.getByLabelText('City').tagName).toBe('INPUT');
});
