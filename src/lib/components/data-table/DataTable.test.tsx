import { afterEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { useState } from 'react';
import { DataTable, type Column } from './DataTable';

interface Row {
  id: string;
  name: string;
  qty: number;
}

const rows: Row[] = [
  { id: 'a', name: 'Pear', qty: 3 },
  { id: 'b', name: 'Apple', qty: 12 },
  { id: 'c', name: 'Fig', qty: 1 },
];
const columns: Column<Row>[] = [
  { key: 'name', header: 'Name', sortBy: (r) => r.name },
  { key: 'qty', header: 'Qty', numeric: true, sortBy: (r) => r.qty },
];

afterEach(cleanup);

const names = () => screen.getAllByRole('rowheader').map((c) => c.textContent);

test('a header cycles ascending, descending, then the original order', () => {
  render(<DataTable label="Fruit" rows={rows} columns={columns} rowKey={(r) => r.id} />);
  const qty = screen.getByRole('button', { name: /Qty/ });
  fireEvent.click(qty);
  expect(names()).toEqual(['Fig', 'Pear', 'Apple']);
  expect(screen.getByRole('columnheader', { name: /Qty/ }).getAttribute('aria-sort')).toBe('ascending');
  fireEvent.click(qty);
  expect(names()).toEqual(['Apple', 'Pear', 'Fig']);
  fireEvent.click(qty);
  expect(names()).toEqual(['Pear', 'Apple', 'Fig']);
});

function Selectable() {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  return <DataTable label="Fruit" rows={rows} columns={columns} rowKey={(r) => r.id} selected={selected} onSelectedChange={setSelected} />;
}

test('select-all goes indeterminate, then selects everything, then clears', () => {
  render(<Selectable />);
  const all = screen.getByRole('checkbox', { name: 'Select all rows' }) as HTMLInputElement;
  fireEvent.click(screen.getByRole('checkbox', { name: 'Select Fig' }));
  expect(all.indeterminate).toBe(true);
  fireEvent.click(all);
  expect(screen.getAllByRole('checkbox').every((c) => (c as HTMLInputElement).checked)).toBe(true);
  fireEvent.click(all);
  expect(screen.getAllByRole('checkbox').some((c) => (c as HTMLInputElement).checked)).toBe(false);
});

test('each row checkbox is named after its row', () => {
  render(<Selectable />);
  expect(screen.getByRole('checkbox', { name: 'Select Apple' })).toBeTruthy();
});

test('Enter on a clickable row opens it', () => {
  const open = vi.fn();
  render(<DataTable label="Fruit" rows={rows} columns={columns} rowKey={(r) => r.id} onRowClick={open} />);
  const row = within(screen.getByRole('table')).getAllByRole('row')[2];
  fireEvent.keyDown(row, { key: 'Enter' });
  expect(open).toHaveBeenCalledWith(rows[1]);
});

test('the selection bar selects the rest', () => {
  const onChange = vi.fn();
  render(<DataTable label="Fruit" rows={rows} columns={columns} rowKey={(r) => r.id} selected={new Set(['a'])} onSelectedChange={onChange} selectionActions={<span />} />);
  expect(screen.getByRole('button', { name: 'Select all 3' }).textContent).toBe('All 3');
  fireEvent.click(screen.getByRole('button', { name: 'Select all 3' }));
  expect([...onChange.mock.calls[0][0]].sort()).toEqual(['a', 'b', 'c']);
});

test('narrow cards open to their details, or go to the row when it can be clicked', () => {
  vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} });
  const open = vi.fn();
  const table = (onRowClick?: (r: Row) => void) => <DataTable narrow="cards" label="Fruit" rows={rows} columns={columns} rowKey={(r) => r.id} onRowClick={onRowClick} />;
  const { rerender } = render(table());
  expect(screen.queryByRole('table')).toBeNull();
  const pear = screen.getByRole('button', { name: /Pear/ });
  fireEvent.click(pear);
  expect(pear.getAttribute('aria-expanded')).toBe('true');
  expect(screen.getByRole('definition').textContent).toBe('3');
  rerender(table(open));
  fireEvent.click(screen.getByRole('button', { name: /Fig/ }));
  expect(open).toHaveBeenCalledWith(rows[2]);
  vi.unstubAllGlobals();
});

test('allKeys makes select all and the count cover more than the page', () => {
  const change = vi.fn();
  const table = (selected: string[]) => <DataTable label="Fruit" rows={rows} columns={columns} rowKey={(r) => r.id} allKeys={['a', 'b', 'c', 'd', 'e']} selected={new Set(selected)} onSelectedChange={change} selectionActions="Move" />;
  const { rerender } = render(table(['a', 'e']));
  screen.getByText('2 selected');
  fireEvent.click(screen.getByRole('checkbox', { name: 'Select all rows' }));
  expect(change).toHaveBeenLastCalledWith(new Set(['a', 'b', 'c', 'd', 'e']));
  rerender(table(['a', 'b', 'c', 'd', 'e']));
  fireEvent.click(screen.getByRole('checkbox', { name: 'Select all rows' }));
  expect(change).toHaveBeenLastCalledWith(new Set());
});

test('a row checkbox is named by the title column', () => {
  render(<DataTable label="Fruit" rows={rows} columns={[{ key: 'qty', header: 'Qty', role: 'value' }, { key: 'name', header: 'Name', role: 'title' }]} rowKey={(r) => r.id} selected={new Set()} onSelectedChange={() => {}} />);
  screen.getByRole('checkbox', { name: 'Select Pear' });
});

test('a card whose columns all have other roles gets no title, so no buttons land inside its own', () => {
  vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} });
  const { container } = render(<DataTable narrow="cards" label="Fruit" rows={rows} onRowClick={() => {}} rowKey={(r) => r.id} columns={[{ key: 'edit', header: '', role: 'actions', cell: () => <button type="button">Edit</button> }, { key: 'name', header: 'Name', role: 'meta' }]} />);
  expect(screen.getAllByText('Edit')).toHaveLength(3);
  expect(container.querySelector('button button, .ydw-table-card-title')).toBeNull();
  vi.unstubAllGlobals();
});
