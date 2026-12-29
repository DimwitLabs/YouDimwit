import { afterEach, expect, test } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { Button } from './Button';

afterEach(cleanup);

test('a danger button carries the tone class and a plain one does not', () => {
  render(<><Button tone="danger">Delete</Button><Button>Save</Button></>);
  expect(screen.getByRole('button', { name: 'Delete' }).classList.contains('ydw-tone-danger')).toBe(true);
  expect(screen.getByRole('button', { name: 'Save' }).className).not.toContain('ydw-tone');
});
