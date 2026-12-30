import { cleanup, render } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import { Stat, type StatProps } from './Stat';

afterEach(cleanup);

test.each<[Pick<StatProps, 'tone' | 'trend'>, string | undefined, boolean]>([
  [{ tone: 'success' }, 'trending_up', true],
  [{ tone: 'error' }, 'trending_down', false],
  [{ tone: 'success', trend: 'down' }, 'trending_down', true],
  [{ trend: 'up' }, 'trending_up', false],
  [{}, undefined, false],
])('%o draws the right arrow and colour', (props, arrow, good) => {
  const { container } = render(<dl><Stat label="Error rate" value="2%" sub="20%" {...props} /></dl>);
  expect(container.querySelector('.ydw-stat-sub .ydw-icon')?.textContent).toBe(arrow);
  expect(!!container.querySelector('.ydw-stat-positive')).toBe(good);
});
