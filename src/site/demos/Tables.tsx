import { TableAsCards } from './MoreOptions';
import { useState } from 'react';
import './tables.css';
import { DataTable, sortRows, type Column, type SortState } from '../../lib/components/data-table/DataTable';
import { IconButton } from '../../lib/components/icon-button/IconButton';
import { Icon } from '../../lib/components/icon/Icon';
import { useSnackbar } from '../../lib/components/snackbar/Snackbar';
import { LinearProgress } from '../../lib/components/progress/Progress';
import type { MaterialShapeName } from '../../lib/shapes';
import { ShapeBadge } from '../../lib/components/shape-badge/ShapeBadge';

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

interface Product {
  sku: string;
  name: string;
  maker: string;
  icon: string;
  shape: MaterialShapeName;
  tone: 'primary' | 'secondary' | 'tertiary';
  stock: number;
  capacity: number;
  sold: number;
  price: number;
}

const products: Product[] = [
  { sku: 'KT-204', name: 'Sourdough starter kit', maker: 'Field & Flour', icon: 'bakery_dining', shape: 'cookie9Sided', tone: 'tertiary', stock: 34, capacity: 60, sold: 182, price: 19 },
  { sku: 'CI-118', name: 'Cast-iron skillet', maker: 'Northforge', icon: 'skillet', shape: 'sunny', tone: 'primary', stock: 6, capacity: 40, sold: 97, price: 64.5 },
  { sku: 'LN-031', name: 'Linen tea towels', maker: 'Weft Studio', icon: 'dry_cleaning', shape: 'clover4Leaf', tone: 'secondary', stock: 52, capacity: 80, sold: 240, price: 7 },
  { sku: 'BW-077', name: 'Beeswax candles', maker: 'Hive Row', icon: 'candle', shape: 'flower', tone: 'tertiary', stock: 0, capacity: 50, sold: 311, price: 7.5 },
  { sku: 'WB-560', name: 'Walnut cutting board', maker: 'Grain Co.', icon: 'countertops', shape: 'pill', tone: 'primary', stock: 18, capacity: 25, sold: 64, price: 89 },
  { sku: 'SB-012', name: 'Heritage seed box', maker: 'Old Root', icon: 'potted_plant', shape: 'clover8Leaf', tone: 'secondary', stock: 41, capacity: 45, sold: 128, price: 13.7 },
];


const productColumns: Column<Product>[] = [
  {
    key: 'name',
    header: 'Product',
    sortBy: (p) => p.name,
    cell: (p) => (
      <span className="table-product">
        <ShapeBadge shape={p.shape} icon={p.icon} className={`table-thumb-${p.tone}`} />
        <span className="table-two-line">
          <span>{p.name}</span>
          <span className="table-sub">{p.maker} · {p.sku}</span>
        </span>
      </span>
    ),
  },
  {
    key: 'stock',
    header: 'Stock',
    sortBy: (p) => p.stock / p.capacity,
    width: '200px',
    cell: (p) =>
      p.stock ? (
        <span className="table-meter">
          <LinearProgress value={p.stock / p.capacity} aria-label={`${p.name} stock`} />
          <span className="table-sub">{p.stock} of {p.capacity}</span>
        </span>
      ) : (
        <span className="table-status table-status-out">
          <Icon name="block" />
          Sold out
        </span>
      ),
  },
  { key: 'sold', header: 'Sold', numeric: true, sortBy: (p) => p.sold },
  { key: 'price', header: 'Price', numeric: true, sortBy: (p) => p.price, cell: (p) => <span className="table-price">{money.format(p.price)}</span> },
];

export function TablesDemo() {
  const [picked, setPicked] = useState<Set<string>>(new Set(['CI-118']));
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(0);
  const [pageSort, setPageSort] = useState<SortState | null>(null);
  const show = useSnackbar();
  const pages = Math.ceil(orders.length / PAGE);
  const sum = orders.filter((o) => selected.has(o.id)).reduce((t, o) => t + o.total, 0);
  return (
    <>
      <p className="lead">
        M3 publishes no table, so this one is built from the system. The segmented table sets rows as rounded segments in a container, the way Expressive
        segmented lists do, and rounds a row fully when it is selected. Cells take any content: shapes, two lines, progress, chips. Select rows and the title
        bar turns into a selection bar.
      </p>

      <h2>Segmented</h2>
      <div className="stage stage-plain">
        <DataTable
          label="Inventory"
          title="Inventory"
          actions={
            <>
              <IconButton icon={<Icon name="filter_list" />} aria-label="Filter" onClick={() => show('Filters would open here')} />
              <IconButton icon={<Icon name="add" />} variant="filled" aria-label="Add product" onClick={() => show('New product')} />
            </>
          }
          selectionActions={
            <>
              <IconButton icon={<Icon name="sell" />} aria-label="Put on sale" onClick={() => show(`${picked.size} on sale`)} />
              <IconButton icon={<Icon name="archive" />} aria-label="Archive" onClick={() => show(`${picked.size} archived`)} />
            </>
          }
          rows={products}
          columns={productColumns}
          rowKey={(p) => p.sku}
          selected={picked}
          onSelectedChange={setPicked}
        />
      </div>

      <h2>Outlined, with a footer</h2>
      <div className="stage stage-plain">
        <DataTable
          label="Orders"
          variant="outlined"
          title="Orders"
          selectionActions={<IconButton icon={<Icon name="delete" />} aria-label="Delete selected" onClick={() => show(`${selected.size} orders deleted`)} />}
          rows={orders}
          columns={columns}
          rowKey={(o) => o.id}
          selected={selected}
          onSelectedChange={setSelected}
          defaultSort={{ key: 'date', direction: 'descending' }}
          footer={<span className="table-footer-note">{selected.size ? `Selected total ${money.format(sum)}` : `${orders.length} orders this month`}</span>}
        />
      </div>

      <h2>Compact, clickable rows, paged</h2>
      <p>The page holds the sort, sorts every order with <code>sortRows</code>, then shows one page, so sorting by Total finds the largest order wherever it was.</p>
      <div className="stage stage-plain">
        <DataTable
          label="Orders, compact"
          density="compact"
          rows={sortRows(orders, columns, pageSort).slice(page * PAGE, page * PAGE + PAGE)}
          sort={pageSort}
          onSortChange={(next) => {
            setPageSort(next);
            setPage(0);
          }}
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

      <TableAsCards />

      <h2>Empty</h2>
      <div className="stage stage-plain">
        <DataTable
          label="Returns"
          title="Returns"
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
