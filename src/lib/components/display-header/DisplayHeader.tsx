import type { ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import { Icon } from '../icon/Icon';
import './display-header.css';

/** A small outlined capsule of uppercase text that names what follows. */
export function Overline({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cx('ydw-overline', className)}>{children}</span>;
}

/** A static fact with a leading icon; not interactive, unlike a chip. */
export function FactChip({ icon, children, className }: { icon: ReactNode; children: ReactNode; className?: string }) {
  return (
    <span className={cx('ydw-fact-chip', className)}>
      <Icon size={18}>{icon}</Icon>
      {children}
    </span>
  );
}

export interface DisplayHeaderProps {
  title: ReactNode;
  /** A short line above the title: usually an Overline. */
  overline?: ReactNode;
  subtitle?: ReactNode;
  /** FactChips, wrapped under the subtitle. */
  facts?: ReactNode;
  /** The heading's level. @default 2 */
  level?: 1 | 2 | 3;
  /** @default 'start' */
  align?: 'start' | 'center';
  className?: string;
}

/** Display-size type for the top of a screen; the title scales with its container. */
export function DisplayHeader({ title, overline, subtitle, facts, level = 2, align = 'start', className }: DisplayHeaderProps) {
  const H = `h${level}` as const;
  return (
    <header className={cx('ydw-display-header', align === 'center' && 'ydw-display-header-center', className)}>
      {overline && <Overline>{overline}</Overline>}
      <H className="ydw-display-header-title">{title}</H>
      {subtitle && <p className="ydw-display-header-subtitle">{subtitle}</p>}
      {facts && <div className="ydw-display-header-facts">{facts}</div>}
    </header>
  );
}
