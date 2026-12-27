import type { ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import './panes.css';

export interface ListDetailProps {
  list: ReactNode;
  detail: ReactNode;
  /** Below 840px only one pane fits: true shows the detail, false (default) the list. Give the detail a way back. */
  detailOpen?: boolean;
  className?: string;
}

/** M3's list-detail layout: a fixed list pane beside a flexible detail pane from the expanded breakpoint, one pane at a time below it. */
export function ListDetail({ list, detail, detailOpen, className }: ListDetailProps) {
  return (
    <div className={cx('ydw-panes', className)} data-layout="list-detail" data-detail-open={detailOpen ? '' : undefined}>
      <div className="ydw-panes-row">
        <div className="ydw-pane ydw-pane-fixed">{list}</div>
        <div className="ydw-pane ydw-pane-detail">{detail}</div>
      </div>
    </div>
  );
}

export interface SupportingPaneProps {
  /** The main content, which takes the room left over. */
  children: ReactNode;
  supporting: ReactNode;
  className?: string;
}

/** M3's supporting pane layout: the supporting pane sits beside the main one from the expanded breakpoint and moves under it below that. */
export function SupportingPane({ children, supporting, className }: SupportingPaneProps) {
  return (
    <div className={cx('ydw-panes', className)} data-layout="supporting">
      <div className="ydw-panes-row">
        <div className="ydw-pane">{children}</div>
        <div className="ydw-pane ydw-pane-fixed">{supporting}</div>
      </div>
    </div>
  );
}
