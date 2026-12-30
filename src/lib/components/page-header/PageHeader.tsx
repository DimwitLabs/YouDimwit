import type { ReactNode } from 'react';
import { cx } from '../../internal/interaction';
import './page-header.css';

export interface PageHeaderProps {
  title: ReactNode;
  /** One line on what the page is for. */
  subtitle?: ReactNode;
  /** Before the title: a back button, a ShapeBadge. */
  leading?: ReactNode;
  /** Buttons at the end; under the title while the header is narrow. */
  actions?: ReactNode;
  /** The heading's level. A page has one `1`, the default. */
  level?: 1 | 2;
  className?: string;
}

/** The top of a page inside an app: its title, a line about it and its actions. For a large opening statement use DisplayHeader. */
export function PageHeader({ title, subtitle, leading, actions, level = 1, className }: PageHeaderProps) {
  const Heading = `h${level}` as const;
  return (
    <header className={cx('ydw-page-header', className)}>
      <div className="ydw-page-header-main">
        {leading}
        <div className="ydw-page-header-text">
          <Heading className="ydw-page-header-title">{title}</Heading>
          {subtitle && <div className="ydw-page-header-subtitle">{subtitle}</div>}
        </div>
      </div>
      {actions && <div className="ydw-page-header-actions">{actions}</div>}
    </header>
  );
}
