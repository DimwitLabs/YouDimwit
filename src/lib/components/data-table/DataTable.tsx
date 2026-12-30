import { Fragment, useId, useMemo, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { cx, useRipple } from '../../internal/interaction';
import { useWidthAtLeast } from '../../internal/useWidthAtLeast';
import { Button } from '../button/Button';
import { Checkbox } from '../checkbox/Checkbox';
import { Icon } from '../icon/Icon';
import { IconButton } from '../icon-button/IconButton';
import './data-table.css';

export interface Column<T> {
  /** Unique, and the field of the row to show unless `cell` is set. */
  key: string;
  header: ReactNode;
  /** What the cell shows; defaults to `row[key]`. */
  cell?: (row: T) => ReactNode;
  /** What it shows on a card, where that differs. */
  card?: (row: T) => ReactNode;
  /** What the column sorts by; setting it makes the column sortable. */
  sortBy?: (row: T) => string | number;
  /** Right-aligns the column with tabular figures. */
  numeric?: boolean;
  /** Any CSS width. */
  width?: string;
  /** Where the column goes on a card (`narrow="cards"`): `title` (the first column, unless another says so), `meta` under it, `value` at the end, `detail` (the rest), shown when the card opens, or `actions`, buttons with no heading: last in the opened card, or beside a card that does not open. `none` leaves it off the card. `title`, `meta` and `value` sit inside a button, so keep them to text and icons. */
  role?: 'title' | 'meta' | 'value' | 'detail' | 'actions' | 'none';
}

export interface SortState {
  key: string;
  direction: 'ascending' | 'descending';
}

export interface DataTableProps<T> extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect' | 'title'> {
  rows: T[];
  columns: Column<T>[];
  /** A unique, stable key for a row. */
  rowKey: (row: T) => string;
  /** Names the table for assistive tech. */
  label: string;
  /** Giving both shows a checkbox column. */
  selected?: ReadonlySet<string>;
  onSelectedChange?: (next: Set<string>) => void;
  /** Every key there is, when `rows` is one page of more: selecting all and the count then cover them, not only the page. */
  allKeys?: readonly string[];
  /** Uncontrolled starting sort. */
  defaultSort?: SortState;
  /** Controlled sort, for callers that page or filter: sort everything with `sortRows` first, then pass the page. */
  sort?: SortState | null;
  onSortChange?: (next: SortState | null) => void;
  /** On a card this takes the place of opening the details. */
  onRowClick?: (row: T) => void;
  /** `compact` rows are 40px high. @default 'comfortable' */
  density?: 'comfortable' | 'compact';
  /** Segmented rows sit as rounded segments in a container, like Expressive segmented lists; outlined is a flat bordered grid. @default 'segmented' */
  variant?: 'segmented' | 'outlined';
  /** `cards`: under 600px wide each row is a card, and the selection bar stays at the bottom of the screen. Cards have no headers to sort by. Unset, a narrow table scrolls sideways. */
  narrow?: 'cards';
  title?: ReactNode;
  /** Hidden while rows are selected, when `selectionActions` takes their place. */
  actions?: ReactNode;
  /** Replaces the title row while rows are selected, with a button to select the rest. The bar stays in view as the page scrolls: set `--ydw-table-bar-top` or `--ydw-table-bar-bottom` to clear an app bar or navigation bar. */
  selectionActions?: ReactNode;
  /** The button that selects the rest, given how many there are in all. @default (n) => `All ${n}` */
  selectAllLabel?: (count: number) => string;
  /** Shown in place of rows when `rows` is empty. */
  empty?: ReactNode;
  /** Below the rows: a total, paging. */
  footer?: ReactNode;
}

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

/** The order DataTable shows `rows` in for a sort; stable, so sorting an already sorted page changes nothing. */
export function sortRows<T>(rows: T[], columns: Column<T>[], sort: SortState | null | undefined): T[] {
  const by = sort && columns.find((c) => c.key === sort.key)?.sortBy;
  if (!sort || !by) return rows;
  const sign = sort.direction === 'ascending' ? 1 : -1;
  return [...rows].sort((a, b) => {
    const x = by(a);
    const y = by(b);
    return sign * (typeof x === 'number' && typeof y === 'number' ? x - y : collator.compare(String(x), String(y)));
  });
}

/** The column that names a row. */
const titleOf = <T,>(columns: Column<T>[]) => columns.find((c) => c.role === 'title') ?? columns.find((c) => !c.role);

const unmeasured = { current: null };

/** A sortable, selectable table built from M3 colour, type and shape tokens; M3 publishes no table component. */
export function DataTable<T>({
  rows,
  columns,
  rowKey,
  label,
  selected,
  onSelectedChange,
  allKeys,
  defaultSort,
  sort: controlledSort,
  onSortChange,
  onRowClick,
  density = 'comfortable',
  variant = 'segmented',
  narrow,
  title,
  actions,
  selectionActions,
  selectAllLabel,
  empty,
  footer,
  className,
  ...rest
}: DataTableProps<T>) {
  const [ownSort, setOwnSort] = useState<SortState | null>(defaultSort ?? null);
  const sort = controlledSort === undefined ? ownSort : controlledSort;
  const selectable = !!selected && !!onSelectedChange;
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const wide = useWidthAtLeast(narrow ? root : unmeasured, 600);
  const cards = !!narrow && !wide;

  const sorted = useMemo(() => sortRows(rows, columns, sort), [rows, columns, sort]);

  const keys = sorted.map(rowKey);
  const named = titleOf(columns) ?? columns[0];
  const pool = allKeys ?? keys;
  const count = selectable ? pool.filter((k) => selected.has(k)).length : 0;

  const toggleAll = () => onSelectedChange?.(count === pool.length ? new Set() : new Set(pool));
  const toggle = (key: string) => {
    const next = new Set(selected);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    onSelectedChange?.(next);
  };
  const cycle = (key: string) => {
    const next: SortState | null = sort?.key !== key ? { key, direction: 'ascending' } : sort.direction === 'ascending' ? { key, direction: 'descending' } : null;
    if (controlledSort === undefined) setOwnSort(next);
    onSortChange?.(next);
  };

  const cellOf = (row: T, c: Column<T>) => (c.cell ? c.cell(row) : String((row as Record<string, unknown>)[c.key] ?? ''));
  const selecting = count > 0 && !!selectionActions;
  const bar = selecting && (
    <>
      <IconButton icon={<Icon name="close" />} aria-label="Clear selection" onClick={() => onSelectedChange?.(new Set())} />
      <span className="ydw-table-title ydw-table-count" aria-live="polite">
        {count} selected
      </span>
      <span className="ydw-table-actions">
        {count < pool.length && <Button variant="text" aria-label={selectAllLabel ? undefined : `Select all ${pool.length}`} onClick={toggleAll}>{selectAllLabel?.(pool.length) ?? `All ${pool.length}`}</Button>}
        {selectionActions}
      </span>
    </>
  );

  return (
    <div ref={root} className={cx('ydw-table', `ydw-table-${variant}`, density === 'compact' && 'ydw-table-compact', cards && 'ydw-table-cards', className)} {...rest}>
      {(title || actions || (!cards && selectable && selectionActions)) && (
        <div className="ydw-table-head" data-selecting={(selecting && !cards) || undefined}>
          {bar && !cards ? (
            bar
          ) : (
            <>
              <span className="ydw-table-title">{title}</span>
              <span className="ydw-table-actions">{actions}</span>
            </>
          )}
        </div>
      )}
      {cards ? (
        <>
          <ul className="ydw-table-card-list" aria-label={label}>
            {sorted.map((row, i) => (
              <RowCard
                key={keys[i]}
                row={row}
                columns={columns}
                cellOf={(r, c) => (c.card ? c.card(r) : cellOf(r, c))}
                onRowClick={onRowClick}
                selected={selectable ? selected.has(keys[i]) : undefined}
                onToggle={() => toggle(keys[i])}
              />
            ))}
            {!sorted.length && <li className="ydw-table-card-empty">{empty ?? 'Nothing here yet'}</li>}
          </ul>
          {bar && <div className="ydw-table-head ydw-table-bar" data-selecting="">{bar}</div>}
        </>
      ) : (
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
                    <span id={`${id}-select`} hidden>
                      Select
                    </span>
                    <Checkbox
                      aria-label="Select all rows"
                      checked={pool.length > 0 && count === pool.length}
                      indeterminate={count > 0 && count < pool.length}
                      onChange={toggleAll}
                      disabled={!pool.length}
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
                        <Checkbox aria-labelledby={`${id}-select ${id}-${i}`} checked={on} onChange={() => toggle(key)} />
                      </td>
                    )}
                    {columns.map((c, j) => {
                      const Cell = j === 0 ? 'th' : 'td';
                      return (
                        <Cell key={c.key} id={c === named ? `${id}-${i}` : undefined} scope={j === 0 ? 'row' : undefined} className={cx(c.numeric && 'ydw-table-numeric')}>
                          {cellOf(row, c)}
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
      )}
      {footer && <div className="ydw-table-footer">{footer}</div>}
    </div>
  );
}

function RowCard<T>({ row, columns, cellOf, onRowClick, selected, onToggle }: { row: T; columns: Column<T>[]; cellOf: (row: T, c: Column<T>) => ReactNode; onRowClick?: (row: T) => void; selected?: boolean; onToggle: () => void }) {
  const id = useId();
  const ripple = useRipple<HTMLElement>();
  const [open, setOpen] = useState(false);
  const title = titleOf(columns);
  const pick = (role: Column<T>['role']) => columns.filter((c) => c !== title && (c.role ?? 'detail') === role);
  const [metas, values, details, actions] = [pick('meta'), pick('value'), pick('detail'), pick('actions')];
  const opens = !onRowClick && details.length > 0;
  const Face = opens || onRowClick ? 'button' : 'div';
  const buttons = actions.length > 0 && <div className="ydw-table-card-actions">{actions.map((c) => <Fragment key={c.key}>{cellOf(row, c)}</Fragment>)}</div>;
  return (
    <li className="ydw-table-card" data-selected={selected || undefined}>
      {selected !== undefined && <Checkbox aria-labelledby={`${id}-select ${id}-title`} checked={selected} onChange={onToggle} />}
      <span id={`${id}-select`} hidden>
        Select
      </span>
      <Face
        className={cx('ydw-table-card-face', Face === 'button' && 'ydw-state ydw-focus')}
        {...(Face === 'button' && { type: 'button' as const, onPointerDown: ripple.handlers.onPointerDown, onClick: () => (onRowClick ? onRowClick(row) : setOpen(!open)) })}
        aria-expanded={opens ? open : undefined}
        aria-controls={opens && open ? `${id}-details` : undefined}
      >
        {ripple.ripples}
        <span className="ydw-table-card-text">
          {title && <span id={`${id}-title`} className="ydw-table-card-title">{cellOf(row, title)}</span>}
          {metas.map((c) => <span key={c.key} className="ydw-table-card-meta">{cellOf(row, c)}</span>)}
        </span>
        {values.map((c) => <span key={c.key} className="ydw-table-card-value">{cellOf(row, c)}</span>)}
        {(opens || onRowClick) && <Icon name={onRowClick ? 'chevron_right' : 'expand_more'} className="ydw-table-card-mark" />}
      </Face>
      {!opens && buttons}
      {opens && open && (
        <div id={`${id}-details`} className="ydw-table-card-open">
          <dl className="ydw-table-card-details">
            {details.map((c) => (
              <div key={c.key}>
                <dt>{c.header}</dt>
                <dd>{cellOf(row, c)}</dd>
              </div>
            ))}
          </dl>
          {buttons}
        </div>
      )}
    </li>
  );
}
