import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { Tag } from './Tag';

afterEach(cleanup);

test('a tag is a plain label until it has something to do', () => {
  const press = vi.fn();
  render(<><Tag>Plain</Tag><Tag onClick={press}>Press</Tag><Tag href="/x">Link</Tag></>);
  expect(screen.getByText('Plain').tagName).toBe('SPAN');
  fireEvent.click(screen.getByRole('button', { name: 'Press' }));
  expect(press).toHaveBeenCalledOnce();
  expect(screen.getByRole('link', { name: 'Link' }).getAttribute('href')).toBe('/x');
});

test('a disabled tag ignores presses and is no link', () => {
  const press = vi.fn();
  render(<><Tag disabled onClick={press}>Press</Tag><Tag disabled href="/x">Link</Tag></>);
  fireEvent.click(screen.getByRole('button', { name: 'Press' }));
  expect(press).not.toHaveBeenCalled();
  expect(screen.queryByRole('link')).toBeNull();
});
