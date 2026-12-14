import { afterEach, beforeAll, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { NavigationRail, NavigationRailItem } from './NavigationRail';

afterEach(cleanup);

beforeAll(() => {
  // jsdom has no dialog show/close.
  HTMLDialogElement.prototype.show ??= function (this: HTMLDialogElement) { this.open = true; };
  HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) { this.open = false; };
});

test('a contained modal rail stays open when its own empty area is clicked', () => {
  const onClose = vi.fn();
  render(
    <div>
      <NavigationRail aria-label="Main" modal contained open onClose={onClose}>
        <NavigationRailItem icon="inbox" label="Inbox" />
      </NavigationRail>
    </div>,
  );
  fireEvent.click(document.querySelector('dialog')!);
  expect(onClose).not.toHaveBeenCalled();
  fireEvent.click(document.querySelector('.ydw-scrim')!);
  expect(onClose).toHaveBeenCalledOnce();
});
