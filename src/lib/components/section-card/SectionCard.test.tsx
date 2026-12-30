import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import { SectionCard } from './SectionCard';

afterEach(cleanup);

test('a header toggle folds the card but leaves its note and actions', () => {
  render(<SectionCard title="Rows" note="Newest first" collapsible toggle="header" actions={<button>Add</button>}><p>Body</p></SectionCard>);
  const toggle = screen.getByRole('button', { name: /Rows/ });
  expect(toggle.firstElementChild?.className).toContain('chevron');
  fireEvent.click(toggle);
  expect(screen.getByText('Body').parentElement!.hidden).toBe(true);
  screen.getByText('Newest first');
  screen.getByRole('button', { name: 'Add' });
});
