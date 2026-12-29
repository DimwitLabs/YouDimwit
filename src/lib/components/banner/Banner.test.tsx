import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import { Button } from '../button/Button';
import { Dialog } from '../dialog/Dialog';
import { SideSheet } from '../side-sheet/SideSheet';
import { Banner } from './Banner';

afterEach(cleanup);

test('a button is outlined in a banner unless it names a variant, and filled elsewhere', () => {
  render(
    <>
      <Banner action={<><Button>Fix</Button><Button variant="text">Later</Button></>}>Two entries have no category.</Banner>
      <Button>Save</Button>
    </>,
  );
  const looks = (name: string) => screen.getByRole('button', { name }).className;
  expect(looks('Fix')).toContain('ydw-button-outlined');
  expect(looks('Later')).toContain('ydw-button-text');
  expect(looks('Save')).toContain('ydw-button-filled');
});

test('a dialog or sheet opened from a banner keeps its own buttons', () => {
  HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) { this.open = true; };
  HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) { this.open = false; };
  globalThis.ResizeObserver ??= class { observe() {} disconnect() {} unobserve() {} } as unknown as typeof ResizeObserver;
  const none = () => {};
  render(<Banner action={<><Dialog open onClose={none} actions={<Button>Go</Button>} /><SideSheet open onClose={none} title="Sheet" actions={<Button>Send</Button>}>Body</SideSheet></>}>Note</Banner>);
  for (const name of ['Go', 'Send']) expect(screen.getByRole('button', { name, hidden: true }).className).toContain('ydw-button-filled');
});
