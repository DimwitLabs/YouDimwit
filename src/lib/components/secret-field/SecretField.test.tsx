import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { SecretField } from './SecretField';

afterEach(cleanup);

function Key({ onSave = () => {} }: { onSave?: (v: string) => void }) {
  const [saved, setSaved] = useState(true);
  const [value, setValue] = useState('');
  return (
    <>
      <SecretField label="API key" saved={saved} value={value} onChange={setValue} onRemove={() => setSaved(false)} />
      <button onClick={() => { onSave(value); setValue(''); setSaved(true); }}>Save</button>
    </>
  );
}
const field = () => screen.queryByLabelText('API key', { selector: 'input' }) as HTMLInputElement | null;

test('a replaced secret goes back to hidden once saved, and clearing it by hand does not', () => {
  const onSave = vi.fn();
  render(<Key onSave={onSave} />);
  expect(field()).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Replace API key' }));
  fireEvent.change(field()!, { target: { value: 'abc' } });
  fireEvent.change(field()!, { target: { value: '' } });
  expect(field()).not.toBeNull();
  fireEvent.change(field()!, { target: { value: 'new' } });
  fireEvent.click(screen.getByRole('button', { name: 'Save' }));
  expect(onSave).toHaveBeenCalledWith('new');
  expect(field()).toBeNull();
});

test('Keep drops what was typed and returns focus to Replace', () => {
  render(<Key />);
  fireEvent.click(screen.getByRole('button', { name: 'Replace API key' }));
  fireEvent.change(field()!, { target: { value: 'abc' } });
  fireEvent.click(screen.getByRole('button', { name: 'Keep' }));
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Replace API key' }));
  fireEvent.click(screen.getByRole('button', { name: 'Replace API key' }));
  expect(field()!.value).toBe('');
});

test('a removed secret leaves an empty field', () => {
  render(<Key />);
  fireEvent.click(screen.getByRole('button', { name: 'Remove API key' }));
  expect(field()!.value).toBe('');
  expect(screen.queryByRole('button', { name: 'Keep' })).toBeNull();
});
