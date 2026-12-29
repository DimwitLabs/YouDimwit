import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import { SegmentedButton } from './SegmentedButton';

afterEach(cleanup);

test('an icon-only segment is named by its aria-label', () => {
  render(<SegmentedButton aria-label="View" segments={[{ value: 'g', icon: 'x', 'aria-label': 'Grid' }, { value: 'list', label: 'List' }]} value="g" onChange={() => {}} />);
  expect(screen.getByRole('button', { name: 'Grid' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'List' })).toBeTruthy();
});
