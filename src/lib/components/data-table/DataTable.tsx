import { useMemo, useState, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Checkbox } from '../checkbox/Checkbox';
import { Icon } from '../icon/Icon';
import { IconButton } from '../icon-button/IconButton';
import './data-table.css';

export interface Column<T> {
  key: string;
  header: ReactNode;
  /** What the cell shows; defaults to `row[key]`. */
  cell?: (row: T) => ReactNode;
  /** What the column sorts by; setting it makes the column sortable. */
  sortBy?: (row: T) => string | number;
  /** Right-aligns the column with tabular figures. */
  numeric?: boolean;
  width?: string;
}

export interface SortState {
  key: string;
  direction: 'ascending' | 'descending';
}

export interface DataTableProps<T> extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect' | 'title'> {
  rows: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string;
  /** Names the table for assistive tech. */
  label: string;
  /** Giving both shows a checkbox column. */
  selected?: ReadonlySet<string>;
  onSelectedChange?: (next: Set<string>) => void;
  /** Uncontrolled starting sort; rows are sorted here, so pass them unsorted. */
  defaultSort?: SortState;
  onRowClick?: (row: T) => void;
  density?: 'comfortable' | 'compact';
  /** Segmented rows sit as rounded segments in a container, like Expressive segmented lists; outlined is a flat bordered grid. */
  variant?: 'segmented' | 'outlined';
  title?: ReactNode;
  /** Shown beside the title. */
  actions?: ReactNode;
  /** Replaces the title row while rows are selected. */
  selectionActions?: ReactNode;
  /** Shown in place of rows when `rows` is empty. */
  empty?: ReactNode;
  footer?: ReactNode;
}

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

/** A sortable, selectable table built from M3 colour, type and shape tokens; M3 publishes no table component. */
export function DataTable<T>({
  rows,
  columns,
  rowKey,
  label,
  selected,
  onSelectedChange,
  defaultSort,
  onRowClick,
  density = 'comfortable',
  variant = 'segmented',
  title,
  actions,
  selectionActions,
  empty,
  footer,
  className,
  ...rest
}: DataTableProps<T>) {
  const [sort, setSort] = useState<SortState | undefined>(defaultSort);
  const selectable = !!selected && !!onSelectedChange;

  const sorted = useMemo(() => {
    const by = sort && columns.find((c) => c.key === sort.key)?.sortBy;
    if (!sort || !by) return rows;
    const sign = sort.direction === 'ascending' ? 1 : -1;
    return [...rows].sort((a, b) => {
      const x = by(a);
      const y = by(b);
      return sign * (typeof x === 'number' && typeof y === 'number' ? x - y : collator.compare(String(x), String(y)));
    });
  }, [rows, columns, sort]);

  const keys = sorted.map(rowKey);
  const count = selectable ? keys.filter((k) => selected.has(k)).length : 0;

  const toggleAll = () => onSelectedChange?.(count === keys.length ? new Set() : new Set(keys));
  const toggle = (key: string) => {
    const next = new Set(selected);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    onSelectedChange?.(next);
  };
  const cycle = (key: string) =>
    setSort((s) => (s?.key !== key ? { key, direction: 'ascending' } : s.direction === 'ascending' ? { key, direction: 'descending' } : undefined));

  return (
    <div className={cx('ydw-table', `ydw-table-${variant}`, density === 'compact' && 'ydw-table-compact', className)} {...rest}>
      {(title || actions || (selectable && selectionActions)) && (
        <div className="ydw-table-head" data-selecting={(count > 0 && !!selectionActions) || undefined}>
          {count > 0 && selectionActions ? (
            <>
              <IconButton icon={<Icon name="close" />} aria-label="Clear selection" onClick={() => onSelectedChange?.(new Set())} />
              <span className="ydw-table-title ydw-table-count" aria-live="polite">
                {count} selected
              </span>
              <span className="ydw-table-actions">{selectionActions}</span>
            </>
          ) : (
            <>
              <span className="ydw-table-title">{title}</span>
              <span className="ydw-table-actions">{actions}</span>
            </>
          )}
        </div>
      )}
      <div className="ydw-table-scroll" tabIndex={0} role="region" aria-label={label}>
        <table>
          <colgroup>
            {selectable && <col className="ydw-table-select-col" />}
            {columns.map((c) => (
              <col key={c.key} style={c.width ? { width: c.width } : undefined} />
            ))}
          </colgroup>
          <thead>
            <tr>
              {selectable && (
                <th scope="col" className="ydw-table-select">
                  <Checkbox
                    aria-label="Select all rows"
                    checked={keys.length > 0 && count === keys.length}
                    indeterminate={count > 0 && count < keys.length}
                    onChange={toggleAll}
                    disabled={!keys.length}
                  />
                </th>
              )}
              {columns.map((c) => {
                const active = sort?.key === c.key;
                return (
                  <th
                    key={c.key}
                    scope="col"
                    aria-sort={active ? sort.direction : undefined}
                    className={cx(c.numeric && 'ydw-table-numeric', active && 'ydw-table-sorted')}
                  >
                    {c.sortBy ? (
                      <button type="button" className="ydw-table-sort ydw-state ydw-focus" onClick={() => cycle(c.key)}>
                        <span>{c.header}</span>
                        <Icon name="arrow_upward" className={cx('ydw-table-arrow', active && sort.direction === 'descending' && 'ydw-table-arrow-down')} />
                      </button>
                    ) : (
                      c.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {sorted.map((row, i) => {
              const key = keys[i];
              const on = selectable && selected.has(key);
              return (
                <tr
                  key={key}
                  data-selected={on || undefined}
                  className={onRowClick ? 'ydw-focus' : undefined}
                  data-clickable={onRowClick ? '' : undefined}
                  tabIndex={onRowClick ? 0 : undefined}
                  onClick={onRowClick && ((e) => !(e.target as Element).closest('input, button, a') && onRowClick(row))}
                  onKeyDown={onRowClick && ((e) => e.key === 'Enter' && e.target === e.currentTarget && onRowClick(row))}
                >
                  {selectable && (
                    <td className="ydw-table-select">
                      <Checkbox aria-label="Select row" checked={on} onChange={() => toggle(key)} />
                    </td>
                  )}
                  {columns.map((c, j) => {
                    const content = c.cell ? c.cell(row) : String((row as Record<string, unknown>)[c.key] ?? '');
                    const Cell = j === 0 ? 'th' : 'td';
                    return (
                      <Cell key={c.key} scope={j === 0 ? 'row' : undefined} className={cx(c.numeric && 'ydw-table-numeric')}>
                        {content}
                      </Cell>
                    );
                  })}
                </tr>
              );
            })}
            {!sorted.length && (
              <tr className="ydw-table-empty-row">
                <td colSpan={columns.length + (selectable ? 1 : 0)}>{empty ?? 'Nothing here yet'}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {footer && <div className="ydw-table-footer">{footer}</div>}
    </div>
  );
}
