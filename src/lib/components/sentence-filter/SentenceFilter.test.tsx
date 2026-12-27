import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { FilterToken, SentenceFilter } from './SentenceFilter';

afterEach(cleanup);

// jsdom hides popovers and cannot open them, so the tests show the editor and send the toggle event a browser would.
const toggle = (el: HTMLElement, newState: 'open' | 'closed') => {
  el.style.display = newState === 'open' ? 'block' : '';
  fireEvent(el, Object.assign(new Event('toggle'), { newState }));
};

function Flights({ to, onApply, onReset }: { to?: string; onApply?: () => void; onReset?: () => void }) {
  return (
    <SentenceFilter label="Flights" onApply={onApply} onReset={onReset}>
      Fly to{' '}
      <FilterToken label="Destination" value={to} placeholder="anywhere">
        <input aria-label="City" />
      </FilterToken>
    </SentenceFilter>
  );
}

test('a token reads as its label and value, and shows the placeholder when empty', () => {
  const { rerender } = render(<Flights />);
  const token = screen.getByRole('button', { name: /^Destination:\s*anywhere$/ });
  expect(token.hasAttribute('data-empty')).toBe(true);

  rerender(<Flights to="Lisbon" />);
  expect(screen.getByRole('button', { name: /^Destination:\s*Lisbon$/ }).hasAttribute('data-empty')).toBe(false);
});

test('opening an editor marks the token expanded and moves focus into it; closing clears the mark', () => {
  render(<Flights />);
  const token = screen.getByRole('button', { name: /^Destination:\s*anywhere$/ });
  const editor = document.getElementById(token.getAttribute('popovertarget')!)!;
  expect(editor.getAttribute('aria-label')).toBe('Destination');

  toggle(editor, 'open');
  expect(token.getAttribute('aria-expanded')).toBe('true');
  expect(document.activeElement).toBe(screen.getByLabelText('City'));

  toggle(editor, 'closed');
  expect(token.getAttribute('aria-expanded')).toBe('false');
});

test('Enter in an editor field applies, and the buttons apply and reset', () => {
  const onApply = vi.fn();
  const onReset = vi.fn();
  render(<Flights onApply={onApply} onReset={onReset} />);

  fireEvent.submit(screen.getByLabelText('City').closest('form')!);
  expect(onApply).toHaveBeenCalledTimes(1);

  fireEvent.click(screen.getByRole('button', { name: 'Reset filters' }));
  expect(onReset).toHaveBeenCalledTimes(1);
  expect(onApply).toHaveBeenCalledTimes(1);
});

test('with no actions it shows neither button', () => {
  render(<Flights />);
  expect(screen.queryByRole('button', { name: 'Show results' })).toBeNull();
  expect(screen.queryByRole('button', { name: 'Reset filters' })).toBeNull();
});
