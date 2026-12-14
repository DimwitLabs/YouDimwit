import { useState } from 'react';
import './tables.css';
import { DataTable, type Column } from '../../lib/components/data-table/DataTable';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Icon } from '../../lib/components/icon/Icon';
import { useSnackbar } from '../../lib/components/snackbar/Snackbar';

interface Order {
  id: string;
  item: string;
  customer: string;
  date: string;
  qty: number;
  total: number;
  status: 'Packed' | 'Shipped' | 'Waiting';
}

const orders: Order[] = [
  { id: 'A-1041', item: 'Sourdough starter kit', customer: 'Priya N.', date: '2026-12-02', qty: 2, total: 38, status: 'Shipped' },
  { id: 'A-1042', item: 'Cast-iron skillet', customer: 'Tom B.', date: '2026-12-03', qty: 1, total: 64.5, status: 'Packed' },
  { id: 'A-1043', item: 'Linen tea towels', customer: 'Ana R.', date: '2026-12-03', qty: 6, total: 42, status: 'Waiting' },
  { id: 'A-1044', item: 'Apple butter, 3 jars', customer: 'Lee K.', date: '2026-12-05', qty: 3, total: 21.75, status: 'Shipped' },
  { id: 'A-1045', item: 'Beeswax candles', customer: 'Sam O.', date: '2026-12-06', qty: 4, total: 30, status: 'Waiting' },
  { id: 'A-1046', item: 'Walnut cutting board', customer: 'Mia D.', date: '2026-12-08', qty: 1, total: 89, status: 'Packed' },
  { id: 'A-1047', item: 'Heritage seed box', customer: 'Joe P.', date: '2026-12-09', qty: 2, total: 27.4, status: 'Shipped' },
];

const money = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });
const day = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' });
const statusIcon = { Packed: 'inventory_2', Shipped: 'local_shipping', Waiting: 'schedule' } as const;

const columns: Column<Order>[] = [
  { key: 'item', header: 'Item', sortBy: (o) => o.item },
  { key: 'customer', header: 'Customer', sortBy: (o) => o.customer },
  { key: 'date', header: 'Ordered', sortBy: (o) => o.date, cell: (o) => day.format(new Date(o.date)) },
  {
    key: 'status',
    header: 'Status',
    sortBy: (o) => o.status,
    cell: (o) => (
      <span className={`table-status table-status-${o.status.toLowerCase()}`}>
        <Icon name={statusIcon[o.status]} />
        {o.status}
      </span>
    ),
  },
  { key: 'qty', header: 'Qty', numeric: true, sortBy: (o) => o.qty },
  { key: 'total', header: 'Total', numeric: true, sortBy: (o) => o.total, cell: (o) => money.format(o.total) },
];

const PAGE = 5;

export function TablesDemo() {
  const [selected, setSelected] = useState<Set<string>>(new Set(['A-1043']));
  const [page, setPage] = useState(0);
  const show = useSnackbar();
  const pages = Math.ceil(orders.length / PAGE);
  const sum = orders.filter((o) => selected.has(o.id)).reduce((t, o) => t + o.total, 0);
  return (
    <>
      <p className="lead">
        M3 publishes no table, so this one is built from the system instead: a surface-container header, list-height rows, outline-variant rules,
        secondary-container for selection and a spring on the sort arrow. Headers sort ascending, then descending, then back to the original order.
      </p>

      <h2>Sortable and selectable</h2>
      <div className="stage">
        <DataTable
          label="Orders"
          rows={orders}
          columns={columns}
          rowKey={(o) => o.id}
          selected={selected}
          onSelectedChange={setSelected}
          defaultSort={{ key: 'date', direction: 'descending' }}
          footer={
            <>
              <span className="table-footer-note">{selected.size ? `${selected.size} selected · ${money.format(sum)}` : `${orders.length} orders`}</span>
              <IconButton icon={<Icon name="delete" />} aria-label="Delete selected" disabled={!selected.size} onClick={() => show(`${selected.size} orders deleted`)} />
            </>
          }
        />
      </div>

      <h2>Compact, clickable rows, paged</h2>
      <div className="stage">
        <DataTable
          label="Orders, compact"
          density="compact"
          rows={orders.slice(page * PAGE, page * PAGE + PAGE)}
          columns={columns}
          rowKey={(o) => o.id}
          onRowClick={(o) => show(`Opened ${o.id}: ${o.item}`)}
          footer={
            <>
              <span>
                {page * PAGE + 1}–{Math.min(orders.length, (page + 1) * PAGE)} of {orders.length}
              </span>
              <IconButton icon={<Icon name="chevron_left" />} aria-label="Previous page" disabled={page === 0} onClick={() => setPage(page - 1)} />
              <IconButton icon={<Icon name="chevron_right" />} aria-label="Next page" disabled={page === pages - 1} onClick={() => setPage(page + 1)} />
            </>
          }
        />
      </div>

      <h2>Empty</h2>
      <div className="stage">
        <DataTable
          label="Returns"
          rows={[] as Order[]}
          columns={columns.slice(0, 4)}
          rowKey={(o) => o.id}
          empty={
            <span className="table-empty">
              <Icon name="assignment_return" />
              No returns this month
            </span>
          }
        />
      </div>
    </>
  );
}
