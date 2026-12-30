import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import { HeroCard } from '../hero-card/HeroCard';
import { SummaryCard } from '../summary-card/SummaryCard';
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

test('card titles are level 3 headings unless told otherwise', () => {
  render(<><SectionCard title="A">x</SectionCard><SectionCard title="B" level={2}>x</SectionCard><HeroCard title="C" level={2} /><SummaryCard title="D" level={4} facts={[]} /></>);
  expect(['A', 'B', 'C', 'D'].map((name) => screen.getByRole('heading', { name }).tagName)).toEqual(['H3', 'H2', 'H2', 'H4']);
});
