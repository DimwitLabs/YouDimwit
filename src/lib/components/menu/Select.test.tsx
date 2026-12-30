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

test('search filters the options, keeps focus rules and picks with Enter', () => {
  const picked: string[] = [];
  render(<Select search label="Country" options={options} value="gb" onChange={(v) => picked.push(v)} />);
  const box = screen.getByRole('combobox', { name: 'Country' });
  fireEvent.click(box);
  const search = screen.getByRole('combobox', { name: 'Search Country', hidden: true }) as HTMLInputElement;
  fireEvent.change(search, { target: { value: 'can' } });
  expect(screen.getAllByRole('option', { hidden: true }).map((o) => o.textContent)).toEqual(['Canada']);
  fireEvent.change(search, { target: { value: 'zzz' } });
  expect(screen.getByRole('status', { hidden: true }).textContent).toBe('No matches');
  fireEvent.keyDown(search, { key: 'Enter' });
  expect(picked).toEqual([]);
  fireEvent.change(search, { target: { value: 'fra' } });
  fireEvent.keyDown(search, { key: 'Enter' });
  expect(picked).toEqual(['fr']);
  expect(document.activeElement).toBe(box);
  expect(screen.queryByRole('combobox', { name: 'Search Country', hidden: true })).toBeNull();
});

test('the search box appears by itself past 12 options', () => {
  const many = Array.from({ length: 13 }, (_, i) => ({ value: `${i}`, label: `Option ${i}` }));
  const { rerender } = render(<Select label="Many" options={many.slice(1)} value={null} onChange={() => {}} />);
  fireEvent.click(screen.getByRole('combobox'));
  expect(screen.queryByRole('combobox', { name: 'Search Many', hidden: true })).toBeNull();
  rerender(<Select label="Many" options={many} value={null} onChange={() => {}} />);
  expect(screen.getByRole('combobox', { name: 'Search Many', hidden: true })).toBeTruthy();
});

test('an abandoned search does not decide where the next opening starts', () => {
  const picked: string[] = [];
  render(<Select search label="Country" options={options} value={null} onChange={(v) => picked.push(v)} />);
  const box = screen.getByRole('combobox', { name: 'Country' });
  const search = () => screen.getByRole('combobox', { name: 'Search Country', hidden: true });
  fireEvent.click(box);
  fireEvent.change(search(), { target: { value: 'can' } });
  fireEvent.keyDown(search(), { key: 'Escape' });
  fireEvent.keyDown(box, { key: 'ArrowDown' });
  fireEvent.keyDown(search(), { key: 'Enter' });
  expect(picked).toEqual([options.find((o) => !o.disabled)!.value]);
});

test('aria-label names a select whose label holds a button', () => {
  render(<Select variant="soft" aria-label="Model" label={<>Model <button>More about this</button></>} options={options} value={null} onChange={() => {}} />);
  expect(screen.getByRole('combobox', { name: 'Model' })).toBeTruthy();
});

test('a hidden label still names the select', () => {
  const { container } = render(<Select hideLabel variant="outlined" label="Country" options={options} value={null} onChange={() => {}} />);
  expect(screen.getByRole('combobox', { name: 'Country' })).toBeTruthy();
  expect(container.querySelector('.ydw-field-label, legend')).toBeNull();
});
