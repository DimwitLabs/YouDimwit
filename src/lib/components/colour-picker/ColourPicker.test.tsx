import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { ColourPicker } from './ColourPicker';

afterEach(cleanup);

const colours = [
  { value: '#b3261e', name: 'Red' },
  { value: '#386a20', name: 'Green' },
  { value: '#0061a4', name: 'Blue' },
];

function Picker() {
  const [value, setValue] = useState('#386a20');
  return <ColourPicker label="Label colour" colours={colours} value={value} onChange={setValue} />;
}

test('arrow keys move the choice round the group, and only the checked swatch is tabbable', () => {
  render(<Picker />);
  const green = screen.getByRole('radio', { name: 'Green' });
  expect(green.getAttribute('aria-checked')).toBe('true');
  expect(screen.getAllByRole('radio').map((r) => r.tabIndex)).toEqual([-1, 0, -1]);

  green.focus();
  fireEvent.keyDown(green, { key: 'ArrowRight' });
  const blue = screen.getByRole('radio', { name: 'Blue' });
  expect(blue.getAttribute('aria-checked')).toBe('true');
  expect(document.activeElement).toBe(blue);

  fireEvent.keyDown(blue, { key: 'ArrowRight' });
  expect(screen.getByRole('radio', { name: 'Red' }).getAttribute('aria-checked')).toBe('true');
});

test('a value that is not a hex, such as a gradient, draws instead of throwing', () => {
  const metal = 'linear-gradient(#ccc, #888)';
  render(<ColourPicker label="Card face" colours={[...colours, { value: metal, name: 'Metal' }]} value={metal} onChange={() => {}} custom />);
  expect(screen.getByRole('radio', { name: 'Metal' }).getAttribute('aria-checked')).toBe('true');
});

test('a swatch is drawn in place of its value, and the value is what is reported', () => {
  const pick = vi.fn();
  render(<ColourPicker label="Card face" colours={[...colours, { value: 'metal', swatch: 'linear-gradient(#ccc, #888)', name: 'Metal' }]} value="#386a20" onChange={pick} />);
  const metal = screen.getByRole('radio', { name: 'Metal' });
  expect(metal.style.getPropertyValue('--swatch')).toContain('gradient');
  fireEvent.click(metal);
  expect(pick).toHaveBeenCalledWith('metal');
});
