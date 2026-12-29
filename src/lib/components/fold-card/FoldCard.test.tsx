import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { FoldCard } from './FoldCard';

afterEach(cleanup);

test('a lazy card draws its body only while open', () => {
  const { container } = render(<FoldCard id="report" title="Report" lazy>Body</FoldCard>);
  const card = container.querySelector('details')!;
  expect(card.id).toBe('report');
  expect(screen.queryByText('Body')).toBeNull();
  card.open = true;
  fireEvent(card, new Event('toggle'));
  expect(screen.getByText('Body')).toBeTruthy();
});

test('with an href it is a link and has no body', () => {
  render(<FoldCard title="Reports" href="/reports">Body</FoldCard>);
  expect(screen.getByRole('link', { name: /Reports/ }).getAttribute('href')).toBe('/reports');
  expect(screen.queryByText('Body')).toBeNull();
});

test('starts closed, opens from its header and reports it', () => {
  const onToggle = vi.fn();
  const { container } = render(
    <FoldCard step={1} title="Upload" onToggle={onToggle}>
      Body
    </FoldCard>,
  );
  const details = container.querySelector('details')!;
  expect(details.open).toBe(false);
  expect(screen.getByText('1')).toBeTruthy();

  fireEvent.click(screen.getByText('Upload'));
  expect(details.open).toBe(true);
  // jsdom fires `toggle` asynchronously; dispatching it checks the handler reads the element.
  fireEvent(details, new Event('toggle'));
  expect(onToggle).toHaveBeenLastCalledWith(true);
});

test('opens on first render with defaultOpen', () => {
  const { container } = render(<FoldCard title="Upload" defaultOpen>Body</FoldCard>);
  expect(container.querySelector('details')!.open).toBe(true);
});
