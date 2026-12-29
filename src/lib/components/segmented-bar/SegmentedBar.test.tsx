import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { SegmentedBar, shares } from './SegmentedBar';

afterEach(cleanup);

it('rounds shares to whole percentages that still sum to 100', () => {
  expect(shares([1, 1, 1])).toEqual([34, 33, 33]);
  expect(shares([5, 3, 2])).toEqual([50, 30, 20]);
  expect(shares([0, 0])).toEqual([0, 0]);
});

it('reads as one image whose name lists every share, and leaves empty parts out of the bar', () => {
  const { container } = render(<SegmentedBar aria-label="Storage" parts={[{ label: 'Photos', value: 3 }, { label: 'Mail', value: 1 }, { label: 'Other', value: 0 }]} />);
  expect(screen.getByRole('img').getAttribute('aria-label')).toBe('Storage: Photos 75%, Mail 25%, Other 0%');
  expect(container.querySelectorAll('.ydw-segbar-track > span')).toHaveLength(2);
  expect(container.querySelectorAll('li')).toHaveLength(3);
});

it('fills the track when the values are fractions', () => {
  const { container } = render(<SegmentedBar aria-label="Split" parts={[{ label: 'A', value: 0.5 }, { label: 'B', value: 0.25 }]} />);
  const grow = [...container.querySelectorAll<HTMLElement>('.ydw-segbar-track > span')].map((s) => Number(s.style.flexGrow));
  expect(grow[0] + grow[1]).toBeCloseTo(100);
});
