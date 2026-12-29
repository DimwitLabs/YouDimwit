import { afterEach, expect, test } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { ChoiceCard, ChoiceGroup } from './ChoiceCard';

afterEach(cleanup);

function Toppings() {
  const [picked, setPicked] = useState<string[]>([]);
  return (
    <ChoiceGroup aria-label="Toppings">
      {['Olives', 'Basil', 'Chilli'].map((t) => (
        <ChoiceCard key={t} name="toppings" mark="checkbox" title={t} selected={picked.includes(t)} onSelect={() => setPicked(picked.includes(t) ? picked.filter((p) => p !== t) : [...picked, t])} />
      ))}
    </ChoiceGroup>
  );
}

test('checkbox cards allow two picked at once', () => {
  render(<Toppings />);
  fireEvent.click(screen.getByRole('checkbox', { name: 'Olives' }));
  fireEvent.click(screen.getByRole('checkbox', { name: 'Basil' }));
  expect(screen.getAllByRole('checkbox', { checked: true })).toHaveLength(2);
  fireEvent.click(screen.getByRole('checkbox', { name: 'Olives' }));
  expect(screen.getAllByRole('checkbox', { checked: true })).toHaveLength(1);
});

test('a stacked card is still a radio button, with no mark', () => {
  render(<ChoiceCard name="size" layout="stacked" title="Small" selected />);
  expect((screen.getByRole('radio', { name: 'Small' }) as HTMLInputElement).checked).toBe(true);
  expect(document.querySelector('.ydw-choice-card-trailing')).toBeNull();
});
