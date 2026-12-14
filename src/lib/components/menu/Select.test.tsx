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
