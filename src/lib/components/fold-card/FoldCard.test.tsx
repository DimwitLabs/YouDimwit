import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { FoldCard } from './FoldCard';

afterEach(cleanup);

it('starts closed, opens from its header and reports it', () => {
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

it('opens on first render with defaultOpen', () => {
  const { container } = render(<FoldCard title="Upload" defaultOpen>Body</FoldCard>);
  expect(container.querySelector('details')!.open).toBe(true);
});
