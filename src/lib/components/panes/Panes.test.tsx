import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { ListDetail, SupportingPane } from './Panes';

afterEach(cleanup);

it('marks which pane a narrow list-detail shows, and always renders both', () => {
  const { container, rerender } = render(<ListDetail list={<p>Inbox</p>} detail={<p>Message</p>} />);
  const root = container.firstElementChild!;
  expect(root.hasAttribute('data-detail-open')).toBe(false);
  rerender(<ListDetail list={<p>Inbox</p>} detail={<p>Message</p>} detailOpen />);
  expect(root.hasAttribute('data-detail-open')).toBe(true);
  expect(screen.getByText('Inbox')).toBeTruthy();
  expect(screen.getByText('Message')).toBeTruthy();
});

it('puts the supporting pane after the main one', () => {
  render(<SupportingPane supporting={<p>Related</p>}>Main</SupportingPane>);
  expect(screen.getByText('Main').nextElementSibling).toBe(screen.getByText('Related').parentElement);
});
