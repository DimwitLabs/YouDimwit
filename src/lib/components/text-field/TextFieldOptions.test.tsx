import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { afterEach, expect, test, vi } from 'vitest';
import { TextField } from './TextField';

afterEach(cleanup);

const box = () => screen.getByRole('textbox') as HTMLInputElement;

test('format shows at rest only, and the form gets the plain value', () => {
  const { container } = render(<form><TextField label="Amount" name="amount" value="1000" onChange={() => {}} format={(v) => `${v}!`} /></form>);
  expect(box().value).toBe('1000!');
  expect(new FormData(container.querySelector('form')!).getAll('amount')).toEqual(['1000']);
  fireEvent.focus(box());
  expect(box().value).toBe('1000');
  expect(new FormData(container.querySelector('form')!).getAll('amount')).toEqual(['1000']);
});

test('near-limit shows the counter from 80%', () => {
  const field = (value: string) => <TextField label="Note" maxLength={10} counter="near-limit" value={value} onChange={() => {}} />;
  const { rerender } = render(field('1234567'));
  expect(screen.queryByText('7/10')).toBeNull();
  rerender(field('12345678'));
  expect(screen.getByText('8/10')).toBeTruthy();
});

test('the clear button empties the field, takes the count with it, and hands focus back', () => {
  function Search() {
    const [q, setQ] = useState('rent');
    return <TextField label="Search" hideLabel maxLength={9} value={q} onChange={(e) => setQ(e.target.value)} onClear={() => setQ('')} />;
  }
  render(<Search />);
  fireEvent.click(screen.getByRole('button', { name: 'Clear Search' }));
  expect(box().value).toBe('');
  expect(document.activeElement).toBe(box());
  expect(screen.getByText('0/9')).toBeTruthy();
  expect(screen.queryByRole('button')).toBeNull();
});

test('showValidation puts the browser message under the field until it is fixed', () => {
  const { container } = render(<form><TextField label="Name" required showValidation /></form>);
  container.querySelector('form')!.checkValidity();
  fireEvent.invalid(box());
  expect(box().getAttribute('aria-invalid')).toBe('true');
  expect(document.activeElement).toBe(box());
  fireEvent.change(box(), { target: { value: 'Ada' } });
  expect(box().getAttribute('aria-invalid')).toBeNull();
});

test('a callback ref gets the input once, so one that focuses it lets go', () => {
  const ref = vi.fn();
  render(<TextField label="Name" ref={ref} />);
  fireEvent.focus(box());
  fireEvent.blur(box());
  expect(ref).toHaveBeenCalledTimes(1);
});

test('a value set by the app clears the browser message too', () => {
  const field = (value: string) => <form><TextField label="Name" required showValidation value={value} onChange={() => {}} /></form>;
  const { rerender } = render(field(''));
  fireEvent.invalid(box());
  expect(box().getAttribute('aria-invalid')).toBe('true');
  rerender(field('Ada'));
  expect(box().getAttribute('aria-invalid')).toBeNull();
});
