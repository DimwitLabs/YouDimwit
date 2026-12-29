import { afterEach, expect, test, vi } from 'vitest';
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

test('a disabled card cannot be picked or pressed, whichever kind it is', () => {
  const press = vi.fn();
  render(<><ChoiceCard name="size" title="Small" disabled onSelect={press} /><ChoiceCard title="Import" disabled onClick={press} /><ChoiceCard title="Docs" disabled href="/docs" /></>);
  expect((screen.getByRole('radio', { name: 'Small' }) as HTMLInputElement).disabled).toBe(true);
  fireEvent.click(screen.getByRole('button', { name: /Import/ }));
  expect(press).not.toHaveBeenCalled();
  expect(screen.queryByRole('link')).toBeNull();
});

test('a pressed card is a toggle button, and trailing content takes the place of the mark', () => {
  const flip = vi.fn();
  render(<><ChoiceCard title="Funds" pressed={false} onClick={flip} /><ChoiceCard title="Gold" pressed trailing="12" onClick={flip} /></>);
  fireEvent.click(screen.getByRole('button', { name: 'Funds', pressed: false }));
  expect(flip).toHaveBeenCalledOnce();
  expect(screen.getByRole('button', { pressed: true }).querySelector('.ydw-choice-card-trailing')).toBeNull();
});
