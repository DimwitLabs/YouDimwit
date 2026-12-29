import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { Button } from './Button';

afterEach(cleanup);

test('a danger button carries the tone class and a plain one does not', () => {
  render(<><Button tone="danger">Delete</Button><Button>Save</Button></>);
  expect(screen.getByRole('button', { name: 'Delete' }).classList.contains('ydw-tone-danger')).toBe(true);
  expect(screen.getByRole('button', { name: 'Save' }).className).not.toContain('ydw-tone');
});

test('a button with href is a link, and a disabled one goes back to being a button', () => {
  render(<><Button href="/docs" target="_blank" rel="noreferrer" title="Opens the docs">Docs</Button><Button href="/plans" disabled>Plans</Button></>);
  const link = screen.getByRole('link', { name: 'Docs' });
  expect([link.getAttribute('href'), link.getAttribute('target'), link.title, link.hasAttribute('type')]).toEqual(['/docs', '_blank', 'Opens the docs', false]);
  expect((screen.getByRole('button', { name: 'Plans' }) as HTMLButtonElement).disabled).toBe(true);
});

test('a loading button keeps its name and focus, and neither fires nor submits', () => {
  const onClick = vi.fn();
  const onSubmit = vi.fn();
  render(<form onSubmit={onSubmit}><Button type="submit" loading onClick={onClick}>Save</Button></form>);
  const button = screen.getByRole('button', { name: 'Save' }) as HTMLButtonElement;
  fireEvent.click(button);
  expect(onClick).not.toHaveBeenCalled();
  expect(onSubmit).not.toHaveBeenCalled();
  expect(button.getAttribute('aria-busy')).toBe('true');
  expect(button.disabled).toBe(false);
});

test('a link that starts loading keeps its element and focus, and goes nowhere', () => {
  const { rerender } = render(<Button href="/next">Next</Button>);
  const link = screen.getByRole('link');
  link.focus();
  rerender(<Button href="/next" loading>Next</Button>);
  expect(document.activeElement).toBe(link);
  expect(fireEvent.click(link)).toBe(false);
  expect(link.getAttribute('aria-busy')).toBe('true');
});
