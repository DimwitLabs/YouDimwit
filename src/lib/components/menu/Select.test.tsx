import { afterEach, expect, test } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { Select } from './Select';

afterEach(cleanup);

const options = [
  { value: 'gb', label: 'United Kingdom', group: 'Europe' },
  { value: 'ch', label: 'Switzerland', group: 'Europe', disabled: true },
  { value: 'fr', label: 'France', group: 'Europe' },
  { value: 'ca', label: 'Canada', group: 'North America' },
];

function Country() {
  const [value, setValue] = useState<string | null>('gb');
  return <Select label="Country" options={options} value={value} onChange={setValue} />;
}

test('opens with the keyboard, skips disabled options, picks with Enter and closes with Esc', () => {
  render(<Country />);
  const box = screen.getByRole('combobox', { name: 'Country' });
  expect(box.textContent).toContain('United Kingdom');

  fireEvent.keyDown(box, { key: 'ArrowDown' });
  expect(box.getAttribute('aria-expanded')).toBe('true');
  const active = () => document.getElementById(box.getAttribute('aria-activedescendant')!)?.textContent;
  expect(active()).toContain('United Kingdom');

  fireEvent.keyDown(box, { key: 'ArrowDown' });
  expect(active()).toContain('France');
  fireEvent.keyDown(box, { key: 'Enter' });
  expect(box.getAttribute('aria-expanded')).toBe('false');
  expect(box.textContent).toContain('France');

  fireEvent.keyDown(box, { key: 'c' });
  expect(active()).toContain('Canada');
  fireEvent.keyDown(box, { key: 'Escape' });
  expect(box.getAttribute('aria-expanded')).toBe('false');
  expect(box.textContent).toContain('France');
});

const countries = ['Austria', 'Netherlands', 'New Zealand', 'Norway', 'United Kingdom', 'United States'].map((label) => ({ value: label, label }));

function Countries() {
  const [value, setValue] = useState<string | null>('Austria');
  return <Select label="Country" options={countries} value={value} onChange={setValue} />;
}

const activeOf = (box: HTMLElement) => document.getElementById(box.getAttribute('aria-activedescendant')!)?.textContent;

test('typing one letter again cycles through the options starting with it', () => {
  render(<Countries />);
  const box = screen.getByRole('combobox', { name: 'Country' });
  fireEvent.keyDown(box, { key: 'n' });
  expect(activeOf(box)).toContain('Netherlands');
  fireEvent.keyDown(box, { key: 'n' });
  expect(activeOf(box)).toContain('New Zealand');
});

test('typing a longer prefix finds the option that starts with it', () => {
  render(<Countries />);
  const box = screen.getByRole('combobox', { name: 'Country' });
  fireEvent.keyDown(box, { key: 'u' });
  fireEvent.keyDown(box, { key: 'n' });
  expect(activeOf(box)).toContain('United Kingdom');
});

test('arrow keys follow the order on screen when a group is split', () => {
  const split = [
    { value: 'a', label: 'Lisbon', group: 'Europe' },
    { value: 'b', label: 'Tokyo', group: 'Asia' },
    { value: 'c', label: 'Oslo', group: 'Europe' },
  ];
  render(<Select label="City" options={split} value="a" onChange={() => undefined} />);
  const box = screen.getByRole('combobox', { name: 'City' });
  const shown = screen.getAllByRole('option', { hidden: true }).map((o) => ['Lisbon', 'Tokyo', 'Oslo'].find((c) => o.textContent?.includes(c)));
  expect(shown).toEqual(['Lisbon', 'Tokyo', 'Oslo']);
  fireEvent.keyDown(box, { key: 'ArrowDown' });
  fireEvent.keyDown(box, { key: 'ArrowDown' });
  expect(activeOf(box)).toContain('Tokyo');
});
